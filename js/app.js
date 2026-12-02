(() => {
  'use strict';

  const STORAGE_KEYS = {
    THEME: 'ct180_csdl_theme',
    WRONG_IDS: 'ct180_csdl_wrong_ids',
    HISTORY: 'ct180_csdl_history',
  };

  function buildAllQuestions() {
    const cktn = (Array.isArray(window.CSDL_QUESTIONS) ? window.CSDL_QUESTIONS : []).map((q) => ({
      ...q,
      id: `cktn_${q.id}`,
      deck: 'cktn',
    }));
    const de01 = Array.isArray(window.CSDL_DE01) ? window.CSDL_DE01 : [];
    const de02 = Array.isArray(window.CSDL_DE02) ? window.CSDL_DE02 : [];
    const de03Raw = [
      ...(Array.isArray(window.CSDL_DE03A) ? window.CSDL_DE03A : []),
      ...(Array.isArray(window.CSDL_DE03B) ? window.CSDL_DE03B : []),
    ];
    // Deduplicate overlap between De_03A and De_03B by normalized question+options signature
    const seenDe03 = new Set();
    const de03 = de03Raw.filter((q) => {
      const sig = `${(q.question || '').trim().toLowerCase()}|${(q.options || []).join('|').toLowerCase()}`;
      if (seenDe03.has(sig)) return false;
      seenDe03.add(sig);
      return true;
    });
    const de04 = Array.isArray(window.CSDL_DE04) ? window.CSDL_DE04 : [];
    const de05 = Array.isArray(window.CSDL_DE05) ? window.CSDL_DE05 : [];
    const de06 = Array.isArray(window.CSDL_DE06) ? window.CSDL_DE06 : [];
    const de07 = Array.isArray(window.CSDL_DE07) ? window.CSDL_DE07 : [];

    return [...cktn, ...de01, ...de02, ...de03, ...de04, ...de05, ...de06, ...de07];
  }

  const DECK_META = [
    { id: 'de07', label: 'Đề 07 (CT110H HK1 26-27 • Mới)' },
    { id: 'de01', label: 'Đề 01 (CSDL 2)' },
    { id: 'de02', label: 'Đề 02 (CSDL 2)' },
    { id: 'de03', label: 'Đề 03 (CSDL 2)' },
    { id: 'de04', label: 'Đề 04 (CSDL 2)' },
    { id: 'de05', label: 'Đề 05 (CSDL 2)' },
    { id: 'de06', label: 'Đề 06 (CSDL 2)' },
    { id: 'cktn', label: 'Đề CK-TN' },
  ];

  const state = {
    allQuestions: buildAllQuestions(),
    wrongIds: new Set(),
    history: [],
    mode: 'practice', // 'practice' | 'exam'
    viewMode: 'list', // 'list' | 'focus'
    activeDeck: 'de07',
    session: null,
  };

  const $ = (id) => document.getElementById(id);

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatRichText(text) {
    if (!text) return '';
    return escapeHtml(text)
      .replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  }

  function shuffleArray(arr) {
    const c = [...arr];
    for (let i = c.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [c[i], c[j]] = [c[j], c[i]];
    }
    return c;
  }

  function formatDuration(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function showToast(msg, type = 'info') {
    const box = $('toastContainer');
    const el = document.createElement('div');
    el.className = `toast-item ${type !== 'info' ? `toast-${type}` : ''}`;
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.2s ease';
      setTimeout(() => el.remove(), 220);
    }, 2400);
  }

  // ==================== STORAGE & THEME ====================
  function loadStorage() {
    applyTheme(localStorage.getItem(STORAGE_KEYS.THEME) || 'light');
    try {
      const w = JSON.parse(localStorage.getItem(STORAGE_KEYS.WRONG_IDS) || '[]');
      state.wrongIds = new Set(Array.isArray(w) ? w : []);
    } catch {
      state.wrongIds = new Set();
    }
    try {
      const h = JSON.parse(localStorage.getItem(STORAGE_KEYS.HISTORY) || '[]');
      state.history = Array.isArray(h) ? h : [];
    } catch {
      state.history = [];
    }
    populateDeckDropdown();
    updateWrongUI();
  }

  function saveWrongIds() {
    localStorage.setItem(STORAGE_KEYS.WRONG_IDS, JSON.stringify([...state.wrongIds]));
    updateWrongUI();
  }

  function saveHistory() {
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(state.history.slice(0, 30)));
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const icon = $('themeIcon');
    if (icon) {
      icon.innerHTML =
        theme === 'dark'
          ? '<circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>'
          : '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>';
    }
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  }

  function updateWrongUI() {
    const cnt = state.wrongIds.size;
    $('wrongCountBadge').textContent = cnt;
    $('btnWrongDeck').classList.toggle('hidden', cnt === 0);
    $('btnClearWrong').classList.toggle('hidden', cnt === 0);
  }

  function populateDeckDropdown() {
    const select = $('selectDeck');
    const deckCounts = new Map();
    const topicCounts = new Map();
    state.allQuestions.forEach((q) => {
      deckCounts.set(q.deck, (deckCounts.get(q.deck) || 0) + 1);
      topicCounts.set(q.topic, (topicCounts.get(q.topic) || 0) + 1);
    });

    if ($('brandSub')) {
      $('brandSub').textContent = `${state.allQuestions.length} câu hỏi • 7 Đề CSDL & Đề CK-TN kèm giải thích`;
    }

    select.innerHTML = '';

    // Group 1: Individual exam decks
    const grpDecks = document.createElement('optgroup');
    grpDecks.label = 'Theo từng bộ đề';
    DECK_META.forEach((d) => {
      const cnt = deckCounts.get(d.id) || 0;
      if (cnt === 0) return;
      const opt = document.createElement('option');
      opt.value = d.id;
      opt.textContent = `${d.label} (${cnt} câu)`;
      grpDecks.appendChild(opt);
    });
    select.appendChild(grpDecks);

    // Group 2: Random mixed exams
    const grpMix = document.createElement('optgroup');
    grpMix.label = 'Đề tổng hợp ngẫu nhiên';
    [
      { value: 'random50', text: 'Thi thử ngẫu nhiên 50 câu (tổng hợp)' },
      { value: 'random25', text: 'Thi thử ngẫu nhiên 25 câu (tổng hợp)' },
      { value: 'all', text: `Toàn bộ ngân hàng (${state.allQuestions.length} câu)` },
    ].forEach((item) => {
      const opt = document.createElement('option');
      opt.value = item.value;
      opt.textContent = item.text;
      grpMix.appendChild(opt);
    });
    select.appendChild(grpMix);

    // Group 3: By Topic
    const grpTopics = document.createElement('optgroup');
    grpTopics.label = 'Luyện theo chuyên đề';
    for (const [topic, cnt] of topicCounts.entries()) {
      const opt = document.createElement('option');
      opt.value = `topic:${topic}`;
      opt.textContent = `${topic} (${cnt} câu)`;
      grpTopics.appendChild(opt);
    }
    select.appendChild(grpTopics);
  }

  // ==================== SESSION ====================
  function launchDeck(deckId, { shuffleQuestions = false } = {}) {
    let pool = [];
    let title = '';
    let forceMode = state.mode;

    const deckMeta = DECK_META.find((d) => d.id === deckId);
    if (deckMeta) {
      pool = state.allQuestions.filter((q) => q.deck === deckId);
      if (shuffleQuestions) pool = shuffleArray(pool);
      title = `${deckMeta.label} (${pool.length} câu)`;
    } else if (deckId === 'all') {
      pool = shuffleQuestions ? shuffleArray(state.allQuestions) : [...state.allQuestions];
      title = `Toàn bộ ngân hàng (${pool.length} câu)`;
    } else if (deckId === 'random50') {
      pool = shuffleArray(state.allQuestions).slice(0, 50);
      title = 'Thi thử 50 câu ngẫu nhiên';
    } else if (deckId === 'random25') {
      pool = shuffleArray(state.allQuestions).slice(0, 25);
      title = 'Thi thử 25 câu ngẫu nhiên';
    } else if (deckId === 'wrong') {
      pool = state.allQuestions.filter((q) => state.wrongIds.has(q.id));
      if (shuffleQuestions) pool = shuffleArray(pool);
      title = 'Ôn câu hay sai';
      forceMode = 'practice';
    } else if (deckId.startsWith('topic:')) {
      const t = deckId.slice(6);
      pool = state.allQuestions.filter((q) => q.topic === t);
      if (shuffleQuestions) pool = shuffleArray(pool);
      title = t;
    }

    if (pool.length === 0) {
      showToast('Không có câu hỏi nào trong bộ đề này!', 'warning');
      return;
    }

    state.activeDeck = deckId;
    if (deckId !== 'wrong' && $('selectDeck')) {
      $('selectDeck').value = deckId;
    }
    startSession(pool, { title, mode: forceMode });
  }

  function startSession(rawPool, { title, mode }) {
    stopTimer();
    const questions = rawPool.map((q) => {
      const indexed = q.options.map((text, idx) => ({ text, isCorrect: idx === q.correctIndex }));
      const hasFixedOrder = q.options.some((o) => /tất cả|cả hai|không câu nào/i.test(o));
      const finalOpts = !hasFixedOrder ? shuffleArray(indexed) : indexed;
      return {
        ...q,
        shuffledOptions: finalOpts.map((o) => o.text),
        shuffledCorrectIndex: finalOpts.findIndex((o) => o.isCorrect),
      };
    });

    const examSec = Math.max(600, Math.round(questions.length * 75));

    state.session = {
      title,
      mode,
      questions,
      answers: {},
      flags: new Set(),
      submitted: false,
      reviewFilter: 'all',
      currentIndex: 0,
      elapsedSeconds: 0,
      remainingSeconds: mode === 'exam' ? examSec : 0,
      paused: false,
      timerId: null,
    };

    $('scoreBanner').style.display = 'none';
    $('filterBar').style.display = 'none';
    $('btnSidebarSubmit').classList.remove('hidden');
    $('btnSidebarSubmit').textContent = mode === 'exam' ? 'Nộp bài' : 'Xem tổng kết';
    $('btnToggleTimer').textContent = 'Tạm dừng';
    $('timerBox').classList.remove('timer-warning');
    $('progressHint').textContent =
      mode === 'exam' ? 'Chế độ Thi thử • Nộp bài để xem điểm' : 'Chọn đáp án để xem giải thích ngay';

    startTimer();
    renderWorkspace();
    renderPalette();
    updateProgress();
  }

  function startTimer() {
    stopTimer();
    updateTimerUI();
    state.session.timerId = setInterval(() => {
      const s = state.session;
      if (!s || s.submitted || s.paused) return;
      s.elapsedSeconds++;
      if (s.mode === 'exam') {
        s.remainingSeconds--;
        if (s.remainingSeconds <= 0) {
          s.remainingSeconds = 0;
          updateTimerUI();
          stopTimer();
          showToast('Hết giờ làm bài! Tự động nộp bài.', 'warning');
          submitSession();
          return;
        }
      }
      updateTimerUI();
    }, 1000);
  }

  function stopTimer() {
    if (state.session && state.session.timerId) {
      clearInterval(state.session.timerId);
      state.session.timerId = null;
    }
  }

  function updateTimerUI() {
    const s = state.session;
    if (!s) return;
    const sec = s.mode === 'exam' ? s.remainingSeconds : s.elapsedSeconds;
    $('timerDisplay').textContent = formatDuration(sec);
    $('timerBox').classList.toggle('timer-warning', s.mode === 'exam' && s.remainingSeconds <= 120 && !s.submitted);
  }

  // ==================== RENDERING ====================
  function getVisibleIndices() {
    const s = state.session;
    if (!s) return [];
    const all = s.questions.map((_, i) => i);
    if (!s.submitted || s.reviewFilter === 'all') return all;
    if (s.reviewFilter === 'wrong') return all.filter((i) => s.answers[i] !== undefined && s.answers[i] !== s.questions[i].shuffledCorrectIndex);
    if (s.reviewFilter === 'correct') return all.filter((i) => s.answers[i] === s.questions[i].shuffledCorrectIndex);
    if (s.reviewFilter === 'unanswered') return all.filter((i) => s.answers[i] === undefined);
    if (s.reviewFilter === 'flagged') return all.filter((i) => s.flags.has(i));
    return all;
  }

  function renderTablesHtml(tables) {
    if (!Array.isArray(tables) || tables.length === 0) return '';
    const inner = tables
      .map((tb) => {
        const ths = tb.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('');
        const trs = tb.rows
          .map((r) => `<tr>${r.map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`)
          .join('');
        return `
          <div class="rel-table-box">
            <div class="rel-table-title">${escapeHtml(tb.title)}</div>
            <table class="rel-table">
              <thead><tr>${ths}</tr></thead>
              <tbody>${trs}</tbody>
            </table>
          </div>`;
      })
      .join('');
    return `<div class="tables-wrap">${inner}</div>`;
  }

  function buildQuestionCard(idx, isFocus) {
    const s = state.session;
    const q = s.questions[idx];
    const selected = s.answers[idx];
    const isAnswered = selected !== undefined;
    const showFeedback = s.submitted || (s.mode === 'practice' && isAnswered);
    const isFlagged = s.flags.has(idx);
    const letters = ['A', 'B', 'C', 'D', 'E'];

    const card = document.createElement('article');
    card.id = `q-card-${idx}`;
    let cls = 'question-card';
    if (showFeedback && isAnswered) cls += selected === q.shuffledCorrectIndex ? ' status-correct' : ' status-wrong';
    else if (isFlagged) cls += ' flagged';
    card.className = cls;

    const codeHtml = q.code ? `<pre class="sql-block">${escapeHtml(q.code)}</pre>` : '';
    const tablesHtml = renderTablesHtml(q.tables);

    const optionsHtml = q.shuffledOptions
      .map((optText, optIdx) => {
        let optCls = 'option-item';
        if (showFeedback) {
          if (optIdx === q.shuffledCorrectIndex) optCls += ' is-correct-answer';
          else if (selected === optIdx && optIdx !== q.shuffledCorrectIndex) optCls += ' is-wrong-answer';
        } else if (selected === optIdx) {
          optCls += ' selected';
        }
        const textCls = q.isCodeOptions ? 'option-text is-code' : 'option-text';
        const formattedOpt = q.isCodeOptions ? escapeHtml(optText) : formatRichText(optText);
        return `
          <button type="button" class="${optCls}" data-q-idx="${idx}" data-opt-idx="${optIdx}" ${showFeedback ? 'disabled' : ''}>
            <span class="option-letter">${letters[optIdx] || optIdx + 1}</span>
            <span class="${textCls}">${formattedOpt}</span>
          </button>`;
      })
      .join('');

    let feedbackHtml = '';
    if (showFeedback) {
      const correctLetter = letters[q.shuffledCorrectIndex];
      let fbCls = 'feedback-wrong';
      let fbTitle = `Chưa chính xác • Đáp án đúng là ${correctLetter}`;
      if (!isAnswered) {
        fbCls = 'feedback-unanswered';
        fbTitle = `Chưa trả lời • Đáp án đúng là ${correctLetter}`;
      } else if (selected === q.shuffledCorrectIndex) {
        fbCls = 'feedback-correct';
        fbTitle = `Chính xác! Đáp án đúng là ${correctLetter}`;
      }
      feedbackHtml = `
        <div class="answer-feedback ${fbCls}">
          <strong>${fbTitle}</strong>\n${formatRichText(q.explanation || '')}
        </div>`;
    }

    const focusNavHtml = isFocus
      ? `<div class="focus-nav">
           <button type="button" class="btn btn-secondary" id="btnFocusPrev">&larr; Câu trước</button>
           <span style="font-size: 0.84rem; color: var(--text-muted);">${idx + 1} / ${s.questions.length}</span>
           <button type="button" class="btn btn-primary" id="btnFocusNext">Câu tiếp &rarr;</button>
         </div>`
      : '';

    card.innerHTML = `
      <div class="question-header">
        <div class="question-meta">
          <span class="question-num-tag">Câu ${idx + 1}</span>
          <span class="question-chapter-tag">${escapeHtml(q.topic)}</span>
        </div>
        <button type="button" class="btn-flag ${isFlagged ? 'active' : ''}" data-flag-idx="${idx}">
          ${isFlagged ? '★ Đã đánh dấu' : 'Đánh dấu'}
        </button>
      </div>
      <div class="question-title">${formatRichText(q.question)}</div>
      ${codeHtml}
      ${tablesHtml}
      <div class="options-list">${optionsHtml}</div>
      ${feedbackHtml}
      ${focusNavHtml}
    `;

    card.querySelectorAll('.option-item').forEach((btn) => {
      btn.addEventListener('click', () => handleSelect(Number(btn.dataset.qIdx), Number(btn.dataset.optIdx)));
    });
    const flagBtn = card.querySelector('.btn-flag');
    if (flagBtn) flagBtn.addEventListener('click', () => toggleFlag(Number(flagBtn.dataset.flagIdx)));

    return card;
  }

  function renderWorkspace() {
    const s = state.session;
    if (!s) return;
    const container = $('questionsContainer');
    container.innerHTML = '';
    const visible = getVisibleIndices();

    if (visible.length === 0) {
      container.innerHTML = '<div class="question-card" style="text-align:center; padding:2.5rem; color:var(--text-muted);">Không có câu hỏi nào trong mục lọc này.</div>';
      return;
    }

    if (state.viewMode === 'focus') {
      if (!visible.includes(s.currentIndex)) s.currentIndex = visible[0];
      container.appendChild(buildQuestionCard(s.currentIndex, true));
      const pos = visible.indexOf(s.currentIndex);
      const prev = $('btnFocusPrev');
      const next = $('btnFocusNext');
      if (prev) {
        prev.disabled = pos <= 0;
        prev.addEventListener('click', () => navigateFocus(-1));
      }
      if (next) {
        next.disabled = pos >= visible.length - 1;
        next.addEventListener('click', () => navigateFocus(1));
      }
    } else {
      visible.forEach((idx) => container.appendChild(buildQuestionCard(idx, false)));
      if (!s.submitted) {
        const subCard = document.createElement('div');
        subCard.className = 'submit-list-card';
        subCard.innerHTML = `
          <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 1rem;">
            Bạn đã trả lời <strong>${Object.keys(s.answers).length}/${s.questions.length}</strong> câu hỏi.
          </p>
          <button type="button" class="btn btn-primary" id="btnBottomSubmit" style="padding: 0.8rem 2.5rem;">
            ${s.mode === 'exam' ? 'Nộp bài & Chấm điểm' : 'Xem tổng kết điểm'}
          </button>`;
        container.appendChild(subCard);
        $('btnBottomSubmit').addEventListener('click', confirmSubmit);
      }
    }
  }

  function handleSelect(qIdx, optIdx) {
    const s = state.session;
    if (!s || s.submitted) return;
    if (s.mode === 'practice' && s.answers[qIdx] !== undefined) return;

    s.answers[qIdx] = optIdx;
    s.currentIndex = qIdx;
    const q = s.questions[qIdx];

    if (s.mode === 'practice') {
      if (optIdx === q.shuffledCorrectIndex) {
        if (state.wrongIds.has(q.id)) {
          state.wrongIds.delete(q.id);
          saveWrongIds();
        }
      } else {
        state.wrongIds.add(q.id);
        saveWrongIds();
      }
    }

    if (state.viewMode === 'list') {
      const old = $(`q-card-${qIdx}`);
      if (old) old.replaceWith(buildQuestionCard(qIdx, false));
      const bSub = $('btnBottomSubmit');
      if (bSub && bSub.previousElementSibling) {
        bSub.previousElementSibling.innerHTML = `Bạn đã trả lời <strong>${Object.keys(s.answers).length}/${s.questions.length}</strong> câu hỏi.`;
      }
    } else {
      renderWorkspace();
    }
    renderPalette();
    updateProgress();
  }

  function toggleFlag(qIdx) {
    const s = state.session;
    if (!s) return;
    if (s.flags.has(qIdx)) s.flags.delete(qIdx);
    else s.flags.add(qIdx);

    if (state.viewMode === 'list') {
      const old = $(`q-card-${qIdx}`);
      if (old) old.replaceWith(buildQuestionCard(qIdx, false));
    } else {
      renderWorkspace();
    }
    renderPalette();
  }

  function navigateFocus(delta) {
    const s = state.session;
    if (!s) return;
    const visible = getVisibleIndices();
    const pos = visible.indexOf(s.currentIndex);
    const next = pos + delta;
    if (next >= 0 && next < visible.length) {
      s.currentIndex = visible[next];
      renderWorkspace();
      renderPalette();
    }
  }

  function updateProgress() {
    const s = state.session;
    if (!s) return;
    const answered = Object.keys(s.answers).length;
    const total = s.questions.length;
    const pct = total > 0 ? Math.round((answered / total) * 100) : 0;

    $('progressCount').textContent = `${answered}/${total}`;
    $('answeredCountBadge').textContent = `${answered}/${total}`;
    $('mobileProgressBadge').textContent = `${answered}/${total}`;
    $('paletteTitle').textContent = `Danh sách ${total} câu`;
    $('progressBar').style.width = `${pct}%`;
  }

  function renderPalette() {
    const s = state.session;
    if (!s) return;
    const grid = $('paletteGrid');
    grid.innerHTML = '';

    s.questions.forEach((q, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const isAnswered = s.answers[idx] !== undefined;
      const showGrade = s.submitted || (s.mode === 'practice' && isAnswered);

      let cls = 'palette-btn';
      if (state.viewMode === 'focus' && idx === s.currentIndex) cls += ' active';
      if (s.flags.has(idx)) cls += ' flagged';
      if (showGrade && isAnswered) cls += s.answers[idx] === q.shuffledCorrectIndex ? ' result-correct' : ' result-wrong';
      else if (isAnswered) cls += ' answered';

      btn.className = cls;
      btn.textContent = idx + 1;
      btn.addEventListener('click', () => {
        s.currentIndex = idx;
        if (s.submitted && s.reviewFilter !== 'all') {
          s.reviewFilter = 'all';
          updateFilterBtns();
          renderWorkspace();
        } else if (state.viewMode === 'focus') {
          renderWorkspace();
        } else {
          const el = $(`q-card-${idx}`);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        renderPalette();
        closeMobileSidebar();
      });
      grid.appendChild(btn);
    });
  }

  // ==================== SUBMIT & ANALYTICS ====================
  function confirmSubmit() {
    const s = state.session;
    if (!s || s.submitted) return;
    const unanswered = s.questions.length - Object.keys(s.answers).length;
    if (s.mode === 'exam' && unanswered > 0) {
      if (!window.confirm(`Bạn còn ${unanswered} câu chưa trả lời. Bạn có chắc muốn nộp bài không?`)) return;
    }
    submitSession();
  }

  function submitSession() {
    const s = state.session;
    if (!s || s.submitted) return;
    stopTimer();
    s.submitted = true;
    s.reviewFilter = 'all';

    let correct = 0, wrong = 0, unanswered = 0;
    const topicStats = {};

    s.questions.forEach((q, idx) => {
      if (!topicStats[q.topic]) topicStats[q.topic] = { topic: q.topic, total: 0, correct: 0 };
      topicStats[q.topic].total++;

      const ans = s.answers[idx];
      if (ans === undefined) {
        unanswered++;
        state.wrongIds.add(q.id);
      } else if (ans === q.shuffledCorrectIndex) {
        correct++;
        topicStats[q.topic].correct++;
        if (state.wrongIds.has(q.id)) state.wrongIds.delete(q.id);
      } else {
        wrong++;
        state.wrongIds.add(q.id);
      }
    });
    saveWrongIds();

    const total = s.questions.length;
    const score10 = total > 0 ? ((correct / total) * 10).toFixed(1) : '0.0';
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    let grade = 'Cần cố gắng thêm';
    if (pct >= 90) grade = 'Xuất sắc';
    else if (pct >= 80) grade = 'Giỏi';
    else if (pct >= 65) grade = 'Khá';
    else if (pct >= 50) grade = 'Trung bình';

    state.history.unshift({
      date: new Date().toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' }),
      deck: s.title,
      score: score10,
      correct: `${correct}/${total}`,
      duration: formatDuration(s.elapsedSeconds),
    });
    saveHistory();

    $('scoreVal').textContent = score10;
    $('scoreGrade').textContent = `${grade} (${pct}%)`;
    $('statCorrect').textContent = `${correct}/${total}`;
    $('statWrong').textContent = wrong;
    $('statUnanswered').textContent = unanswered;
    $('statTime').textContent = formatDuration(s.elapsedSeconds);
    $('btnRetrySessionWrong').classList.toggle('hidden', wrong + unanswered === 0);

    const topicsArr = Object.values(topicStats);
    $('topicAnalyticsSection').classList.toggle('hidden', topicsArr.length <= 1);

    const grid = $('topicAnalyticsGrid');
    grid.innerHTML = '';
    topicsArr
      .sort((a, b) => a.correct / a.total - b.correct / b.total)
      .forEach((item) => {
        const rate = Math.round((item.correct / item.total) * 100);
        const barCls = rate >= 80 ? 'bar-high' : rate >= 50 ? 'bar-mid' : 'bar-low';
        const div = document.createElement('div');
        div.className = 'topic-stat-item';
        div.innerHTML = `
          <div class="topic-stat-top">
            <span>${escapeHtml(item.topic)}</span>
            <span style="font-family: var(--font-mono);">${item.correct}/${item.total} (${rate}%)</span>
          </div>
          <div class="topic-bar-track"><div class="topic-bar-fill ${barCls}" style="width: ${rate}%"></div></div>
        `;
        grid.appendChild(div);
      });

    $('scoreBanner').style.display = 'flex';
    $('filterBar').style.display = 'flex';
    $('btnSidebarSubmit').classList.add('hidden');
    updateFilterBtns();
    renderWorkspace();
    renderPalette();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function updateFilterBtns() {
    document.querySelectorAll('#filterBar .filter-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.filter === state.session?.reviewFilter);
    });
  }

  function renderHistoryTable() {
    const tbody = $('historyTableBody');
    if (state.history.length === 0) {
      tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; padding:1.5rem; color:var(--text-muted);">Chưa có lịch sử làm bài.</td></tr>';
      return;
    }
    tbody.innerHTML = state.history
      .map(
        (h, i) => `
        <tr>
          <td>${i + 1}</td>
          <td>${escapeHtml(h.date)}</td>
          <td>${escapeHtml(h.deck)}</td>
          <td style="font-weight:700; color:var(--primary);">${escapeHtml(h.score)}</td>
          <td>${escapeHtml(h.correct)}</td>
          <td>${escapeHtml(h.duration)}</td>
        </tr>`
      )
      .join('');
  }

  function openModal(id) {
    if (id === 'historyModal') renderHistoryTable();
    $(id).classList.add('active');
  }

  function closeModal(id) {
    $(id).classList.remove('active');
  }

  function openMobileSidebar() {
    $('quizSidebar').classList.add('drawer-open');
    $('sidebarBackdrop').classList.add('active');
  }

  function closeMobileSidebar() {
    $('quizSidebar').classList.remove('drawer-open');
    $('sidebarBackdrop').classList.remove('active');
  }

  // ==================== EVENTS ====================
  function bindEvents() {
    $('btnBrandTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    $('themeToggle').addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme') || 'light';
      applyTheme(cur === 'dark' ? 'light' : 'dark');
    });
    $('btnHistory').addEventListener('click', () => openModal('historyModal'));

    document.querySelectorAll('[data-close-modal]').forEach((b) =>
      b.addEventListener('click', () => closeModal(b.dataset.closeModal))
    );
    $('historyModal').addEventListener('click', (e) => {
      if (e.target.id === 'historyModal') closeModal('historyModal');
    });

    // Mode switch right on main bar
    [$('btnModePractice'), $('btnModeExam')].forEach((b) => {
      b.addEventListener('click', () => {
        if (state.mode === b.dataset.mode) return;
        state.mode = b.dataset.mode;
        $('btnModePractice').classList.toggle('active', state.mode === 'practice');
        $('btnModeExam').classList.toggle('active', state.mode === 'exam');
        launchDeck(state.activeDeck);
        showToast(state.mode === 'exam' ? 'Đã chuyển sang chế độ Thi thử' : 'Đã chuyển sang chế độ Ôn tập', 'info');
      });
    });

    // Deck dropdown
    $('selectDeck').addEventListener('change', (e) => {
      launchDeck(e.target.value);
    });

    // Wrong deck retry
    $('btnWrongDeck').addEventListener('click', () => {
      launchDeck('wrong');
      showToast('Đang ôn lại các câu hay sai', 'warning');
    });

    // Shuffle & restart
    $('btnShuffleRestart').addEventListener('click', () => {
      launchDeck(state.activeDeck, { shuffleQuestions: true });
      showToast('Đã đảo thứ tự câu hỏi và làm mới đề!', 'success');
    });

    // View mode toggle
    $('btnViewList').addEventListener('click', () => {
      state.viewMode = 'list';
      $('btnViewList').classList.add('active');
      $('btnViewFocus').classList.remove('active');
      renderWorkspace();
      renderPalette();
    });
    $('btnViewFocus').addEventListener('click', () => {
      state.viewMode = 'focus';
      $('btnViewFocus').classList.add('active');
      $('btnViewList').classList.remove('active');
      renderWorkspace();
      renderPalette();
    });

    $('btnToggleTimer').addEventListener('click', () => {
      const s = state.session;
      if (!s || s.submitted) return;
      s.paused = !s.paused;
      $('btnToggleTimer').textContent = s.paused ? 'Tiếp tục' : 'Tạm dừng';
    });

    $('btnSidebarSubmit').addEventListener('click', confirmSubmit);
    $('btnRetake').addEventListener('click', () => launchDeck(state.activeDeck));
    $('btnRetrySessionWrong').addEventListener('click', () => {
      const s = state.session;
      if (!s) return;
      const wrongQs = s.questions
        .filter((q, idx) => s.answers[idx] !== q.shuffledCorrectIndex)
        .map((q) => state.allQuestions.find((orig) => orig.id === q.id))
        .filter(Boolean);
      startSession(wrongQs, { title: 'Làm lại câu sai', mode: 'practice' });
    });

    document.querySelectorAll('#filterBar .filter-btn').forEach((b) => {
      b.addEventListener('click', () => {
        if (!state.session) return;
        state.session.reviewFilter = b.dataset.filter;
        updateFilterBtns();
        renderWorkspace();
        renderPalette();
      });
    });

    $('btnClearWrong').addEventListener('click', () => {
      if (!window.confirm('Xóa toàn bộ danh sách câu hay sai?')) return;
      state.wrongIds.clear();
      saveWrongIds();
      showToast('Đã xóa danh sách câu hay sai.', 'info');
    });
    $('btnClearHistory').addEventListener('click', () => {
      if (!window.confirm('Xóa lịch sử làm bài?')) return;
      state.history = [];
      saveHistory();
      renderHistoryTable();
    });

    $('btnMobilePalette').addEventListener('click', openMobileSidebar);
    $('btnCloseSidebar').addEventListener('click', closeMobileSidebar);
    $('sidebarBackdrop').addEventListener('click', closeMobileSidebar);

    document.addEventListener('keydown', (e) => {
      const tag = document.activeElement?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      if (e.key === 'Escape') {
        closeModal('historyModal');
        closeMobileSidebar();
        return;
      }
      if ($('historyModal').classList.contains('active')) return;
      if (!state.session || state.viewMode !== 'focus') return;

      const key = e.key.toLowerCase();
      if (key === 'arrowleft') {
        e.preventDefault();
        navigateFocus(-1);
      } else if (key === 'arrowright') {
        e.preventDefault();
        navigateFocus(1);
      } else if (key === 'f') {
        e.preventDefault();
        toggleFlag(state.session.currentIndex);
      } else {
        const map = { '1': 0, '2': 1, '3': 2, '4': 3, '5': 4, a: 0, b: 1, c: 2, d: 3, e: 4 };
        const idx = map[key];
        const q = state.session.questions[state.session.currentIndex];
        if (idx !== undefined && q && idx < q.shuffledOptions.length) {
          handleSelect(state.session.currentIndex, idx);
        }
      }
    });
  }

  function init() {
    loadStorage();
    bindEvents();
    launchDeck('de07');
  }

  document.addEventListener('DOMContentLoaded', init);
})();
