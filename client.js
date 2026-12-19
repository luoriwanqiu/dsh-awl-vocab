// Client bundle v1.0.0 — Chinese-first AWL flashcards for DeepSeek Harness.
window.__ModuleLoader__.load({
  id: 'dsh-awl-vocab',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    const NS = 'dsh-awl-vocab';
    const API = {
      bootstrap: '/awl-vocab/api/bootstrap',
      review: '/awl-vocab/api/review',
      reset: '/awl-vocab/api/reset',
    };
    const FILTERS = ['all', 'new', 'learning', 'mastered'];
    const DEFAULT_POLICY = {
      dailyNewGoal: 20,
      masteredLevel: 4,
      intervalsMs: [
        10 * 60 * 1000,
        1 * 24 * 60 * 60 * 1000,
        3 * 24 * 60 * 60 * 1000,
        7 * 24 * 60 * 60 * 1000,
        14 * 24 * 60 * 60 * 1000,
        30 * 24 * 60 * 60 * 1000,
        60 * 24 * 60 * 60 * 1000,
      ],
    };

    const en = {
      action: 'Vocabulary',
      actionHint: 'Open vocabulary (Alt + W)',
      title: 'AWL vocabulary',
      subtitle: 'Chinese explanations for {count} academic words',
      subtitleGeneric: 'Academic words with Chinese explanations',
      close: 'Close',
      tabsAria: 'Vocabulary sections',
      tabStudy: 'Study',
      tabCatalog: 'All words',
      totalWords: '{count} words',
      loading: 'Loading vocabulary and progress…',
      loadFailed: 'Could not load the vocabulary. Please try again.',
      retry: 'Retry',
      statLearned: 'Learned',
      statMastered: 'Mastered',
      statDue: 'Due for review',
      statToday: 'New words today',
      goalDone: 'Daily new-word goal complete',
      newCard: 'New word',
      reviewCard: 'Review',
      againCard: 'Practice again',
      roundCount: 'This round {current} / {total}',
      recallHint: 'Think of the Chinese meaning before you reveal it.',
      meaningLabel: 'Chinese meaning',
      reveal: 'Show Chinese meaning',
      spaceKey: 'Space',
      forgot: 'Not yet',
      known: 'I remember',
      oneKey: '1',
      twoKey: '2',
      saving: 'Saving…',
      saveFailed: 'Could not save this answer. Please try again.',
      finishTitle: 'Round complete',
      finishAllTitle: 'You have studied every word',
      finishAllBody: 'All {total} words have been studied. Come back for scheduled reviews to keep them fresh.',
      finishTitleGoal: 'Today’s new words are done',
      finishBodyGoal: 'You have reached the daily goal of {goal} new words, and there are no reviews due right now.',
      finishBody: 'You answered {answers} times this round. You learned {todayNew} new words today, and {due} reviews are due.',
      finishBodyNoDue: 'You answered {answers} times this round. You learned {todayNew} new words today.',
      learnMore: 'Learn {count} more new words',
      reviewDue: 'Review {count} due words',
      againQueued: 'Added to this round for one more practice',
      againStillHard: 'Marked as not yet. It will come up again later.',
      liveReveal: 'Chinese meaning of “{word}”: {meaning}',
      liveKnown: 'Marked “{word}” as remembered.',
      liveForgot: 'Marked “{word}” as not yet. It will appear once more later this round.',
      liveForgotLater: 'Marked “{word}” as not yet. It will come up again in a later review.',
      liveNext: 'Next word: {word}. This round {current} / {total}.',
      liveFinished: 'This round is complete.',
      searchLabel: 'Search the word list',
      searchPlaceholder: 'Search an English word or Chinese meaning',
      clearSearch: 'Clear search',
      filterAria: 'Filter by learning status',
      filterAll: 'All',
      filterNew: 'Not started',
      filterLearning: 'Learning',
      filterMastered: 'Mastered',
      resultCount: '{count} matching words',
      noResultsTitle: 'No matching words',
      noResultsBody: 'Try a different keyword or filter.',
      emptyMasteredTitle: 'No mastered words yet',
      emptyMasteredBody: 'A word appears here after you choose “I remember” four times in a row.',
      emptyLearningTitle: 'No words in progress',
      emptyLearningBody: 'Start the first round on the Study tab. Words you answer will appear here.',
      emptyNewTitle: 'Every word has been started',
      emptyNewBody: 'There are no unstudied words left. Try another filter or review words you have learned.',
      loadMore: 'Show {count} more',
      statusNew: 'Not started',
      statusLearning: 'Learning',
      statusMastered: 'Mastered',
      storageHint: 'Progress is saved only on this computer',
      reset: 'Clear study history',
      resetConfirm: 'Clear all study history? This cannot be undone.',
      resetConfirmYes: 'Clear everything',
      resetCancel: 'Cancel',
      resetting: 'Clearing…',
      resetDone: 'Study history cleared',
      resetFailed: 'Could not clear history. Please try again.',
      speak: 'Pronounce this word',
      posN: 'noun',
      posV: 'verb',
      posAdj: 'adjective',
      posAdv: 'adverb',
      posConj: 'conjunction',
      posPrep: 'preposition',
      titleSeparator: ' / ',
    };

    const zh = {
      action: '背单词',
      actionHint: '打开背单词（Alt + W）',
      title: 'AWL 背单词',
      subtitle: '{count} 个学术高频词 · 中文释义',
      subtitleGeneric: '学术高频词 · 中文释义',
      close: '关闭',
      tabsAria: '背单词功能',
      tabStudy: '学习',
      tabCatalog: '全部词表',
      totalWords: '收词 {count}',
      loading: '正在加载词表与学习进度…',
      loadFailed: '词表加载失败，请重试。',
      retry: '重试',
      statLearned: '已学',
      statMastered: '已掌握',
      statDue: '待复习',
      statToday: '今日新词',
      goalDone: '今日新词目标已完成',
      newCard: '新词',
      reviewCard: '复习',
      againCard: '再巩固',
      roundCount: '本轮 {current} / {total}',
      recallHint: '先在心里想一想它的中文意思',
      meaningLabel: '中文释义',
      reveal: '显示中文释义',
      spaceKey: '空格',
      forgot: '还不熟',
      known: '记住了',
      oneKey: '1',
      twoKey: '2',
      saving: '正在保存…',
      saveFailed: '保存失败，请再试一次。',
      finishTitle: '本轮学习完成',
      finishAllTitle: '全部词条已学完',
      finishAllBody: '612 个单词都已学过，接下来按复习计划回来巩固即可。',
      finishTitleGoal: '今天的新词已经学完',
      finishBodyGoal: '今日新词目标已完成，目前没有到期复习。',
      finishBody: '本轮作答 {answers} 次，今日新学 {todayNew} 个新词，还有 {due} 个到期复习。',
      finishBodyNoDue: '本轮作答 {answers} 次，今日新学 {todayNew} 个新词。',
      learnMore: '再学 {count} 个新词',
      reviewDue: '复习 {count} 个到期词',
      againQueued: '已加入本轮稍后巩固',
      againStillHard: '已记录为还不熟，稍后再复习',
      liveReveal: '“{word}”的中文释义：{meaning}',
      liveKnown: '已记住“{word}”。',
      liveForgot: '已将“{word}”加入本轮稍后巩固。',
      liveForgotLater: '已记录“{word}”为还不熟，稍后再复习。',
      liveNext: '下一词：{word}。本轮进度 {current} / {total}。',
      liveFinished: '本轮学习结束。',
      searchLabel: '搜索词表',
      searchPlaceholder: '搜索英文单词或中文释义',
      clearSearch: '清除搜索',
      filterAria: '按学习状态筛选',
      filterAll: '全部',
      filterNew: '未学',
      filterLearning: '学习中',
      filterMastered: '已掌握',
      resultCount: '找到 {count} 个词条',
      noResultsTitle: '没有匹配的词条',
      noResultsBody: '换个关键词或筛选条件试试。',
      emptyMasteredTitle: '还没有已掌握的词',
      emptyMasteredBody: '同一个词连续 4 次选择“记住了”，就会出现在这里。',
      emptyLearningTitle: '还没有学习中的词',
      emptyLearningBody: '到“学习”页开始第一轮，作答后的词会出现在这里。',
      emptyNewTitle: '没有未学的词了',
      emptyNewBody: '所有单词都已开始学习，可以换一个筛选或复习已学的词。',
      loadMore: '再显示 {count} 个',
      statusNew: '未学',
      statusLearning: '学习中',
      statusMastered: '已掌握',
      storageHint: '学习进度仅保存在本机',
      reset: '清空学习记录',
      resetConfirm: '确定清空全部学习记录吗？此操作无法撤销。',
      resetConfirmYes: '确认清空',
      resetCancel: '取消',
      resetting: '正在清空…',
      resetDone: '学习记录已清空',
      resetFailed: '清空失败，请稍后重试。',
      speak: '朗读单词',
      posN: '名词',
      posV: '动词',
      posAdj: '形容词',
      posAdv: '副词',
      posConj: '连词',
      posPrep: '介词',
      titleSeparator: ' / ',
    };

    function fill(template, values) {
      let text = template;
      for (const [key, value] of Object.entries(values)) {
        text = text.split(`{${key}}`).join(String(value));
      }
      return text;
    }

    function posKey(pos) {
      switch (pos) {
        case 'n.':
          return 'posN';
        case 'v.':
          return 'posV';
        case 'adj.':
          return 'posAdj';
        case 'adv.':
          return 'posAdv';
        case 'conj.':
          return 'posConj';
        case 'prep.':
          return 'posPrep';
        default:
          return 'posN';
      }
    }

    function posText(t, sense) {
      return sense.pos.map((pos) => t(posKey(pos))).join(' / ');
    }

    function dayKeyAt(time) {
      const date = new Date(time);
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      return `${String(date.getFullYear())}-${month}-${day}`;
    }

    function statusOf(record) {
      if (record === undefined || record === null) return 'new';
      return record.level >= DEFAULT_POLICY.masteredLevel ? 'mastered' : 'learning';
    }

    function normalizePolicy(raw) {
      if (raw === null || typeof raw !== 'object') return DEFAULT_POLICY;
      return {
        dailyNewGoal:
          Number.isInteger(raw.dailyNewGoal) && raw.dailyNewGoal > 0
            ? Math.min(raw.dailyNewGoal, 200)
            : DEFAULT_POLICY.dailyNewGoal,
        masteredLevel: DEFAULT_POLICY.masteredLevel,
        intervalsMs:
          Array.isArray(raw.intervalsMs) &&
          raw.intervalsMs.length === DEFAULT_POLICY.intervalsMs.length &&
          raw.intervalsMs.every((value) => Number.isFinite(value) && value > 0)
            ? raw.intervalsMs
            : DEFAULT_POLICY.intervalsMs,
      };
    }

    function objectOrEmpty(value) {
      return value !== null && typeof value === 'object' && !Array.isArray(value) ? value : {};
    }

    async function requestJson(url, options) {
      const response = await fetch(url, { cache: 'no-store', ...options });
      let body = null;
      try {
        body = await response.json();
      } catch {
        body = null;
      }
      if (!response.ok || body === null || typeof body !== 'object' || body.ok !== true) {
        const error = new Error('request failed');
        error.code = body !== null && typeof body === 'object' ? body.error : `http-${String(response.status)}`;
        throw error;
      }
      return body;
    }

    /* ------------------------------------------------------------------ *
     * Module store shared by the sidebar action and the dialog.
     * ------------------------------------------------------------------ */

    const initial = {
      open: false,
      loaded: false,
      loading: false,
      loadError: null,
      words: [],
      records: {},
      days: {},
      policy: DEFAULT_POLICY,
      tab: 'study',
      queue: [],
      cursor: 0,
      revealed: false,
      saving: false,
      reviewError: null,
      sessionAnswered: 0,
      live: null,
      search: '',
      filter: 'all',
      listLimit: 80,
      resetConfirm: false,
      resetting: false,
      notice: null,
    };

    const store = (() => {
      let state = initial;
      const listeners = new Set();
      const set = (patch) => {
        state = { ...state, ...patch };
        for (const listener of listeners) listener();
      };
      return {
        getSnapshot: () => state,
        subscribe: (listener) => {
          listeners.add(listener);
          return () => {
            listeners.delete(listener);
          };
        },
        set,
      };
    })();

    let lastFocused = null;
    let dialogNode = null;

    function focusInDialog(selector) {
      window.requestAnimationFrame(() => {
        if (dialogNode === null) return;
        const target = dialogNode.querySelector(selector);
        if (target !== null && typeof target.focus === 'function') target.focus();
      });
    }

    function speakWord(word) {
      try {
        if (typeof window.speechSynthesis === 'undefined' || typeof window.SpeechSynthesisUtterance !== 'function') {
          return;
        }
        window.speechSynthesis.cancel();
        const utterance = new window.SpeechSynthesisUtterance(word);
        utterance.lang = 'en-US';
        utterance.rate = 0.88;
        window.speechSynthesis.speak(utterance);
      } catch {
        /* Pronunciation is a convenience; it must never block studying. */
      }
    }

    function openPanel(trigger) {
      lastFocused =
        trigger !== undefined && trigger !== null && typeof trigger.focus === 'function'
          ? trigger
          : document.activeElement;
      store.set({ open: true, notice: null, resetConfirm: false });
      const snapshot = store.getSnapshot();
      if (!snapshot.loaded && !snapshot.loading) {
        void loadBootstrap();
      } else if (
        snapshot.loaded &&
        snapshot.queue[snapshot.cursor] === undefined &&
        snapshot.words.length > 0 &&
        !snapshot.saving
      ) {
        beginSession();
      }
    }

    function closePanel(restoreFocus) {
      try {
        if (typeof window.speechSynthesis !== 'undefined') window.speechSynthesis.cancel();
      } catch {
        /* ignore unavailable speech support */
      }
      store.set({ open: false, resetConfirm: false, notice: null, reviewError: null });
      if (
        restoreFocus === true &&
        lastFocused !== null &&
        typeof lastFocused.focus === 'function' &&
        document.contains(lastFocused)
      ) {
        const target = lastFocused;
        lastFocused = null;
        target.focus();
      }
    }

    function togglePanel() {
      if (store.getSnapshot().open) closePanel(true);
      else openPanel(document.activeElement);
    }

    function buildSession(snapshot) {
      const now = Date.now();
      const today = dayKeyAt(now);
      const due = snapshot.words
        .filter((word) => {
          const record = snapshot.records[word.id];
          return record !== undefined && record.dueAt <= now;
        })
        .sort((left, right) => {
          const difference = snapshot.records[left.id].dueAt - snapshot.records[right.id].dueAt;
          return difference !== 0 ? difference : left.order - right.order;
        })
        .map((word) => ({ wordId: word.id, requeued: false }));
      const todayNew = snapshot.days[today] !== undefined ? snapshot.days[today].newWords : 0;
      const allowance = Math.max(0, snapshot.policy.dailyNewGoal - todayNew);
      const fresh = snapshot.words
        .filter((word) => snapshot.records[word.id] === undefined)
        .slice(0, allowance)
        .map((word) => ({ wordId: word.id, requeued: false }));
      return [...due, ...fresh];
    }

    function beginSession() {
      const snapshot = store.getSnapshot();
      if (!snapshot.loaded || snapshot.words.length === 0) return;
      store.set({
        queue: buildSession(snapshot),
        cursor: 0,
        revealed: false,
        saving: false,
        reviewError: null,
        sessionAnswered: 0,
        live: null,
      });
    }

    async function loadBootstrap() {
      if (store.getSnapshot().loading) return;
      store.set({ loading: true, loadError: null });
      try {
        const body = await requestJson(API.bootstrap);
        const words = Array.isArray(body.words) ? body.words : [];
        if (words.length === 0) throw new Error('empty vocabulary');
        const progress = objectOrEmpty(body.progress);
        store.set({
          words,
          records: objectOrEmpty(progress.records),
          days: objectOrEmpty(progress.days),
          policy: normalizePolicy(body.policy),
          loaded: true,
          loading: false,
          loadError: null,
          queue: [],
          cursor: 0,
          revealed: false,
          saving: false,
          reviewError: null,
          sessionAnswered: 0,
          live: null,
        });
        beginSession();
      } catch {
        store.set({ loading: false, loadError: 'loadFailed' });
      }
    }

    function changeTab(tab) {
      store.set({ tab, resetConfirm: false, notice: null });
      if (tab === 'study') {
        const latest = store.getSnapshot();
        if (latest.loaded && latest.words.length > 0 && !latest.saving && latest.queue[latest.cursor] === undefined) {
          beginSession();
        }
      }
    }

    function revealCurrent() {
      const snapshot = store.getSnapshot();
      if (
        !snapshot.open ||
        snapshot.tab !== 'study' ||
        !snapshot.loaded ||
        snapshot.revealed ||
        snapshot.saving ||
        snapshot.queue[snapshot.cursor] === undefined
      ) {
        return;
      }
      const entry = snapshot.queue[snapshot.cursor];
      store.set({
        revealed: true,
        reviewError: null,
        notice: null,
        live: { kind: 'reveal', wordId: entry.wordId },
      });
      focusInDialog('.awl-answer--forgot');
    }

    async function answerCurrent(result) {
      const snapshot = store.getSnapshot();
      if (
        !snapshot.open ||
        snapshot.tab !== 'study' ||
        !snapshot.revealed ||
        snapshot.saving ||
        snapshot.resetConfirm
      ) {
        return;
      }
      const entry = snapshot.queue[snapshot.cursor];
      if (entry === undefined) return;
      store.set({ saving: true, reviewError: null });
      try {
        const body = await requestJson(API.review, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            wordId: entry.wordId,
            result,
            dayKey: dayKeyAt(Date.now()),
          }),
        });
        if (body.record === undefined || typeof body.record !== 'object') {
          throw new Error('invalid review response');
        }
        const latest = store.getSnapshot();
        const stillCurrent = latest.queue[latest.cursor] !== undefined && latest.queue[latest.cursor].wordId === entry.wordId;
        const nextCursor = stillCurrent ? latest.cursor + 1 : latest.cursor;
        let queue = latest.queue.slice();
        if (stillCurrent && result === 'forgot' && entry.requeued !== true) {
          const insertAt = Math.min(nextCursor + 3, queue.length);
          queue.splice(insertAt, 0, { wordId: entry.wordId, requeued: true });
        }
        const patch = {
          saving: false,
          reviewError: null,
          records: { ...latest.records, [entry.wordId]: body.record },
          days: { ...latest.days, [body.dayKey]: body.day },
        };
        if (stillCurrent) {
          patch.queue = queue;
          patch.cursor = nextCursor;
          patch.revealed = false;
          patch.sessionAnswered = latest.sessionAnswered + 1;
          patch.notice = result === 'forgot' ? (entry.requeued === true ? 'againStillHard' : 'againQueued') : null;
          patch.live = {
            kind: result,
            wordId: entry.wordId,
            queued: result === 'forgot' && entry.requeued !== true,
            nextWordId: nextCursor < queue.length ? queue[nextCursor].wordId : null,
            current: Math.min(nextCursor + 1, queue.length),
            total: queue.length,
          };
        } else {
          patch.queue = latest.queue;
        }
        store.set(patch);
        if (stillCurrent) {
          focusInDialog(nextCursor < queue.length ? '.awl-flash' : '.awl-finish');
        }
      } catch {
        store.set({ saving: false, reviewError: 'saveFailed' });
      }
    }

    function addExtraWords() {
      const snapshot = store.getSnapshot();
      if (!snapshot.loaded || snapshot.saving) return;
      const extra = snapshot.words
        .filter((word) => snapshot.records[word.id] === undefined)
        .slice(0, 10)
        .map((word) => ({ wordId: word.id, requeued: false }));
      if (extra.length === 0) return;
      store.set({
        queue: extra,
        cursor: 0,
        revealed: false,
        saving: false,
        reviewError: null,
        sessionAnswered: 0,
        live: null,
        notice: null,
      });
      focusInDialog('.awl-flash');
    }

    async function resetProgress() {
      const snapshot = store.getSnapshot();
      if (snapshot.saving || snapshot.resetting) return;
      store.set({ resetting: true, notice: null });
      try {
        const body = await requestJson(API.reset, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: '{}',
        });
        const progress = objectOrEmpty(body.progress);
        store.set({
          records: objectOrEmpty(progress.records),
          days: objectOrEmpty(progress.days),
          queue: [],
          cursor: 0,
          revealed: false,
          resetConfirm: false,
          resetting: false,
          reviewError: null,
          sessionAnswered: 0,
          live: null,
          notice: 'resetDone',
        });
        beginSession();
      } catch {
        store.set({ resetting: false, notice: 'resetFailed' });
      }
    }

    /* ------------------------------------------------------------------ *
     * Icons and styles
     * ------------------------------------------------------------------ */

    const ICONS = {
      book: [
        'M12 6.5c-3.2-1.4-6.2-1.3-8 .1v13.2c1.8-1.4 4.8-1.5 8-.1 3.2-1.4 6.2-1.3 8 .1V6.6c-1.8-1.4-4.8-1.5-8-.1Z',
        'M12 6.5v13.2',
      ],
      close: ['M6.2 6.2l11.6 11.6', 'M17.8 6.2L6.2 17.8'],
      search: ['M11 4.6a6.4 6.4 0 1 0 0 12.8 6.4 6.4 0 0 0 0-12.8Z', 'M15.7 15.7L20 20'],
      speaker: [
        'M4.5 10h3L12 6.2v11.6L7.5 14h-3z',
        'M15.2 9.2a4 4 0 0 1 0 5.6',
        'M17.8 6.7a7.5 7.5 0 0 1 0 10.6',
      ],
      check: ['M5.2 12.4l4.4 4.4L18.8 7.2'],
      reset: ['M4.5 12a7.5 7.5 0 1 0 2.2-5.3', 'M4 4.5v4.2h4.2'],
      eye: [
        'M2.8 12s3.3-6 9.2-6 9.2 6 9.2 6-3.3 6-9.2 6-9.2-6-9.2-6Z',
        'M12 9.3a2.7 2.7 0 1 0 0 5.4 2.7 2.7 0 0 0 0-5.4Z',
      ],
    };

    function Icon(props) {
      const paths = ICONS[props.name] === undefined ? [] : ICONS[props.name];
      return h(
        'svg',
        {
          className: 'awl-icon',
          viewBox: '0 0 24 24',
          width: props.size === undefined ? 16 : props.size,
          height: props.size === undefined ? 16 : props.size,
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.75,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': true,
          focusable: false,
        },
        paths.map((d, index) => h('path', { key: index, d })),
      );
    }

    const CSS = `
.awl-action { box-sizing: border-box; display: flex; align-items: center; gap: 8px; flex: 1 1 auto; min-width: 0; min-height: 32px; padding: 0 8px; border: 0; border-radius: 8px; background: transparent; color: var(--dsw-alias-label-secondary); font: inherit; font-size: 13px; line-height: 1.2; text-align: left; cursor: pointer; }
.awl-action:hover { background: var(--dsw-alias-interactive-bg-hover, color-mix(in srgb, var(--dsw-alias-label-primary) 7%, transparent)); color: var(--dsw-alias-label-primary); }
.awl-action.is-active { color: var(--dsw-alias-label-primary); }
.awl-action[data-wide="false"] { flex: 0 0 auto; width: 36px; height: 36px; justify-content: center; padding: 0; }
.awl-action-icon { display: inline-flex; flex: 0 0 auto; align-items: center; justify-content: center; }
.awl-action-label { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.awl-action:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
.awl-icon { display: block; flex: 0 0 auto; }

.awl-layer { position: fixed; inset: 0; z-index: 50; display: flex; align-items: center; justify-content: center; padding: 20px; pointer-events: auto; font-family: inherit; background: color-mix(in srgb, var(--dsw-alias-bg-base) 72%, transparent); backdrop-filter: blur(2px); }
.awl-dialog { position: relative; box-sizing: border-box; width: min(960px, 100%); height: min(820px, calc(100vh - 40px)); max-height: calc(100dvh - 40px); display: flex; flex-direction: column; overflow: hidden; border: 1px solid var(--dsw-alias-border-l1); border-radius: 20px; background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); font-family: inherit; font-size: 14px; line-height: 1.5; box-shadow: 0 24px 64px -24px color-mix(in srgb, var(--dsw-alias-label-primary) 28%, transparent), 0 2px 8px color-mix(in srgb, var(--dsw-alias-label-primary) 10%, transparent); }
.awl-dialog:focus { outline: none; }
.awl-dialog *, .awl-dialog *::before, .awl-dialog *::after { box-sizing: border-box; }
.awl-dialog button, .awl-dialog input { font-family: inherit; }
.awl-sr { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }

.awl-head { display: flex; align-items: center; gap: 12px; padding: 18px 22px 14px 24px; }
.awl-brand { display: flex; align-items: center; gap: 12px; min-width: 0; flex: 1 1 auto; }
.awl-brand-mark { width: 42px; height: 42px; flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; border-radius: 13px; color: var(--dsw-alias-brand-primary); background: color-mix(in srgb, var(--dsw-alias-brand-primary) 13%, var(--dsw-alias-bg-layer-2)); border: 1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 22%, var(--dsw-alias-border-l1)); }
.awl-brand-text { min-width: 0; }
.awl-title { margin: 0; font-size: 17px; line-height: 1.35; font-weight: 650; letter-spacing: 0.01em; }
.awl-subtitle { margin: 2px 0 0; font-size: 12px; line-height: 1.45; color: var(--dsw-alias-label-secondary); }
.awl-close { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; width: 34px; height: 34px; padding: 0; border: 0; border-radius: 9px; background: transparent; color: var(--dsw-alias-label-secondary); cursor: pointer; }
.awl-close:hover { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-2); }
.awl-close:focus-visible, .awl-btn:focus-visible, .awl-icon-btn:focus-visible, .awl-tab:focus-visible, .awl-filter:focus-visible, .awl-answer:focus-visible, .awl-reveal:focus-visible, .awl-reset-link:focus-visible, .awl-text-btn:focus-visible, .awl-chip-btn:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }

.awl-tabs { display: flex; align-items: flex-end; justify-content: space-between; gap: 12px; padding: 0 24px; border-bottom: 1px solid var(--dsw-alias-border-l1); }
.awl-tablist { display: flex; align-items: flex-end; gap: 4px; }
.awl-tab { position: relative; padding: 10px 12px 11px; border: 0; border-bottom: 2px solid transparent; margin-bottom: -1px; background: transparent; color: var(--dsw-alias-label-secondary); font-size: 14px; font-weight: 550; cursor: pointer; }
.awl-tab:hover { color: var(--dsw-alias-label-primary); }
.awl-tab[aria-selected="true"] { color: var(--dsw-alias-label-primary); border-bottom-color: var(--dsw-alias-brand-primary); }
.awl-total { align-self: center; color: var(--dsw-alias-label-secondary); font-size: 12px; white-space: nowrap; }
.awl-panel { flex: 1 1 auto; min-height: 0; display: flex; flex-direction: column; overflow: hidden; }

.awl-study { flex: 1 1 auto; min-height: 0; overflow-y: auto; display: flex; flex-direction: column; gap: 18px; padding: 18px 24px 22px; scrollbar-color: var(--dsw-alias-border-l2) transparent; }
.awl-stats { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; flex: 0 0 auto; }
.awl-stat { min-width: 0; padding: 11px 13px 12px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 12px; background: var(--dsw-alias-bg-layer-2); }
.awl-stat-label { display: block; font-size: 11.5px; line-height: 1.4; color: var(--dsw-alias-label-secondary); }
.awl-stat-value { display: block; margin-top: 3px; font-size: 24px; line-height: 1.15; font-weight: 650; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; }
.awl-stat-total { margin-left: 4px; font-size: 12px; font-weight: 450; letter-spacing: 0; color: var(--dsw-alias-label-secondary); }
.awl-stat--goal { display: flex; flex-direction: column; justify-content: space-between; gap: 7px; }
.awl-goal-line { display: flex; align-items: baseline; justify-content: space-between; gap: 6px; }
.awl-goal-value { margin-top: 0; font-size: 17px; letter-spacing: 0; white-space: nowrap; }
.awl-progress { height: 5px; overflow: hidden; border-radius: 999px; background: color-mix(in srgb, var(--dsw-alias-label-primary) 10%, transparent); }
.awl-progress-fill { display: block; height: 100%; border-radius: inherit; background: var(--dsw-alias-brand-primary); }
.awl-progress-fill.is-done { background: var(--dsw-alias-state-success-primary); }

.awl-stage { flex: 1 1 auto; display: flex; align-items: center; justify-content: center; min-height: 0; }
.awl-flash { width: 100%; max-width: 730px; min-height: 380px; display: flex; flex-direction: column; justify-content: space-between; gap: 12px; padding: 20px 26px 24px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 20px; background: var(--dsw-alias-bg-layer-2); box-shadow: inset 0 1px 0 color-mix(in srgb, var(--dsw-alias-label-primary) 5%, transparent); }
.awl-flash:focus, .awl-finish:focus { outline: none; }
.awl-card-meta { display: flex; align-items: center; justify-content: space-between; gap: 10px; color: var(--dsw-alias-label-secondary); font-size: 12px; }
.awl-kind { display: inline-flex; align-items: center; min-height: 24px; padding: 2px 9px; border-radius: 999px; font-size: 12px; font-weight: 600; line-height: 1.4; background: color-mix(in srgb, var(--dsw-alias-brand-primary) 11%, var(--dsw-alias-bg-layer-1)); color: var(--dsw-alias-label-primary); }
.awl-kind[data-kind="review"] { background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 16%, var(--dsw-alias-bg-layer-1)); color: var(--dsw-alias-label-primary); }
.awl-kind[data-kind="again"] { background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 13%, var(--dsw-alias-bg-layer-1)); color: var(--dsw-alias-label-primary); }
.awl-round-count { white-space: nowrap; font-variant-numeric: tabular-nums; }
.awl-prompt { flex: 1 1 auto; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; gap: 16px; padding: 8px 0; min-height: 0; }
.awl-word-row { display: flex; align-items: center; justify-content: center; gap: 8px; max-width: 100%; }
.awl-word { margin: 0; color: var(--dsw-alias-label-primary); font-family: "Iowan Old Style", "Palatino Linotype", Georgia, "Times New Roman", serif; font-size: clamp(40px, 7vw, 66px); font-weight: 600; line-height: 1.08; letter-spacing: -0.025em; overflow-wrap: anywhere; }
.awl-icon-btn { display: inline-flex; align-items: center; justify-content: center; flex: 0 0 auto; width: 34px; height: 34px; padding: 0; border: 1px solid transparent; border-radius: 9px; background: transparent; color: var(--dsw-alias-label-secondary); cursor: pointer; }
.awl-icon-btn:hover { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-1); border-color: var(--dsw-alias-border-l1); }
.awl-recall { display: flex; flex-direction: column; align-items: center; gap: 13px; }
.awl-recall-hint { margin: 0; color: var(--dsw-alias-label-secondary); font-size: 14px; line-height: 1.6; }
.awl-reveal { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 42px; padding: 8px 16px; border: 1px solid var(--dsw-alias-border-l2); border-radius: 11px; background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); font: inherit; font-size: 14px; font-weight: 550; cursor: pointer; }
.awl-reveal:hover { background: color-mix(in srgb, var(--dsw-alias-brand-primary) 8%, var(--dsw-alias-bg-layer-1)); border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 42%, var(--dsw-alias-border-l2)); }
.awl-kbd { display: inline-flex; align-items: center; justify-content: center; min-width: 22px; height: 21px; padding: 0 6px; border: 1px solid var(--dsw-alias-border-l2); border-radius: 5px; background: color-mix(in srgb, var(--dsw-alias-label-primary) 6%, transparent); color: var(--dsw-alias-label-secondary); font-family: inherit; font-size: 11px; font-weight: 500; line-height: 1; white-space: nowrap; }
.awl-meaning { display: flex; flex-direction: column; align-items: center; gap: 10px; width: 100%; max-width: 610px; }
.awl-meaning-label { color: var(--dsw-alias-label-secondary); font-size: 11.5px; font-weight: 550; letter-spacing: 0.08em; }
.awl-senses { display: flex; flex-direction: column; gap: 10px; width: 100%; }
.awl-sense { display: flex; align-items: flex-start; gap: 10px; padding: 11px 13px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 12px; background: var(--dsw-alias-bg-layer-1); text-align: left; }
.awl-pos { flex: 0 0 auto; display: inline-flex; align-items: center; min-height: 24px; padding: 2px 8px; border-radius: 7px; background: color-mix(in srgb, var(--dsw-alias-brand-primary) 11%, transparent); color: var(--dsw-alias-brand-primary); font-size: 12px; font-weight: 600; line-height: 1.35; white-space: nowrap; }
.awl-zh { color: var(--dsw-alias-label-primary); font-size: 20px; line-height: 1.55; font-weight: 500; overflow-wrap: anywhere; }
.awl-answer-wrap { display: flex; flex-direction: column; gap: 8px; }
.awl-answers { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.awl-answer { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 48px; padding: 8px 12px; border-radius: 12px; border: 1px solid var(--dsw-alias-border-l2); background: transparent; color: var(--dsw-alias-label-primary); font: inherit; font-size: 15px; font-weight: 600; cursor: pointer; }
.awl-answer--forgot:hover:not(:disabled) { border-color: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 58%, var(--dsw-alias-border-l2)); background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 9%, transparent); }
.awl-answer--known { border-color: transparent; background: var(--dsw-alias-brand-primary); color: var(--dsw-alias-bg-base); }
.awl-answer--known:hover:not(:disabled) { opacity: 0.9; }
.awl-answer--known .awl-kbd { color: inherit; border-color: color-mix(in srgb, var(--dsw-alias-bg-base) 22%, transparent); background: color-mix(in srgb, var(--dsw-alias-bg-base) 16%, transparent); }
.awl-answer:disabled { opacity: 0.5; cursor: default; }
.awl-saving { margin: 0; color: var(--dsw-alias-label-secondary); font-size: 12px; text-align: center; }
.awl-inline-error { margin: 0; padding: 7px 10px; border: 1px solid color-mix(in srgb, var(--dsw-alias-state-error-primary) 32%, var(--dsw-alias-border-l1)); border-radius: 8px; color: var(--dsw-alias-state-error-primary); background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 8%, transparent); font-size: 12.5px; text-align: center; }

.awl-finish { width: 100%; max-width: 570px; display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 28px 24px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 20px; background: var(--dsw-alias-bg-layer-2); text-align: center; }
.awl-finish-icon { display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 52px; margin-bottom: 3px; border-radius: 50%; background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 15%, transparent); color: var(--dsw-alias-state-success-primary); }
.awl-finish-title { margin: 0; color: var(--dsw-alias-label-primary); font-size: 21px; font-weight: 650; line-height: 1.4; }
.awl-finish-body { max-width: 450px; margin: 0; color: var(--dsw-alias-label-secondary); font-size: 13.5px; line-height: 1.75; }
.awl-btn { display: inline-flex; align-items: center; justify-content: center; gap: 7px; min-height: 40px; padding: 8px 16px; border: 1px solid transparent; border-radius: 10px; background: var(--dsw-alias-brand-primary); color: var(--dsw-alias-bg-base); font: inherit; font-size: 13.5px; font-weight: 600; cursor: pointer; }
.awl-btn:hover:not(:disabled) { opacity: 0.9; }
.awl-btn:disabled { opacity: 0.5; cursor: default; }
.awl-btn--secondary { background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); border-color: var(--dsw-alias-border-l2); }
.awl-btn--danger { background: var(--dsw-alias-state-error-primary); color: var(--dsw-alias-bg-base); }
.awl-finish-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin-top: 6px; }

.awl-catalog { flex: 1 1 auto; min-height: 0; display: flex; flex-direction: column; gap: 11px; padding: 16px 24px 0; }
.awl-search { flex: 0 0 auto; display: flex; align-items: center; gap: 8px; height: 40px; padding: 0 10px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 10px; background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-secondary); }
.awl-search:focus-within { border-color: var(--dsw-alias-brand-primary); box-shadow: 0 0 0 2px color-mix(in srgb, var(--dsw-alias-brand-primary) 19%, transparent); }
.awl-search input { flex: 1 1 auto; min-width: 0; height: 100%; padding: 0; border: 0; outline: none; background: transparent; color: var(--dsw-alias-label-primary); font: inherit; font-size: 13.5px; }
.awl-search input::placeholder { color: var(--dsw-alias-label-secondary); }
.awl-search input::-webkit-search-cancel-button, .awl-search input::-webkit-search-decoration { -webkit-appearance: none; appearance: none; display: none; }
.awl-clear-search { display: inline-flex; align-items: center; justify-content: center; width: 26px; height: 26px; padding: 0; border: 0; border-radius: 6px; background: transparent; color: var(--dsw-alias-label-secondary); cursor: pointer; }
.awl-clear-search:hover { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-1); }
.awl-filters { flex: 0 0 auto; display: flex; align-items: center; flex-wrap: wrap; gap: 8px; }
.awl-filter-group { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
.awl-filter { min-height: 28px; padding: 3px 10px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 999px; background: transparent; color: var(--dsw-alias-label-secondary); font: inherit; font-size: 12px; cursor: pointer; }
.awl-filter:hover { color: var(--dsw-alias-label-primary); background: var(--dsw-alias-bg-layer-2); }
.awl-filter[aria-pressed="true"] { border-color: color-mix(in srgb, var(--dsw-alias-brand-primary) 38%, var(--dsw-alias-border-l1)); background: color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, transparent); color: var(--dsw-alias-brand-primary); font-weight: 600; }
.awl-result-count { margin-left: auto; color: var(--dsw-alias-label-secondary); font-size: 11.5px; white-space: nowrap; }
.awl-list-wrap { flex: 1 1 auto; min-height: 0; overflow-y: auto; padding: 0 2px 18px 0; margin-right: -2px; scrollbar-color: var(--dsw-alias-border-l2) transparent; }
.awl-list { list-style: none; display: flex; flex-direction: column; gap: 8px; margin: 0; padding: 0; }
.awl-row { display: flex; flex-direction: column; gap: 5px; padding: 11px 14px 12px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 12px; background: var(--dsw-alias-bg-layer-2); }
.awl-row[data-status="mastered"] { border-color: color-mix(in srgb, var(--dsw-alias-state-success-primary) 27%, var(--dsw-alias-border-l1)); }
.awl-row-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
.awl-row-word { color: var(--dsw-alias-label-primary); font-family: "Iowan Old Style", "Palatino Linotype", Georgia, "Times New Roman", serif; font-size: 19px; font-weight: 600; line-height: 1.25; letter-spacing: -0.01em; overflow-wrap: anywhere; }
.awl-status { flex: 0 0 auto; display: inline-flex; align-items: center; min-height: 22px; padding: 2px 8px; border-radius: 999px; font-size: 11.5px; font-weight: 550; line-height: 1.35; background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-secondary); }
.awl-status[data-status="learning"] { background: color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, transparent); color: var(--dsw-alias-brand-primary); }
.awl-status[data-status="mastered"] { background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 14%, transparent); color: var(--dsw-alias-label-primary); }
.awl-row-senses { display: flex; flex-direction: column; gap: 4px; }
.awl-row-sense { display: flex; align-items: baseline; gap: 7px; }
.awl-row-pos { flex: 0 0 auto; color: var(--dsw-alias-label-secondary); font-size: 11.5px; font-weight: 550; }
.awl-row-zh { color: var(--dsw-alias-label-primary); font-size: 13px; line-height: 1.6; overflow-wrap: anywhere; }
.awl-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; min-height: 230px; padding: 24px; color: var(--dsw-alias-label-secondary); text-align: center; }
.awl-empty-title { margin: 0; color: var(--dsw-alias-label-primary); font-size: 15px; font-weight: 600; }
.awl-empty-body { margin: 0; font-size: 13px; }
.awl-more { display: flex; justify-content: center; padding: 13px 0 2px; }

.awl-state { flex: 1 1 auto; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; padding: 32px 24px; color: var(--dsw-alias-label-secondary); text-align: center; }
.awl-state-title { margin: 0; color: var(--dsw-alias-label-primary); font-size: 16px; line-height: 1.5; font-weight: 600; }
.awl-loading-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--dsw-alias-brand-primary); animation: awl-pulse 1.15s ease-in-out infinite alternate; }
@keyframes awl-pulse { from { opacity: 0.35; transform: scale(0.82); } to { opacity: 1; transform: scale(1); } }

.awl-foot { flex: 0 0 auto; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 12px; min-height: 39px; padding: 8px 24px; border-top: 1px solid var(--dsw-alias-border-l1); color: var(--dsw-alias-label-secondary); font-size: 11.5px; line-height: 1.5; }
.awl-foot-note { min-width: 0; }
.awl-reset-link { display: inline-flex; align-items: center; gap: 5px; padding: 3px 5px; border: 0; border-radius: 6px; background: transparent; color: var(--dsw-alias-label-secondary); font: inherit; font-size: 11.5px; cursor: pointer; }
.awl-reset-link:hover:not(:disabled) { color: var(--dsw-alias-state-error-primary); background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 7%, transparent); }
.awl-reset-link:disabled { opacity: 0.45; cursor: default; }
.awl-reset-box { display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: 7px; margin-left: auto; }
.awl-reset-question { color: var(--dsw-alias-label-primary); }
.awl-text-btn { min-height: 28px; padding: 3px 9px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 7px; background: transparent; color: var(--dsw-alias-label-primary); font: inherit; font-size: 11.5px; cursor: pointer; }
.awl-text-btn:hover:not(:disabled) { background: var(--dsw-alias-bg-layer-2); }
.awl-text-btn--danger { border-color: transparent; background: var(--dsw-alias-state-error-primary); color: var(--dsw-alias-bg-base); }
.awl-text-btn:disabled { opacity: 0.5; cursor: default; }
.awl-toast { position: absolute; left: 50%; bottom: 50px; transform: translateX(-50%); max-width: calc(100% - 32px); padding: 5px 12px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 999px; background: var(--dsw-alias-bg-overlay); color: var(--dsw-alias-label-primary); font-size: 12px; line-height: 1.5; white-space: nowrap; box-shadow: 0 4px 14px color-mix(in srgb, var(--dsw-alias-label-primary) 14%, transparent); pointer-events: none; z-index: 2; }

@media (max-width: 720px) {
  .awl-layer { padding: 12px; }
  .awl-dialog { height: calc(100dvh - 24px); max-height: calc(100dvh - 24px); border-radius: 16px; }
  .awl-head { padding: 14px 14px 12px 16px; }
  .awl-tabs { padding: 0 16px; }
  .awl-study { padding: 14px 16px 18px; gap: 14px; }
  .awl-stats { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .awl-flash { min-height: 360px; padding: 17px 18px 20px; }
  .awl-catalog { padding: 14px 16px 0; }
  .awl-foot { padding: 8px 16px; }
  .awl-result-count { width: 100%; margin-left: 0; }
}
@media (max-width: 440px) {
  .awl-layer { padding: 0; }
  .awl-dialog { width: 100%; height: 100dvh; max-height: 100dvh; border: 0; border-radius: 0; }
  .awl-head { padding: 13px 12px 10px 14px; }
  .awl-brand { gap: 9px; }
  .awl-brand-mark { width: 36px; height: 36px; border-radius: 11px; }
  .awl-title { font-size: 16px; }
  .awl-subtitle { font-size: 11.5px; }
  .awl-tabs { padding: 0 12px; }
  .awl-tab { padding-left: 10px; padding-right: 10px; }
  .awl-study { padding: 12px 12px 16px; }
  .awl-stat { padding: 9px 10px 10px; }
  .awl-stat-value { font-size: 21px; }
  .awl-goal-value { font-size: 15px; }
  .awl-flash { min-height: 340px; padding: 15px 14px 17px; border-radius: 17px; }
  .awl-word { font-size: clamp(34px, 11vw, 52px); }
  .awl-zh { font-size: 18px; }
  .awl-sense { padding: 9px 10px; gap: 8px; }
  .awl-answers { gap: 8px; }
  .awl-answer { min-height: 46px; font-size: 14px; }
  .awl-catalog { padding: 12px 12px 0; }
  .awl-row { padding: 10px 11px 11px; }
  .awl-foot { padding: 7px 12px; }
}
@media (max-height: 640px) {
  .awl-head { padding-top: 12px; padding-bottom: 10px; }
  .awl-study { padding-top: 12px; gap: 11px; }
  .awl-stat { padding-top: 8px; padding-bottom: 8px; }
  .awl-stat-value { font-size: 21px; }
  .awl-flash { min-height: 0; padding-top: 15px; padding-bottom: 16px; }
  .awl-word { font-size: clamp(36px, 6vw, 52px); }
}
@media (prefers-reduced-motion: reduce) {
  .awl-loading-dot { animation: none; }
}
`;

    function Styles() {
      return h('style', { key: 'dsh-awl-vocab-styles' }, CSS);
    }

    /* ------------------------------------------------------------------ *
     * Sidebar entry and study content
     * ------------------------------------------------------------------ */

    function FooterAction(props) {
      const t = props.t;
      const wide = props.wide !== false;
      const state = React.useSyncExternalStore(store.subscribe, store.getSnapshot);
      return h(
        React.Fragment,
        null,
        h(Styles, { key: 'styles' }),
        h(
          'button',
          {
            key: 'action',
            type: 'button',
            className: `awl-action${state.open ? ' is-active' : ''}`,
            'data-wide': wide ? 'true' : 'false',
            title: t('actionHint'),
            'aria-label': t('action'),
            'aria-expanded': state.open,
            'aria-controls': 'dsh-awl-vocab-dialog',
            onClick: (event) => {
              if (state.open) closePanel(true);
              else openPanel(event.currentTarget);
            },
          },
          h('span', { className: 'awl-action-icon' }, h(Icon, { name: 'book', size: wide ? 16 : 18 })),
          wide ? h('span', { className: 'awl-action-label' }, t('action')) : null,
        ),
      );
    }

    function Flashcard(props) {
      const { t, state, word, entry, current, total } = props;
      const kind = entry.requeued === true ? 'again' : state.records[word.id] !== undefined ? 'review' : 'new';
      const kindLabel = kind === 'again' ? t('againCard') : kind === 'review' ? t('reviewCard') : t('newCard');
      const canSpeak =
        typeof window !== 'undefined' &&
        typeof window.speechSynthesis !== 'undefined' &&
        typeof window.SpeechSynthesisUtterance === 'function';
      return h(
        'div',
        { className: 'awl-stage' },
        h(
          'article',
          { className: 'awl-flash', 'aria-label': word.word, tabIndex: -1 },
          h(
            'div',
            { className: 'awl-card-meta' },
            h('span', { className: 'awl-kind', 'data-kind': kind }, kindLabel),
            h('span', { className: 'awl-round-count' }, fill(t('roundCount'), { current, total })),
          ),
          h(
            'div',
            { className: 'awl-prompt' },
            h(
              'div',
              { className: 'awl-word-row' },
              h('h3', { className: 'awl-word', lang: 'en' }, word.word),
              canSpeak
                ? h(
                    'button',
                    {
                      type: 'button',
                      className: 'awl-icon-btn',
                      title: t('speak'),
                      'aria-label': `${t('speak')}: ${word.word}`,
                      onClick: () => speakWord(word.word),
                    },
                    h(Icon, { name: 'speaker', size: 18 }),
                  )
                : null,
            ),
            state.revealed
              ? h(
                  'div',
                  { className: 'awl-meaning' },
                  h('div', { className: 'awl-meaning-label' }, t('meaningLabel')),
                  h(
                    'div',
                    { className: 'awl-senses' },
                    word.senses.map((sense, index) =>
                      h(
                        'div',
                        { className: 'awl-sense', key: index },
                        h('span', { className: 'awl-pos' }, posText(t, sense)),
                        h('span', { className: 'awl-zh', lang: 'zh-CN' }, sense.zh),
                      ),
                    ),
                  ),
                )
              : h(
                  'div',
                  { className: 'awl-recall' },
                  h('p', { className: 'awl-recall-hint' }, t('recallHint')),
                  h(
                    'button',
                    { type: 'button', className: 'awl-reveal', onClick: revealCurrent },
                    h(Icon, { name: 'eye', size: 18 }),
                    t('reveal'),
                    h('kbd', { className: 'awl-kbd' }, t('spaceKey')),
                  ),
                ),
          ),
          state.revealed
            ? h(
                'div',
                { className: 'awl-answer-wrap' },
                h(
                  'div',
                  { className: 'awl-answers' },
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'awl-answer awl-answer--forgot',
                      disabled: state.saving,
                      onClick: () => void answerCurrent('forgot'),
                    },
                    t('forgot'),
                    h('kbd', { className: 'awl-kbd' }, t('oneKey')),
                  ),
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'awl-answer awl-answer--known',
                      disabled: state.saving,
                      onClick: () => void answerCurrent('known'),
                    },
                    h(Icon, { name: 'check', size: 18 }),
                    t('known'),
                    h('kbd', { className: 'awl-kbd' }, t('twoKey')),
                  ),
                ),
                state.saving ? h('p', { className: 'awl-saving', role: 'status' }, t('saving')) : null,
                state.reviewError !== null
                  ? h('p', { className: 'awl-inline-error', role: 'alert' }, t(state.reviewError))
                  : null,
              )
            : null,
        ),
      );
    }

    function Finished(props) {
      const { t, state, learned, mastered, due, todayNew, goal } = props;
      const total = state.words.length;
      const unseen = Math.max(0, total - learned);
      const allLearned = unseen === 0;
      const noWork = state.sessionAnswered === 0 && !allLearned;
      const title = allLearned ? t('finishAllTitle') : noWork ? t('finishTitleGoal') : t('finishTitle');
      const body = allLearned
        ? fill(t('finishAllBody'), { total })
        : noWork
          ? fill(t('finishBodyGoal'), { goal })
          : due > 0
            ? fill(t('finishBody'), {
                answers: state.sessionAnswered,
                todayNew,
                due,
              })
            : fill(t('finishBodyNoDue'), {
                answers: state.sessionAnswered,
                todayNew,
              });
      return h(
        'div',
        { className: 'awl-stage' },
        h(
          'div',
          { className: 'awl-finish', role: 'status', tabIndex: -1 },
          h('span', { className: 'awl-finish-icon' }, h(Icon, { name: 'check', size: 26 })),
          h('h3', { className: 'awl-finish-title' }, title),
          h('p', { className: 'awl-finish-body' }, body),
          due > 0 || unseen > 0
            ? h(
                'div',
                { className: 'awl-finish-actions' },
                due > 0
                  ? h(
                      'button',
                      {
                        type: 'button',
                        className: 'awl-btn',
                        onClick: () => {
                          beginSession();
                          focusInDialog('.awl-flash');
                        },
                      },
                      fill(t('reviewDue'), { count: due }),
                    )
                  : null,
                unseen > 0
                  ? h(
                      'button',
                      {
                        type: 'button',
                        className: `awl-btn${due > 0 ? ' awl-btn--secondary' : ''}`,
                        onClick: addExtraWords,
                      },
                      fill(t('learnMore'), { count: Math.min(10, unseen) }),
                    )
                  : null,
              )
            : null,
        ),
      );
    }

    function StudyView(props) {
      const { t, state } = props;
      const now = Date.now();
      const today = dayKeyAt(now);
      let learned = 0;
      let mastered = 0;
      let due = 0;
      for (const word of state.words) {
        const record = state.records[word.id];
        if (record === undefined) continue;
        learned += 1;
        if (record.level >= state.policy.masteredLevel) mastered += 1;
        if (record.dueAt <= now) due += 1;
      }
      const todayDay = state.days[today] !== undefined ? state.days[today] : { newWords: 0 };
      const todayNew = todayDay.newWords;
      const goal = state.policy.dailyNewGoal;
      const pct = Math.min(100, Math.round((todayNew / goal) * 100));
      const entry = state.queue[state.cursor];
      const byId = new Map(state.words.map((word) => [word.id, word]));
      const word = entry === undefined ? undefined : byId.get(entry.wordId);
      return h(
        'div',
        { className: 'awl-study' },
        h(
          'div',
          { className: 'awl-stats' },
          h(
            'div',
            { className: 'awl-stat' },
            h('span', { className: 'awl-stat-label' }, t('statLearned')),
            h('span', { className: 'awl-stat-value' }, learned, h('span', { className: 'awl-stat-total' }, `/ ${state.words.length}`)),
          ),
          h(
            'div',
            { className: 'awl-stat' },
            h('span', { className: 'awl-stat-label' }, t('statMastered')),
            h('span', { className: 'awl-stat-value' }, mastered),
          ),
          h(
            'div',
            { className: 'awl-stat' },
            h('span', { className: 'awl-stat-label' }, t('statDue')),
            h('span', { className: 'awl-stat-value' }, due),
          ),
          h(
            'div',
            { className: 'awl-stat awl-stat--goal' },
            h(
              'div',
              { className: 'awl-goal-line' },
              h('span', { className: 'awl-stat-label' }, t('statToday')),
              h('span', { className: 'awl-stat-value awl-goal-value' }, `${todayNew} / ${goal}`),
            ),
            h(
              'div',
              {
                className: 'awl-progress',
                role: 'progressbar',
                'aria-label': t('statToday'),
                'aria-valuemin': 0,
                'aria-valuemax': goal,
                'aria-valuenow': Math.min(todayNew, goal),
              },
              h('span', {
                className: `awl-progress-fill${pct >= 100 ? ' is-done' : ''}`,
                style: { width: `${pct}%` },
              }),
            ),
          ),
        ),
        word === undefined
          ? h(Finished, { t, state, learned, mastered, due, todayNew, goal })
          : h(Flashcard, {
              t,
              state,
              word,
              entry,
              current: Math.min(state.cursor + 1, state.queue.length),
              total: state.queue.length,
            }),
      );
    }

    function CatalogView(props) {
      const { t, state } = props;
      const query = state.search.trim().toLowerCase();
      const matches = state.words.filter((word) => {
        if (query !== '') {
          const haystack = `${word.word} ${word.senses.map((sense) => sense.zh).join(' ')}`.toLowerCase();
          if (!haystack.includes(query)) return false;
        }
        if (state.filter !== 'all' && statusOf(state.records[word.id]) !== state.filter) return false;
        return true;
      });
      const visible = matches.slice(0, state.listLimit);
      const more = Math.max(0, matches.length - visible.length);
      const filterLabels = {
        all: t('filterAll'),
        new: t('filterNew'),
        learning: t('filterLearning'),
        mastered: t('filterMastered'),
      };
      const statusLabels = {
        new: t('statusNew'),
        learning: t('statusLearning'),
        mastered: t('statusMastered'),
      };
      const empty =
        query !== ''
          ? { title: t('noResultsTitle'), body: t('noResultsBody') }
          : state.filter === 'mastered'
            ? { title: t('emptyMasteredTitle'), body: t('emptyMasteredBody') }
            : state.filter === 'learning'
              ? { title: t('emptyLearningTitle'), body: t('emptyLearningBody') }
              : state.filter === 'new'
                ? { title: t('emptyNewTitle'), body: t('emptyNewBody') }
                : { title: t('noResultsTitle'), body: t('noResultsBody') };
      return h(
        'div',
        { className: 'awl-catalog' },
        h(
          'div',
          { className: 'awl-search' },
          h(Icon, { name: 'search', size: 17 }),
          h('input', {
            type: 'search',
            value: state.search,
            placeholder: t('searchPlaceholder'),
            'aria-label': t('searchLabel'),
            autoComplete: 'off',
            spellCheck: false,
            onChange: (event) => {
              store.set({ search: event.target.value, listLimit: 80 });
            },
          }),
          state.search !== ''
            ? h(
                'button',
                {
                  type: 'button',
                  className: 'awl-clear-search',
                  title: t('clearSearch'),
                  'aria-label': t('clearSearch'),
                  onClick: () => store.set({ search: '', listLimit: 80 }),
                },
                h(Icon, { name: 'close', size: 14 }),
              )
            : null,
        ),
        h(
          'div',
          { className: 'awl-filters' },
          h(
            'div',
            { className: 'awl-filter-group', role: 'group', 'aria-label': t('filterAria') },
            FILTERS.map((filter) =>
              h(
                'button',
                {
                  key: filter,
                  type: 'button',
                  className: 'awl-filter',
                  'aria-pressed': state.filter === filter,
                  onClick: () => store.set({ filter, listLimit: 80 }),
                },
                filterLabels[filter],
              ),
            ),
          ),
          h('span', { className: 'awl-result-count' }, fill(t('resultCount'), { count: matches.length })),
        ),
        h(
          'div',
          { className: 'awl-list-wrap' },
          matches.length === 0
            ? h(
                'div',
                { className: 'awl-empty' },
                h('p', { className: 'awl-empty-title' }, empty.title),
                h('p', { className: 'awl-empty-body' }, empty.body),
              )
            : h(
                React.Fragment,
                null,
                h(
                  'ul',
                  { className: 'awl-list', 'aria-label': t('tabCatalog') },
                  visible.map((word) => {
                    const status = statusOf(state.records[word.id]);
                    return h(
                      'li',
                      { key: word.id, className: 'awl-row', 'data-status': status },
                      h(
                        'div',
                        { className: 'awl-row-head' },
                        h('span', { className: 'awl-row-word', lang: 'en' }, word.word),
                        h('span', { className: 'awl-status', 'data-status': status }, statusLabels[status]),
                      ),
                      h(
                        'div',
                        { className: 'awl-row-senses' },
                        word.senses.map((sense, index) =>
                          h(
                            'div',
                            { className: 'awl-row-sense', key: index },
                            h('span', { className: 'awl-row-pos' }, posText(t, sense)),
                            h('span', { className: 'awl-row-zh', lang: 'zh-CN' }, sense.zh),
                          ),
                        ),
                      ),
                    );
                  }),
                ),
                more > 0
                  ? h(
                      'div',
                      { className: 'awl-more' },
                      h(
                        'button',
                        {
                          type: 'button',
                          className: 'awl-btn awl-btn--secondary',
                          onClick: () => store.set({ listLimit: state.listLimit + 120 }),
                        },
                        fill(t('loadMore'), { count: Math.min(120, more) }),
                      ),
                    )
                  : null,
              ),
        ),
      );
    }

    function PanelFooter(props) {
      const { t, state } = props;
      const resetLinkRef = React.useRef(null);
      const cancelRef = React.useRef(null);
      const wasConfirming = React.useRef(false);

      React.useEffect(() => {
        if (state.resetConfirm) {
          wasConfirming.current = true;
          const frame = window.requestAnimationFrame(() => {
            if (cancelRef.current !== null) cancelRef.current.focus();
          });
          return () => window.cancelAnimationFrame(frame);
        }
        if (wasConfirming.current) {
          wasConfirming.current = false;
          const frame = window.requestAnimationFrame(() => {
            if (resetLinkRef.current !== null && !resetLinkRef.current.disabled) resetLinkRef.current.focus();
          });
          return () => window.cancelAnimationFrame(frame);
        }
        return undefined;
      }, [state.resetConfirm]);

      if (state.resetConfirm) {
        return h(
          'footer',
          { className: 'awl-foot' },
          h('span', { className: 'awl-reset-question' }, t('resetConfirm')),
          h(
            'div',
            { className: 'awl-reset-box' },
            h(
              'button',
              {
                type: 'button',
                className: 'awl-text-btn awl-text-btn--danger',
                disabled: state.resetting || state.saving,
                onClick: () => void resetProgress(),
              },
              state.resetting ? t('resetting') : t('resetConfirmYes'),
            ),
            h(
              'button',
              {
                type: 'button',
                className: 'awl-text-btn',
                disabled: state.resetting,
                ref: cancelRef,
                onClick: () => store.set({ resetConfirm: false, notice: null }),
              },
              t('resetCancel'),
            ),
          ),
        );
      }
      return h(
        'footer',
        { className: 'awl-foot' },
        h('span', { className: 'awl-foot-note' }, t('storageHint')),
        state.loaded
          ? h(
              'button',
              {
                type: 'button',
                className: 'awl-reset-link',
                disabled: state.saving || state.resetting,
                ref: resetLinkRef,
                onClick: () => store.set({ resetConfirm: true, notice: null }),
              },
              h(Icon, { name: 'reset', size: 14 }),
              t('reset'),
            )
          : null,
      );
    }

    function liveAnnouncement(t, state) {
      if (state.live === null || state.live === undefined) return '';
      const byId = new Map(state.words.map((word) => [word.id, word]));
      const word = byId.get(state.live.wordId);
      if (word === undefined) return '';
      if (state.live.kind === 'reveal') {
        const meaning = word.senses.map((sense) => `${posText(t, sense)} ${sense.zh}`).join('；');
        return fill(t('liveReveal'), { word: word.word, meaning });
      }
      if (state.live.kind === 'known' || state.live.kind === 'forgot') {
        const result = fill(t(state.live.kind === 'known' ? 'liveKnown' : state.live.queued === true ? 'liveForgot' : 'liveForgotLater'), {
          word: word.word,
        });
        if (state.live.nextWordId === null) return `${result} ${t('liveFinished')}`;
        const next = byId.get(state.live.nextWordId);
        return `${result} ${fill(t('liveNext'), {
          word: next === undefined ? '' : next.word,
          current: state.live.current,
          total: state.live.total,
        })}`;
      }
      return '';
    }

    function Panel(props) {
      const t = props.t;
      const state = React.useSyncExternalStore(store.subscribe, store.getSnapshot);
      const dialogRef = React.useRef(null);

      React.useEffect(() => {
        if (!state.open) {
          dialogNode = null;
          return undefined;
        }
        dialogNode = dialogRef.current;
        const frame = window.requestAnimationFrame(() => {
          if (dialogRef.current !== null) dialogRef.current.focus();
        });
        return () => {
          window.cancelAnimationFrame(frame);
        };
      }, [state.open]);

      React.useEffect(
        () => () => {
          dialogNode = null;
        },
        [],
      );

      if (!state.open) return null;

      const onLayerMouseDown = (event) => {
        if (event.target === event.currentTarget && !state.saving && !state.resetting) closePanel(true);
      };
      const onTabListKeyDown = (event) => {
        if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
        if (!(event.target instanceof Element)) return;
        const selected = event.target.closest('[role="tab"]');
        if (selected === null) return;
        const tabs = Array.from(event.currentTarget.querySelectorAll('[role="tab"]'));
        let index = tabs.indexOf(selected);
        if (index < 0 || tabs.length === 0) return;
        if (event.key === 'ArrowRight') index = (index + 1) % tabs.length;
        else if (event.key === 'ArrowLeft') index = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === 'Home') index = 0;
        else index = tabs.length - 1;
        event.preventDefault();
        changeTab(tabs[index].id === 'dsh-awl-vocab-tab-study' ? 'study' : 'catalog');
        tabs[index].focus();
      };
      const subtitle =
        state.words.length > 0
          ? fill(t('subtitle'), { count: state.words.length })
          : t('subtitleGeneric');
      const body =
        state.loading && !state.loaded
          ? h(
              'div',
              { className: 'awl-state', role: 'status' },
              h('span', { className: 'awl-loading-dot', 'aria-hidden': true }),
              h('p', { className: 'awl-state-title' }, t('loading')),
            )
          : state.loadError !== null && !state.loaded
            ? h(
                'div',
                { className: 'awl-state', role: 'alert' },
                h('p', { className: 'awl-state-title' }, t(state.loadError)),
                h('button', { type: 'button', className: 'awl-btn', onClick: () => void loadBootstrap() }, t('retry')),
              )
            : state.tab === 'study'
              ? h(StudyView, { t, state })
              : h(CatalogView, { t, state });
      return h(
        'div',
        { className: 'awl-layer', onMouseDown: onLayerMouseDown },
        h(
          'section',
          {
            className: 'awl-dialog',
            id: 'dsh-awl-vocab-dialog',
            role: 'dialog',
            'aria-modal': 'true',
            'aria-labelledby': 'dsh-awl-vocab-title',
            tabIndex: -1,
            ref: dialogRef,
          },
          h(Styles, { key: 'styles' }),
          h(
            'header',
            { className: 'awl-head' },
            h(
              'div',
              { className: 'awl-brand' },
              h('span', { className: 'awl-brand-mark' }, h(Icon, { name: 'book', size: 23 })),
              h(
                'div',
                { className: 'awl-brand-text' },
                h('h2', { className: 'awl-title', id: 'dsh-awl-vocab-title' }, t('title')),
                h('p', { className: 'awl-subtitle' }, subtitle),
              ),
            ),
            h(
              'button',
              {
                type: 'button',
                className: 'awl-close',
                title: t('close'),
                'aria-label': t('close'),
                onClick: () => closePanel(true),
              },
              h(Icon, { name: 'close', size: 18 }),
            ),
          ),
          h(
            'div',
            { className: 'awl-tabs' },
            h(
              'div',
              {
                className: 'awl-tablist',
                role: 'tablist',
                'aria-label': t('tabsAria'),
                onKeyDown: onTabListKeyDown,
              },
              h(
                'button',
                {
                  type: 'button',
                  className: 'awl-tab',
                  id: 'dsh-awl-vocab-tab-study',
                  role: 'tab',
                  'aria-selected': state.tab === 'study',
                  'aria-controls': 'dsh-awl-vocab-panel',
                  tabIndex: state.tab === 'study' ? 0 : -1,
                  onClick: () => changeTab('study'),
                },
                t('tabStudy'),
              ),
              h(
                'button',
                {
                  type: 'button',
                  className: 'awl-tab',
                  id: 'dsh-awl-vocab-tab-catalog',
                  role: 'tab',
                  'aria-selected': state.tab === 'catalog',
                  'aria-controls': 'dsh-awl-vocab-panel',
                  tabIndex: state.tab === 'catalog' ? 0 : -1,
                  onClick: () => changeTab('catalog'),
                },
                t('tabCatalog'),
              ),
            ),
            state.words.length > 0
              ? h('span', { className: 'awl-total' }, fill(t('totalWords'), { count: state.words.length }))
              : null,
          ),
          h(
            'div',
            {
              className: 'awl-panel',
              id: 'dsh-awl-vocab-panel',
              role: 'tabpanel',
              'aria-labelledby':
                state.tab === 'study' ? 'dsh-awl-vocab-tab-study' : 'dsh-awl-vocab-tab-catalog',
            },
            body,
          ),
          h(PanelFooter, { t, state }),
          state.notice !== null
            ? h(
                'div',
                {
                  className: 'awl-toast',
                  role: state.notice === 'resetDone' || state.notice === 'resetFailed' ? 'status' : undefined,
                  'aria-hidden':
                    state.notice === 'resetDone' || state.notice === 'resetFailed' ? undefined : true,
                },
                t(state.notice),
              )
            : null,
          h(
            'span',
            { className: 'awl-sr', role: 'status', 'aria-live': 'polite', 'aria-atomic': true },
            liveAnnouncement(t, state),
          ),
        ),
      );
    }

    /* ------------------------------------------------------------------ *
     * Plugin definition
     * ------------------------------------------------------------------ */

    return {
      name: 'dsh-awl-vocab',
      inject: ['slots', 'locale'],
      apply(ctx) {
        const t = ctx.locale.bind(NS);

        ctx.effect(
          () =>
            ctx.locale.register(NS, {
              en,
              zh,
            }),
          'dsh-awl-vocab: dictionaries',
        );

        ctx.effect(() => {
          const onKeyDown = (event) => {
            if (event.defaultPrevented || event.isComposing || event.repeat) return;
            if (event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey && event.code === 'KeyW') {
              event.preventDefault();
              togglePanel();
              return;
            }
            const snapshot = store.getSnapshot();
            if (!snapshot.open) return;
            if (event.key === 'Escape') {
              event.preventDefault();
              if (snapshot.resetConfirm) store.set({ resetConfirm: false, notice: null });
              else closePanel(true);
              return;
            }
            if (event.key === 'Tab' && dialogNode !== null) {
              const focusable = Array.from(
                dialogNode.querySelectorAll(
                  'button:not([disabled]), input:not([disabled]), select:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
                ),
              );
              if (focusable.length === 0) {
                event.preventDefault();
                dialogNode.focus();
                return;
              }
              const first = focusable[0];
              const last = focusable[focusable.length - 1];
              const active = document.activeElement;
              if (!dialogNode.contains(active)) {
                event.preventDefault();
                (event.shiftKey ? last : first).focus();
                return;
              }
              if (event.shiftKey && (active === first || active === dialogNode)) {
                event.preventDefault();
                last.focus();
                return;
              }
              if (!event.shiftKey && active === last) {
                event.preventDefault();
                first.focus();
                return;
              }
            }
            if (snapshot.tab !== 'study' || snapshot.resetConfirm || !snapshot.loaded) return;
            const target = event.target;
            if (
              target instanceof Element &&
              (target.tagName === 'INPUT' ||
                target.tagName === 'TEXTAREA' ||
                target.tagName === 'SELECT' ||
                target.isContentEditable)
            ) {
              return;
            }
            if (event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return;
            if (event.key === ' ' || event.code === 'Space') {
              if (target instanceof Element && target.closest('button, a, [role="button"]')) return;
              if (!snapshot.revealed && !snapshot.saving && snapshot.queue[snapshot.cursor] !== undefined) {
                event.preventDefault();
                revealCurrent();
              }
            } else if (event.key === '1') {
              if (snapshot.revealed && !snapshot.saving) {
                event.preventDefault();
                void answerCurrent('forgot');
              }
            } else if (event.key === '2') {
              if (snapshot.revealed && !snapshot.saving) {
                event.preventDefault();
                void answerCurrent('known');
              }
            }
          };
          window.addEventListener('keydown', onKeyDown);
          return () => window.removeEventListener('keydown', onKeyDown);
        }, 'dsh-awl-vocab: shortcuts');

        ctx.slots.inject('sidebar.footer.action', () =>
          ctx.slots.register(
            {
              name: 'sidebar.footer.action',
              id: 'dsh-awl-vocab-action',
              order: 20,
              label: () => t('action'),
              locale: NS,
              inject: () => ({ t }),
            },
            FooterAction,
          ),
        );

        ctx.slots.inject('shell.overlay', () =>
          ctx.slots.register(
            {
              name: 'shell.overlay',
              id: 'dsh-awl-vocab-panel',
              order: 900,
              label: () => t('title'),
              locale: NS,
              inject: () => ({ t }),
            },
            Panel,
          ),
        );
      },
    };
  },
});
