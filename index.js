/**
 * AWL vocabulary — Host half.
 *
 * Serves the bundled Chinese vocabulary and a small, local-only progress API:
 *
 *   GET  /awl-vocab/api/bootstrap  → { ok, words, progress, policy }
 *   POST /awl-vocab/api/review     → { ok, record, dayKey, day }
 *   POST /awl-vocab/api/reset      → { ok, progress }
 *
 * Progress lives in <DSH_HOME>/plugin-data/awl-vocab/progress.json. Nothing is
 * sent off the computer, and nothing is added to model-visible session state.
 */

import { randomUUID } from 'node:crypto';
import { mkdir, readFile, rename, stat, writeFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const name = 'dsh-awl-vocab';
export const inject = ['webServer'];

const API_BASE = '/awl-vocab/api';
const WORDS_FILE = fileURLToPath(new URL('./words.json', import.meta.url));
const MAX_BODY_BYTES = 8 * 1024;
const MAX_LEVEL = 6;
const MASTERED_LEVEL = 4;
const DAILY_NEW_GOAL = 20;
const DAY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

/** level 0 is the short relearning step; levels 1–6 are 1, 3, 7, 14, 30, 60 days. */
const INTERVALS_MS = [
  10 * 60 * 1000,
  1 * 24 * 60 * 60 * 1000,
  3 * 24 * 60 * 60 * 1000,
  7 * 24 * 60 * 60 * 1000,
  14 * 24 * 60 * 60 * 1000,
  30 * 24 * 60 * 60 * 1000,
  60 * 24 * 60 * 60 * 1000,
];

let catalogMtime = -1;
let catalogValue;

async function getCatalog() {
  const { mtimeMs } = await stat(WORDS_FILE);
  if (catalogValue !== undefined && catalogMtime === mtimeMs) return catalogValue;
  const text = await readFile(WORDS_FILE, 'utf8');
  const parsed = JSON.parse(text);
  if (parsed === null || typeof parsed !== 'object' || !Array.isArray(parsed.words)) {
    throw new Error('words.json has no words array');
  }
  const byId = new Map();
  for (const word of parsed.words) {
    if (
      word === null ||
      typeof word !== 'object' ||
      typeof word.id !== 'string' ||
      word.id === '' ||
      typeof word.word !== 'string' ||
      word.word === '' ||
      !Array.isArray(word.senses) ||
      word.senses.length === 0 ||
      byId.has(word.id)
    ) {
      throw new Error('words.json contains an invalid or duplicate entry');
    }
    for (const sense of word.senses) {
      if (
        sense === null ||
        typeof sense !== 'object' ||
        !Array.isArray(sense.pos) ||
        sense.pos.length === 0 ||
        sense.pos.some((pos) => typeof pos !== 'string' || pos === '') ||
        typeof sense.zh !== 'string' ||
        sense.zh.trim() === ''
      ) {
        throw new Error(`words.json has an invalid sense for ${word.id}`);
      }
    }
    byId.set(word.id, word);
  }
  if (byId.size === 0) throw new Error('words.json is empty');
  catalogValue = { words: parsed.words, byId };
  catalogMtime = mtimeMs;
  return catalogValue;
}

function dshHome() {
  const configured = (process.env.DSH_HOME ?? '').trim();
  return configured || join(homedir(), '.dsh');
}

function progressFilePath() {
  return join(dshHome(), 'plugin-data', 'awl-vocab', 'progress.json');
}

function sendJson(response, status, payload) {
  response.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff',
  });
  response.end(JSON.stringify(payload));
}

function loopbackAuthority(host) {
  if (typeof host !== 'string' || host === '') return false;
  const lower = host.toLowerCase();
  const hostname = lower.startsWith('[') ? lower.slice(0, lower.indexOf(']') + 1) : lower.split(':')[0];
  return hostname === '127.0.0.1' || hostname === 'localhost' || hostname === '[::1]';
}

/** Reject cross-site writes and DNS-rebinding on the loopback server. */
function sameOrigin(request) {
  const host = request.headers.host;
  if (host !== undefined && loopbackAuthority(host) === false) return false;
  if (request.headers['sec-fetch-site'] === 'cross-site') return false;
  const origin = request.headers.origin;
  if (origin === undefined) return true;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

async function readJsonBody(request, limit = MAX_BODY_BYTES) {
  const chunks = [];
  let size = 0;
  for await (const chunk of request) {
    const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    size += buffer.length;
    if (size > limit) throw new Error('body-too-large');
    chunks.push(buffer);
  }
  if (size === 0) return {};
  const parsed = JSON.parse(Buffer.concat(chunks).toString('utf8'));
  return parsed !== null && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
}

function asNonNegativeInteger(value) {
  return Number.isInteger(value) && value >= 0 ? value : undefined;
}

function asTimestamp(value) {
  return Number.isFinite(value) && value > 0 ? Math.trunc(value) : undefined;
}

function normalizeRecord(raw, knownIds) {
  if (raw === null || typeof raw !== 'object') return undefined;
  const level = asNonNegativeInteger(raw.level);
  const reviews = asNonNegativeInteger(raw.reviews);
  const lapses = asNonNegativeInteger(raw.lapses);
  const firstReviewedAt = asTimestamp(raw.firstReviewedAt);
  const lastReviewedAt = asTimestamp(raw.lastReviewedAt);
  const dueAt = asTimestamp(raw.dueAt);
  if (
    level === undefined ||
    level > MAX_LEVEL ||
    reviews === undefined ||
    lapses === undefined ||
    firstReviewedAt === undefined ||
    lastReviewedAt === undefined ||
    dueAt === undefined
  ) {
    return undefined;
  }
  return { level, reviews, lapses, firstReviewedAt, lastReviewedAt, dueAt };
}

function normalizeDay(raw) {
  if (raw === null || typeof raw !== 'object') return undefined;
  const newWords = asNonNegativeInteger(raw.newWords);
  const reviews = asNonNegativeInteger(raw.reviews);
  const answers = asNonNegativeInteger(raw.answers);
  const correct = asNonNegativeInteger(raw.correct);
  if ([newWords, reviews, answers, correct].some((value) => value === undefined)) return undefined;
  return { newWords, reviews, answers, correct };
}

function normalizeStore(parsed, knownIds) {
  const records = {};
  const days = {};
  if (parsed !== null && typeof parsed === 'object') {
    if (parsed.records !== null && typeof parsed.records === 'object' && !Array.isArray(parsed.records)) {
      for (const [id, raw] of Object.entries(parsed.records)) {
        if (!knownIds.has(id)) continue;
        const record = normalizeRecord(raw, knownIds);
        if (record !== undefined) records[id] = record;
      }
    }
    if (parsed.days !== null && typeof parsed.days === 'object' && !Array.isArray(parsed.days)) {
      for (const [key, raw] of Object.entries(parsed.days)) {
        if (!DAY_PATTERN.test(key)) continue;
        const day = normalizeDay(raw);
        if (day !== undefined) days[key] = day;
      }
    }
  }
  return { version: 1, records, days };
}

function emptyStore() {
  return { version: 1, records: {}, days: {} };
}

function localDayKey(date = new Date()) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${String(date.getFullYear())}-${month}-${day}`;
}

function errorMessage(error) {
  return error instanceof Error ? error.message : String(error);
}

export function apply(ctx) {
  const server = ctx.webServer;
  if (server === undefined) return;

  const file = progressFilePath();
  let cache = null;
  let chain = Promise.resolve();

  const loadState = async (catalog) => {
    if (cache !== null) return cache;
    try {
      const text = await readFile(file, 'utf8');
      cache = normalizeStore(JSON.parse(text), catalog.byId);
    } catch (error) {
      if (error !== null && typeof error === 'object' && error.code === 'ENOENT') {
        cache = emptyStore();
      } else {
        // Keep an unreadable file beside the fresh state instead of silently deleting it.
        cache = emptyStore();
        try {
          await rename(file, `${file}.unreadable-${Date.now()}`);
        } catch {
          /* no old file to preserve */
        }
      }
    }
    return cache;
  };

  const persistState = async (state) => {
    await mkdir(dirname(file), { recursive: true });
    const temporary = `${file}.tmp-${process.pid}-${randomUUID()}`;
    await writeFile(temporary, `${JSON.stringify(state, null, 2)}\n`, 'utf8');
    await rename(temporary, file);
  };

  // Read-modify-write cycles are serialized so two review clicks cannot lose one another.
  const mutate = (operation) => {
    const next = chain.then(operation, operation);
    chain = next.then(
      () => undefined,
      () => undefined,
    );
    return next;
  };

  const onBootstrap = async (request, response) => {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      sendJson(response, 405, { ok: false, error: 'method-not-allowed' });
      return;
    }
    try {
      const catalog = await getCatalog();
      const state = await loadState(catalog);
      sendJson(response, 200, {
        ok: true,
        words: catalog.words,
        count: catalog.words.length,
        progress: { records: state.records, days: state.days },
        policy: {
          dailyNewGoal: DAILY_NEW_GOAL,
          masteredLevel: MASTERED_LEVEL,
          intervalsMs: INTERVALS_MS,
        },
      });
    } catch (error) {
      sendJson(response, 500, { ok: false, error: 'bootstrap-failed', detail: errorMessage(error) });
    }
  };

  const onReview = async (request, response) => {
    if (request.method !== 'POST') {
      sendJson(response, 405, { ok: false, error: 'method-not-allowed' });
      return;
    }
    if (!sameOrigin(request)) {
      sendJson(response, 403, { ok: false, error: 'untrusted-origin' });
      return;
    }
    let body;
    try {
      body = await readJsonBody(request);
    } catch {
      sendJson(response, 400, { ok: false, error: 'invalid-body' });
      return;
    }
    const wordId = typeof body.wordId === 'string' ? body.wordId : '';
    const result = body.result === 'known' || body.result === 'forgot' ? body.result : undefined;
    const dayKey = typeof body.dayKey === 'string' && DAY_PATTERN.test(body.dayKey) ? body.dayKey : undefined;
    if (wordId === '' || result === undefined || dayKey === undefined) {
      sendJson(response, 400, { ok: false, error: 'invalid-review' });
      return;
    }
    try {
      const catalog = await getCatalog();
      if (!catalog.byId.has(wordId)) {
        sendJson(response, 404, { ok: false, error: 'unknown-word' });
        return;
      }
      const outcome = await mutate(async () => {
        const current = await loadState(catalog);
        const now = Date.now();
        const previous = current.records[wordId];
        const previousReviews = previous?.reviews ?? 0;
        const known = result === 'known';
        const level = known ? Math.min(MAX_LEVEL, (previous?.level ?? 0) + 1) : 0;
        const record = {
          level,
          reviews: previousReviews + 1,
          lapses: (previous?.lapses ?? 0) + (known ? 0 : 1),
          firstReviewedAt: previous?.firstReviewedAt ?? now,
          lastReviewedAt: now,
          dueAt: now + INTERVALS_MS[level],
        };
        const previousDay = current.days[dayKey] ?? { newWords: 0, reviews: 0, answers: 0, correct: 0 };
        const day = {
          newWords: previousDay.newWords + (previousReviews === 0 ? 1 : 0),
          reviews: previousDay.reviews + (previousReviews > 0 ? 1 : 0),
          answers: previousDay.answers + 1,
          correct: previousDay.correct + (known ? 1 : 0),
        };
        const next = {
          version: 1,
          records: { ...current.records, [wordId]: record },
          days: { ...current.days, [dayKey]: day },
        };
        await persistState(next);
        cache = next;
        return { record, day };
      });
      sendJson(response, 200, { ok: true, ...outcome, dayKey });
    } catch (error) {
      sendJson(response, 500, { ok: false, error: 'review-failed', detail: errorMessage(error) });
    }
  };

  const onReset = async (request, response) => {
    if (request.method !== 'POST') {
      sendJson(response, 405, { ok: false, error: 'method-not-allowed' });
      return;
    }
    if (!sameOrigin(request)) {
      sendJson(response, 403, { ok: false, error: 'untrusted-origin' });
      return;
    }
    try {
      const catalog = await getCatalog();
      const state = await mutate(async () => {
        const empty = emptyStore();
        await persistState(empty);
        cache = empty;
        return empty;
      });
      sendJson(response, 200, { ok: true, progress: { records: state.records, days: state.days } });
    } catch (error) {
      sendJson(response, 500, { ok: false, error: 'reset-failed', detail: errorMessage(error) });
    }
  };

  ctx.effect(
    () => server.register({ kind: 'exact', path: `${API_BASE}/bootstrap`, handler: onBootstrap }),
    'dsh-awl-vocab: bootstrap route',
  );
  ctx.effect(
    () => server.register({ kind: 'exact', path: `${API_BASE}/review`, handler: onReview }),
    'dsh-awl-vocab: review route',
  );
  ctx.effect(
    () => server.register({ kind: 'exact', path: `${API_BASE}/reset`, handler: onReset }),
    'dsh-awl-vocab: reset route',
  );
}
