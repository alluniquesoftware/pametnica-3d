/**
 * Админ панел и ПИН прозор — потпуно без блинкања и поновног исцртавања модала.
 * - Поновно употребљив ПИН прозор (за Админ панел и за ресет поена из заглавља)
 * - 4 таба: Речи, Реченице, Мислиша (шаблони), Подешавања и ресет
 * - Аутоматска подршка за латиницу -> штампану ћирилицу са прегледом уживо
 * - Експлицитно чување преко дугмета „💾 Сачувај“
 */

import { MISLISA_GRADES, MISLISA_LETTERS, SERBIAN_CYRILLIC_ALPHABET } from '../data/defaultData.js?v=26';
import { ICON_GALLERY, renderMediaHtml } from '../data/illustrations.js?v=26';
import {
  compressImageFile,
  downloadJsonFile,
  readJsonTemplateFile,
  getStorageUsage,
  isSerbianCyrillicWord,
  latinToSerbianCyrillic
} from '../core/storage.js?v=26';
import { appState } from '../core/state.js?v=26';
import { soundEngine } from '../audio/soundEngine.js?v=26';
import { speechEngine } from '../audio/speechEngine.js?v=26';
import { escapeHtml, showToast, showConfirmModal } from '../core/ui.js?v=26';

const EXPECTED_WORD_LENGTH = { 1: 3, 2: 4, 3: 5, 4: 6 };

/**
 * Отвара миран ПИН прозор без треперења при куцању цифара.
 */
export function openPinPromptModal({
  icon = '🔐',
  title = 'Админ панел',
  subtitle = '',
  onSuccess = null,
  keepModalOpenOnSuccess = false
} = {}) {
  const modalRoot = document.getElementById('modal-root');
  if (!modalRoot) return;

  let enteredPin = '';
  let keyHandler = null;
  const isDefaultPin = appState.data.settings.adminPin === '1234';
  const subText =
    subtitle ||
    `Унесите 4-цифрени ПИН за родитеље и учитеље${isDefaultPin ? ' (подразумевано: 1234)' : ''}.`;

  function detachKeyboard() {
    if (keyHandler) {
      window.removeEventListener('keydown', keyHandler);
      keyHandler = null;
    }
  }

  function closeModal() {
    detachKeyboard();
    modalRoot.classList.add('hidden');
    modalRoot.classList.remove('modal-fade-in');
    modalRoot.innerHTML = '';
    modalRoot.onclick = null;
  }

  // Монтирај ПИН картицу ЈЕДНОМ — без поновног рендеровања на сваку цифру!
  modalRoot.classList.remove('hidden');
  modalRoot.classList.add('modal-fade-in');
  modalRoot.innerHTML = `
    <div class="modal-card modal-card-enter" role="dialog" aria-label="${escapeHtml(title)}">
      <div class="pin-modal-body">
        <div style="display:flex;justify-content:flex-end;">
          <button type="button" class="modal-close-btn" id="pin-close-btn" aria-label="Затвори">✕</button>
        </div>
        <div class="pin-icon" aria-hidden="true">${icon}</div>
        <h2>${escapeHtml(title)}</h2>
        <p class="pin-subtitle">${escapeHtml(subText)}</p>

        <div class="pin-dots" id="pin-dots">
          <span class="pin-dot" data-dot="0"></span>
          <span class="pin-dot" data-dot="1"></span>
          <span class="pin-dot" data-dot="2"></span>
          <span class="pin-dot" data-dot="3"></span>
        </div>

        <div class="pin-error-msg" id="pin-error-msg"></div>

        <div class="pin-keypad">
          ${['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', '⌫'].map((key) => `
            <button type="button" class="pin-key" data-pin-key="${key}">${key}</button>
          `).join('')}
        </div>
      </div>
    </div>
  `;

  const dotsWrap = modalRoot.querySelector('#pin-dots');
  const dotEls = modalRoot.querySelectorAll('.pin-dot');
  const errorEl = modalRoot.querySelector('#pin-error-msg');

  function syncDotsDom(errorMsg = '') {
    dotEls.forEach((dot, idx) => {
      dot.classList.toggle('filled', idx < enteredPin.length);
    });
    if (errorEl) errorEl.textContent = errorMsg;
    if (errorMsg && dotsWrap) {
      dotsWrap.classList.remove('shake');
      void dotsWrap.offsetWidth;
      dotsWrap.classList.add('shake');
    }
  }

  function handlePinInput(key) {
    soundEngine.click();
    if (key === 'C') {
      enteredPin = '';
      syncDotsDom('');
      return;
    }
    if (key === '⌫') {
      enteredPin = enteredPin.slice(0, -1);
      syncDotsDom('');
      return;
    }
    if (/^\d$/.test(key) && enteredPin.length < 4) {
      enteredPin += key;
      syncDotsDom('');
      if (enteredPin.length === 4) {
        if (enteredPin === appState.data.settings.adminPin) {
          soundEngine.correct();
          detachKeyboard();
          if (!keepModalOpenOnSuccess) {
            closeModal();
          }
          if (onSuccess) onSuccess(closeModal);
        } else {
          soundEngine.wrong();
          enteredPin = '';
          syncDotsDom('Погрешан ПИН. Покушајте поново.');
        }
      }
    }
  }

  modalRoot.querySelector('#pin-close-btn').addEventListener('click', () => {
    soundEngine.click();
    closeModal();
  });

  modalRoot.onclick = (e) => {
    if (e.target === modalRoot) closeModal();
  };

  modalRoot.querySelectorAll('.pin-key').forEach((btn) => {
    btn.addEventListener('click', () => handlePinInput(btn.dataset.pinKey));
  });

  keyHandler = (e) => {
    if (e.key === 'Escape') {
      closeModal();
    } else if (/^\d$/.test(e.key)) {
      handlePinInput(e.key);
    } else if (e.key === 'Backspace') {
      handlePinInput('⌫');
    }
  };
  window.addEventListener('keydown', keyHandler);
}

/**
 * Отвара ПИН прозор, па након успешног ПИН-а без блинкања отвара Админ панел.
 */
export function openAdminFlow({ onContentUpdated } = {}) {
  openPinPromptModal({
    icon: '🔐',
    title: 'Админ панел',
    keepModalOpenOnSuccess: true,
    onSuccess: (closeModal) => {
      mountAdminPanel({ onContentUpdated, closeModal });
    }
  });
}

// =========================================================
// ГЛАВНИ АДМИН ПАНЕЛ (ЈЕДНО МОНТИРАЊЕ ОКВИРА, БЕЗ БЛИНКАЊА)
// =========================================================
function mountAdminPanel({ onContentUpdated, closeModal }) {
  const modalRoot = document.getElementById('modal-root');
  if (!modalRoot) return;

  let activeTab = 'words';

  // Стање за таб Речи
  let wordFilterLevel = 'all';
  let wordForm = createEmptyWordForm(1);

  // Стање за таб Реченице
  let sentFilterLevel = 'all';
  let sentForm = createEmptySentenceForm(1);

  // Стање за таб Мислиша
  let misFilterGrade = 'all';
  let misForm = createEmptyMislisaForm('razred1');

  // Нацрт подешавања (чува се тек кликом на „💾 Сачувај подешавања“)
  let settingsDraft = {
    speechMode: appState.data.settings.speechMode || 'auto',
    speechVoiceUri: appState.data.settings.speechVoiceUri || '',
    customLetterAudio: { ...(appState.data.customLetterAudio || {}) },
    oldPin: '',
    newPin: '',
    confirmPin: '',
    dirty: false
  };

  let escHandler = (e) => {
    if (e.key === 'Escape') {
      handleClose();
    }
  };
  window.addEventListener('keydown', escHandler);

  function handleClose() {
    window.removeEventListener('keydown', escHandler);
    speechEngine.stop();
    closeModal();
  }

  function createEmptyWordForm(lvl = 1) {
    return {
      id: null,
      level: lvl,
      word: '',
      mediaMode: 'icon',
      icon: '🐶',
      svgKey: null,
      imageData: null,
      imageMeta: ''
    };
  }

  function createEmptySentenceForm(lvl = 1) {
    return {
      id: null,
      level: lvl,
      sentence: '',
      distractorsText: '',
      mediaMode: 'icon',
      icon: '📖',
      svgKey: null,
      imageData: null,
      imageMeta: ''
    };
  }

  function createEmptyMislisaForm(grade = 'razred1') {
    return {
      id: null,
      grade: grade === 'all' ? 'razred1' : grade,
      question: '',
      options: ['', '', '', '', ''],
      correctIndex: 0,
      explanation: '',
      svgKey: null,
      imageData: null,
      imageMeta: ''
    };
  }

  function notifyUpdate() {
    if (onContentUpdated) onContentUpdated();
  }

  // Монтирај оквир Админ панела ЈЕДНОМ — без анимације која се понавља
  modalRoot.classList.remove('hidden', 'modal-fade-in');
  modalRoot.onclick = (e) => {
    if (e.target === modalRoot) handleClose();
  };

  const activeUser = appState.getCurrentUser();
  const userBadgeHtml = activeUser
    ? `<span class="admin-user-pill" title="Све измене важе само за овог корисника">👤 ${escapeHtml(activeUser.displayName)}</span>`
    : '';

  modalRoot.innerHTML = `
    <div class="modal-card modal-card-wide" role="dialog" aria-label="Админ панел">
      <div class="modal-header">
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          <h2>⚙️ Админ панел — Уређивање садржаја</h2>
          ${userBadgeHtml}
        </div>
        <button type="button" class="modal-close-btn" id="admin-close-btn" aria-label="Затвори">✕</button>
      </div>

      <div class="admin-tabs" role="tablist">
        <button type="button" class="admin-tab-btn active" data-tab="words">🧩 Речи</button>
        <button type="button" class="admin-tab-btn" data-tab="sentences">📝 Реченице</button>
        <button type="button" class="admin-tab-btn" data-tab="mislisa">🧠 Мислиша (Шаблони)</button>
        <button type="button" class="admin-tab-btn" data-tab="settings">🛠️ Подешавања и ресет</button>
      </div>

      <div class="admin-body" id="admin-tab-content"></div>
    </div>
  `;

  const tabContentEl = modalRoot.querySelector('#admin-tab-content');

  modalRoot.querySelector('#admin-close-btn').addEventListener('click', () => {
    soundEngine.click();
    handleClose();
  });

  modalRoot.querySelectorAll('.admin-tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.tab === activeTab) return;
      soundEngine.click();
      activeTab = btn.dataset.tab;
      modalRoot.querySelectorAll('.admin-tab-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.tab === activeTab);
      });
      renderActiveTab();
      tabContentEl.scrollTop = 0;
    });
  });

  function renderActiveTab() {
    if (activeTab === 'words') {
      tabContentEl.innerHTML = buildWordsTabHtml();
      bindWordsTab();
    } else if (activeTab === 'sentences') {
      tabContentEl.innerHTML = buildSentencesTabHtml();
      bindSentencesTab();
    } else if (activeTab === 'mislisa') {
      tabContentEl.innerHTML = buildMislisaTabHtml();
      bindMislisaTab();
    } else if (activeTab === 'settings') {
      tabContentEl.innerHTML = buildSettingsTabHtml();
      bindSettingsTab();
    }
  }

  // =======================================================
  // ТАБ 1: РЕЧИ (са live ћирилицом, бројачем слова и Save дугметом)
  // =======================================================
  function buildWordMediaHtml() {
    if (wordForm.mediaMode === 'icon') {
      return `
        <div class="icon-picker-grid">
          ${ICON_GALLERY.map((ic) => `
            <button type="button" class="icon-pick-item ${wordForm.icon === ic && !wordForm.imageData ? 'selected' : ''}" data-wicon="${ic}">
              ${ic}
            </button>
          `).join('')}
        </div>
      `;
    }
    return `
      <label class="upload-dropzone" for="wf-file-input">
        <span style="font-size:28px">📤</span>
        <strong>Кликните за избор слике са рачунара или телефона</strong>
        <span class="form-hint">Аутоматско смањивање на макс. 400×400px (Canvas компресија)</span>
        <input id="wf-file-input" type="file" accept="image/*" class="hidden" />
      </label>
      ${wordForm.imageData ? `
        <div class="upload-preview-wrap">
          <img src="${wordForm.imageData}" class="upload-preview-thumb" alt="Преглед" />
          <div style="flex:1">
            <div style="font-weight:800;font-size:14px;">Слика спремна</div>
            <div class="form-hint">${escapeHtml(wordForm.imageMeta || 'Компресовано')}</div>
          </div>
          <button type="button" class="btn-mini btn-mini-danger" id="wf-clear-img">Уклони</button>
        </div>
      ` : ''}
    `;
  }

  function buildWordsListHtml() {
    const list =
      wordFilterLevel === 'all'
        ? appState.data.words
        : appState.data.words.filter((w) => w.level === Number(wordFilterLevel));

    if (list.length === 0) {
      return `<p class="form-hint">Нема речи за изабрани филтер.</p>`;
    }
    return list.map((w) => `
      <div class="admin-list-item">
        <div class="admin-item-left">
          <div class="admin-item-thumb">${renderMediaHtml(w)}</div>
          <div class="admin-item-text">
            <div class="admin-item-title">${escapeHtml(w.word)}</div>
            <div class="admin-item-sub">Ниво ${w.level} • ${[...w.word].length} слова${w.imageData ? ' • Прилагођена слика' : ''}</div>
          </div>
        </div>
        <div class="admin-item-actions">
          <button type="button" class="btn-mini" data-edit-word="${w.id}">Измени</button>
          <button type="button" class="btn-mini btn-mini-danger" data-del-word="${w.id}">Обриши</button>
        </div>
      </div>
    `).join('');
  }

  function buildWordsTabHtml() {
    const reqLen = EXPECTED_WORD_LENGTH[wordForm.level];
    const totalShown =
      wordFilterLevel === 'all'
        ? appState.data.words.length
        : appState.data.words.filter((w) => w.level === Number(wordFilterLevel)).length;

    return `
      <div class="admin-split">
        <div class="admin-panel-box">
          <h3 id="wf-heading">${wordForm.id ? '✏️ Измени реч' : '➕ Додај нову реч'}</h3>
          <form id="admin-word-form" novalidate>
            <div class="form-group">
              <label for="wf-level">Ниво (број слова)</label>
              <select id="wf-level" class="form-select">
                <option value="1" ${wordForm.level === 1 ? 'selected' : ''}>Ниво 1 — 3 слова</option>
                <option value="2" ${wordForm.level === 2 ? 'selected' : ''}>Ниво 2 — 4 слова</option>
                <option value="3" ${wordForm.level === 3 ? 'selected' : ''}>Ниво 3 — 5 слова</option>
                <option value="4" ${wordForm.level === 4 ? 'selected' : ''}>Ниво 4 — 6 слова</option>
              </select>
            </div>

            <div class="form-group">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                <label for="wf-word" id="wf-word-label">Реч (тачно ${reqLen} слова)</label>
                <span class="live-cyr-badge" id="wf-live-badge">0 / ${reqLen} слова</span>
              </div>
              <input
                id="wf-word"
                type="text"
                class="form-input"
                placeholder="нпр. ${reqLen === 3 ? 'ПАС' : reqLen === 4 ? 'КУЋА' : reqLen === 5 ? 'ЛОПТА' : 'ЈАБУКА'}"
                value="${escapeHtml(wordForm.word)}"
                maxlength="12"
                autocomplete="off"
                required
              />
              <span class="form-hint">Можете куцати ћирилицом или латиницом — аутоматски се чува у штампаној ћирилици.</span>
            </div>

            <div class="form-group">
              <label>Слика или иконица појма</label>
              <div class="media-mode-tabs">
                <button type="button" class="media-mode-btn ${wordForm.mediaMode === 'icon' ? 'active' : ''}" data-wmode="icon">😀 Иконица</button>
                <button type="button" class="media-mode-btn ${wordForm.mediaMode === 'upload' ? 'active' : ''}" data-wmode="upload">🖼️ Отпреми слику</button>
              </div>
              <div id="wf-media-body">${buildWordMediaHtml()}</div>
            </div>

            <div style="display:flex;gap:10px;flex-wrap:wrap;">
              <button type="submit" class="btn-3d btn-3d-mint" id="wf-submit-btn">
                ${wordForm.id ? '💾 Сачувај измене' : '💾 Сачувај реч'}
              </button>
              ${wordForm.id ? `<button type="button" class="btn-3d btn-3d-neutral" id="wf-cancel-edit">Откажи</button>` : ''}
            </div>
          </form>
        </div>

        <div class="admin-panel-box">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:12px;flex-wrap:wrap;">
            <h3 style="margin:0;" id="wf-list-title">Листа речи (${totalShown})</h3>
            <select id="wf-filter-level" class="form-select" style="width:auto;padding:7px 12px;">
              <option value="all" ${wordFilterLevel === 'all' ? 'selected' : ''}>Сви нивои (${appState.data.words.length})</option>
              <option value="1" ${String(wordFilterLevel) === '1' ? 'selected' : ''}>Ниво 1 (3 слова)</option>
              <option value="2" ${String(wordFilterLevel) === '2' ? 'selected' : ''}>Ниво 2 (4 слова)</option>
              <option value="3" ${String(wordFilterLevel) === '3' ? 'selected' : ''}>Ниво 3 (5 слова)</option>
              <option value="4" ${String(wordFilterLevel) === '4' ? 'selected' : ''}>Ниво 4 (6 слова)</option>
            </select>
          </div>
          <div class="admin-list" id="wf-list-wrap">${buildWordsListHtml()}</div>
        </div>
      </div>
    `;
  }

  function bindWordsTab() {
    const levelSelect = tabContentEl.querySelector('#wf-level');
    const wordInput = tabContentEl.querySelector('#wf-word');
    const wordLabel = tabContentEl.querySelector('#wf-word-label');
    const liveBadge = tabContentEl.querySelector('#wf-live-badge');
    const mediaBody = tabContentEl.querySelector('#wf-media-body');
    const listWrap = tabContentEl.querySelector('#wf-list-wrap');
    const listTitle = tabContentEl.querySelector('#wf-list-title');
    const filterSelect = tabContentEl.querySelector('#wf-filter-level');

    function updateWordLivePreview() {
      const converted = latinToSerbianCyrillic(wordInput.value.trim()).toUpperCase();
      const len = [...converted].length;
      const req = EXPECTED_WORD_LENGTH[wordForm.level];
      const validChars = len > 0 && isSerbianCyrillicWord(converted);
      const exact = validChars && len === req;
      liveBadge.className = `live-cyr-badge ${exact ? 'ok' : len > 0 ? 'warn' : ''}`;
      liveBadge.textContent = len > 0
        ? `${converted} • ${len} / ${req} слова${exact ? ' ✓' : ''}`
        : `0 / ${req} слова`;
    }

    function bindWordMediaEvents() {
      mediaBody.querySelectorAll('[data-wicon]').forEach((btn) => {
        btn.addEventListener('click', () => {
          wordForm.icon = btn.dataset.wicon;
          wordForm.imageData = null;
          wordForm.svgKey = null;
          mediaBody.querySelectorAll('[data-wicon]').forEach((b) => {
            b.classList.toggle('selected', b.dataset.wicon === wordForm.icon);
          });
        });
      });

      const fileInput = mediaBody.querySelector('#wf-file-input');
      if (fileInput) {
        fileInput.addEventListener('change', async (e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          try {
            const res = await compressImageFile(file, { maxWidth: 400, maxHeight: 400, quality: 0.78 });
            wordForm.imageData = res.dataUrl;
            wordForm.svgKey = null;
            wordForm.imageMeta = `${res.width}×${res.height}px • ${res.sizeKb} KB`;
            mediaBody.innerHTML = buildWordMediaHtml();
            bindWordMediaEvents();
            showToast(`Слика компресована (${res.width}×${res.height}px, ${res.sizeKb} KB).`, { type: 'success' });
          } catch (err) {
            showToast(err.message, { type: 'error' });
          }
        });
      }

      const clearBtn = mediaBody.querySelector('#wf-clear-img');
      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          wordForm.imageData = null;
          wordForm.imageMeta = '';
          mediaBody.innerHTML = buildWordMediaHtml();
          bindWordMediaEvents();
        });
      }
    }

    function refreshWordListDom() {
      const count =
        wordFilterLevel === 'all'
          ? appState.data.words.length
          : appState.data.words.filter((w) => w.level === Number(wordFilterLevel)).length;
      listTitle.textContent = `Листа речи (${count})`;
      const allOpt = filterSelect.querySelector('option[value="all"]');
      if (allOpt) allOpt.textContent = `Сви нивои (${appState.data.words.length})`;
      listWrap.innerHTML = buildWordsListHtml();
      bindWordListActions();
    }

    function bindWordListActions() {
      listWrap.querySelectorAll('[data-edit-word]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = appState.data.words.find((w) => w.id === btn.dataset.editWord);
          if (!item) return;
          wordForm = {
            id: item.id,
            level: item.level,
            word: item.word,
            mediaMode: item.imageData ? 'upload' : 'icon',
            icon: item.icon || '🌟',
            svgKey: item.svgKey || null,
            imageData: item.imageData || null,
            imageMeta: item.imageData ? 'Сачувана слика' : ''
          };
          renderActiveTab();
          tabContentEl.scrollTop = 0;
        });
      });

      listWrap.querySelectorAll('[data-del-word]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const item = appState.data.words.find((w) => w.id === btn.dataset.delWord);
          if (!item) return;
          const ok = await showConfirmModal({
            title: 'Обриши реч?',
            message: `Да ли сте сигурни да желите да обришете реч „${item.word}”?`,
            confirmLabel: 'Обриши',
            danger: true
          });
          if (!ok) return;
          appState.deleteWord(item.id);
          if (wordForm.id === item.id) wordForm = createEmptyWordForm(wordForm.level);
          showToast(`Реч „${item.word}” је обрисана.`, { type: 'info' });
          notifyUpdate();
          refreshWordListDom();
        });
      });
    }

    wordInput.addEventListener('input', () => {
      wordForm.word = wordInput.value;
      updateWordLivePreview();
    });

    levelSelect.addEventListener('change', () => {
      wordForm.level = Number(levelSelect.value);
      const req = EXPECTED_WORD_LENGTH[wordForm.level];
      wordLabel.textContent = `Реч (тачно ${req} слова)`;
      wordInput.placeholder = `нпр. ${req === 3 ? 'ПАС' : req === 4 ? 'КУЋА' : req === 5 ? 'ЛОПТА' : 'ЈАБУКА'}`;
      updateWordLivePreview();
    });

    filterSelect.addEventListener('change', () => {
      wordFilterLevel = filterSelect.value;
      refreshWordListDom();
    });

    tabContentEl.querySelectorAll('[data-wmode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        wordForm.mediaMode = btn.dataset.wmode;
        tabContentEl.querySelectorAll('[data-wmode]').forEach((b) => {
          b.classList.toggle('active', b.dataset.wmode === wordForm.mediaMode);
        });
        mediaBody.innerHTML = buildWordMediaHtml();
        bindWordMediaEvents();
      });
    });

    const cancelBtn = tabContentEl.querySelector('#wf-cancel-edit');
    if (cancelBtn) {
      cancelBtn.addEventListener('click', () => {
        wordForm = createEmptyWordForm(wordForm.level);
        renderActiveTab();
      });
    }

    tabContentEl.querySelector('#admin-word-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const cleaned = latinToSerbianCyrillic(wordInput.value.trim()).toUpperCase();
      const expected = EXPECTED_WORD_LENGTH[wordForm.level];

      if (!cleaned || !isSerbianCyrillicWord(cleaned)) {
        showToast('Унесите реч без размака и бројева (само слова српске ћирилице или латинице).', { type: 'error' });
        return;
      }
      if ([...cleaned].length !== expected) {
        showToast(`За Ниво ${wordForm.level} реч мора имати тачно ${expected} слова (унето: ${[...cleaned].length}).`, { type: 'error' });
        return;
      }

      const wasEdit = Boolean(wordForm.id);
      const savedLevel = wordForm.level;
      const saveRes = appState.saveWord({
        id: wordForm.id,
        level: savedLevel,
        word: cleaned,
        icon: wordForm.icon,
        svgKey: wordForm.imageData ? null : wordForm.svgKey,
        imageData: wordForm.imageData
      });

      if (!saveRes.ok) {
        showToast(saveRes.error, { type: 'error' });
        return;
      }

      soundEngine.correct();
      showToast(wasEdit ? `Реч „${cleaned}” је сачувана!` : `Додата је нова реч „${cleaned}”!`, { type: 'success', icon: '💾' });
      wordForm = createEmptyWordForm(savedLevel);
      notifyUpdate();
      renderActiveTab();
    });

    updateWordLivePreview();
    bindWordMediaEvents();
    bindWordListActions();
  }

  // =======================================================
  // ТАБ 2: РЕЧЕНИЦЕ (са live ћирилицом, бројачем речи и Save дугметом)
  // =======================================================
  function buildSentMediaHtml() {
    if (sentForm.mediaMode === 'icon') {
      return `
        <div class="icon-picker-grid">
          ${ICON_GALLERY.map((ic) => `
            <button type="button" class="icon-pick-item ${sentForm.icon === ic && !sentForm.imageData ? 'selected' : ''}" data-sicon="${ic}">
              ${ic}
            </button>
          `).join('')}
        </div>
      `;
    }
    return `
      <label class="upload-dropzone" for="sf-file-input">
        <span style="font-size:28px">📤</span>
        <strong>Изаберите слику (макс. 400×400px)</strong>
        <input id="sf-file-input" type="file" accept="image/*" class="hidden" />
      </label>
      ${sentForm.imageData ? `
        <div class="upload-preview-wrap">
          <img src="${sentForm.imageData}" class="upload-preview-thumb" alt="Преглед" />
          <div style="flex:1">
            <div style="font-weight:800;font-size:14px;">Слика спремна</div>
            <div class="form-hint">${escapeHtml(sentForm.imageMeta || 'Компресовано')}</div>
          </div>
          <button type="button" class="btn-mini btn-mini-danger" id="sf-clear-img">Уклони</button>
        </div>
      ` : ''}
    `;
  }

  function buildSentencesListHtml() {
    const list =
      sentFilterLevel === 'all'
        ? appState.data.sentences
        : appState.data.sentences.filter((s) => s.level === Number(sentFilterLevel));

    if (list.length === 0) {
      return `<p class="form-hint">Нема реченица за изабрани филтер.</p>`;
    }
    return list.map((s) => `
      <div class="admin-list-item">
        <div class="admin-item-left">
          <div class="admin-item-thumb">${renderMediaHtml(s)}</div>
          <div class="admin-item-text">
            <div class="admin-item-title">${escapeHtml(s.sentence)}</div>
            <div class="admin-item-sub">Ниво ${s.level} • Сметње: ${escapeHtml((s.distractors || []).join(', ') || 'нема')}</div>
          </div>
        </div>
        <div class="admin-item-actions">
          <button type="button" class="btn-mini" data-edit-sent="${s.id}">Измени</button>
          <button type="button" class="btn-mini btn-mini-danger" data-del-sent="${s.id}">Обриши</button>
        </div>
      </div>
    `).join('');
  }

  function buildSentencesTabHtml() {
    const count =
      sentFilterLevel === 'all'
        ? appState.data.sentences.length
        : appState.data.sentences.filter((s) => s.level === Number(sentFilterLevel)).length;

    return `
      <div class="admin-split">
        <div class="admin-panel-box">
          <h3>${sentForm.id ? '✏️ Измени реченицу' : '➕ Додај нову реченицу'}</h3>
          <form id="admin-sent-form" novalidate>
            <div class="form-group">
              <label for="sf-level">Ниво реченице</label>
              <select id="sf-level" class="form-select">
                <option value="1" ${sentForm.level === 1 ? 'selected' : ''}>Ниво 1 — 3 речи</option>
                <option value="2" ${sentForm.level === 2 ? 'selected' : ''}>Ниво 2 — 4 речи</option>
                <option value="3" ${sentForm.level === 3 ? 'selected' : ''}>Ниво 3 — 5+ речи</option>
              </select>
            </div>

            <div class="form-group">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                <label for="sf-sentence">Тачна реченица</label>
                <span class="live-cyr-badge" id="sf-live-badge">0 речи</span>
              </div>
              <input
                id="sf-sentence"
                type="text"
                class="form-input"
                placeholder="нпр. МАЧКА ПИЈЕ ВОДУ."
                value="${escapeHtml(sentForm.sentence)}"
                autocomplete="off"
                required
              />
              <span class="form-hint">Латиница се аутоматски претвара у штампану ћирилицу.</span>
            </div>

            <div class="form-group">
              <label for="sf-distractors">Додатне „лажне” речи (сметње, одвојене зарезом)</label>
              <input
                id="sf-distractors"
                type="text"
                class="form-input"
                placeholder="нпр. АУТО, КЊИГА, СУНЦЕ"
                value="${escapeHtml(sentForm.distractorsText)}"
                autocomplete="off"
              />
            </div>

            <div class="form-group">
              <label>Помоћна слика или иконица</label>
              <div class="media-mode-tabs">
                <button type="button" class="media-mode-btn ${sentForm.mediaMode === 'icon' ? 'active' : ''}" data-smode="icon">😀 Иконица</button>
                <button type="button" class="media-mode-btn ${sentForm.mediaMode === 'upload' ? 'active' : ''}" data-smode="upload">🖼️ Отпреми слику</button>
              </div>
              <div id="sf-media-body">${buildSentMediaHtml()}</div>
            </div>

            <div style="display:flex;gap:10px;flex-wrap:wrap;">
              <button type="submit" class="btn-3d btn-3d-mint">
                ${sentForm.id ? '💾 Сачувај измене' : '💾 Сачувај реченицу'}
              </button>
              ${sentForm.id ? `<button type="button" class="btn-3d btn-3d-neutral" id="sf-cancel-edit">Откажи</button>` : ''}
            </div>
          </form>
        </div>

        <div class="admin-panel-box">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:12px;flex-wrap:wrap;">
            <h3 style="margin:0;" id="sf-list-title">Листа реченица (${count})</h3>
            <select id="sf-filter-level" class="form-select" style="width:auto;padding:7px 12px;">
              <option value="all" ${sentFilterLevel === 'all' ? 'selected' : ''}>Сви нивои (${appState.data.sentences.length})</option>
              <option value="1" ${String(sentFilterLevel) === '1' ? 'selected' : ''}>Ниво 1 (3 речи)</option>
              <option value="2" ${String(sentFilterLevel) === '2' ? 'selected' : ''}>Ниво 2 (4 речи)</option>
              <option value="3" ${String(sentFilterLevel) === '3' ? 'selected' : ''}>Ниво 3 (5+ речи)</option>
            </select>
          </div>
          <div class="admin-list" id="sf-list-wrap">${buildSentencesListHtml()}</div>
        </div>
      </div>
    `;
  }

  function bindSentencesTab() {
    const levelEl = tabContentEl.querySelector('#sf-level');
    const sentEl = tabContentEl.querySelector('#sf-sentence');
    const distEl = tabContentEl.querySelector('#sf-distractors');
    const liveBadge = tabContentEl.querySelector('#sf-live-badge');
    const mediaBody = tabContentEl.querySelector('#sf-media-body');
    const listWrap = tabContentEl.querySelector('#sf-list-wrap');
    const listTitle = tabContentEl.querySelector('#sf-list-title');
    const filterEl = tabContentEl.querySelector('#sf-filter-level');

    function updateSentLivePreview() {
      const cyr = latinToSerbianCyrillic(sentEl.value.trim()).toUpperCase();
      const wc = cyr ? cyr.split(/\s+/).filter(Boolean).length : 0;
      const lvl = sentForm.level;
      const ok = (lvl === 1 && wc === 3) || (lvl === 2 && wc === 4) || (lvl === 3 && wc >= 5);
      liveBadge.className = `live-cyr-badge ${ok ? 'ok' : wc > 0 ? 'warn' : ''}`;
      liveBadge.textContent = `${wc} речи${ok ? ' ✓' : ''}`;
    }

    function bindSentMediaEvents() {
      mediaBody.querySelectorAll('[data-sicon]').forEach((btn) => {
        btn.addEventListener('click', () => {
          sentForm.icon = btn.dataset.sicon;
          sentForm.imageData = null;
          sentForm.svgKey = null;
          mediaBody.querySelectorAll('[data-sicon]').forEach((b) => {
            b.classList.toggle('selected', b.dataset.sicon === sentForm.icon);
          });
        });
      });

      const fileInput = mediaBody.querySelector('#sf-file-input');
      if (fileInput) {
        fileInput.addEventListener('change', async (e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          try {
            const res = await compressImageFile(file, { maxWidth: 400, maxHeight: 400, quality: 0.78 });
            sentForm.imageData = res.dataUrl;
            sentForm.svgKey = null;
            sentForm.imageMeta = `${res.width}×${res.height}px • ${res.sizeKb} KB`;
            mediaBody.innerHTML = buildSentMediaHtml();
            bindSentMediaEvents();
            showToast(`Слика компресована (${res.sizeKb} KB).`, { type: 'success' });
          } catch (err) {
            showToast(err.message, { type: 'error' });
          }
        });
      }

      const clearBtn = mediaBody.querySelector('#sf-clear-img');
      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          sentForm.imageData = null;
          sentForm.imageMeta = '';
          mediaBody.innerHTML = buildSentMediaHtml();
          bindSentMediaEvents();
        });
      }
    }

    function refreshSentListDom() {
      const count =
        sentFilterLevel === 'all'
          ? appState.data.sentences.length
          : appState.data.sentences.filter((s) => s.level === Number(sentFilterLevel)).length;
      listTitle.textContent = `Листа реченица (${count})`;
      const allOpt = filterEl.querySelector('option[value="all"]');
      if (allOpt) allOpt.textContent = `Сви нивои (${appState.data.sentences.length})`;
      listWrap.innerHTML = buildSentencesListHtml();
      bindSentListActions();
    }

    function bindSentListActions() {
      listWrap.querySelectorAll('[data-edit-sent]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = appState.data.sentences.find((s) => s.id === btn.dataset.editSent);
          if (!item) return;
          sentForm = {
            id: item.id,
            level: item.level,
            sentence: item.sentence,
            distractorsText: (item.distractors || []).join(', '),
            mediaMode: item.imageData ? 'upload' : 'icon',
            icon: item.icon || '📖',
            svgKey: item.svgKey || null,
            imageData: item.imageData || null,
            imageMeta: item.imageData ? 'Сачувана слика' : ''
          };
          renderActiveTab();
          tabContentEl.scrollTop = 0;
        });
      });

      listWrap.querySelectorAll('[data-del-sent]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const item = appState.data.sentences.find((s) => s.id === btn.dataset.delSent);
          if (!item) return;
          const ok = await showConfirmModal({
            title: 'Обриши реченицу?',
            message: `Обрисати реченицу „${item.sentence}”?`,
            confirmLabel: 'Обриши',
            danger: true
          });
          if (!ok) return;
          appState.deleteSentence(item.id);
          if (sentForm.id === item.id) sentForm = createEmptySentenceForm(sentForm.level);
          showToast('Реченица је обрисана.', { type: 'info' });
          notifyUpdate();
          refreshSentListDom();
        });
      });
    }

    levelEl.addEventListener('change', () => {
      sentForm.level = Number(levelEl.value);
      updateSentLivePreview();
    });
    sentEl.addEventListener('input', () => {
      sentForm.sentence = sentEl.value;
      updateSentLivePreview();
    });
    distEl.addEventListener('input', () => {
      sentForm.distractorsText = distEl.value;
    });
    filterEl.addEventListener('change', () => {
      sentFilterLevel = filterEl.value;
      refreshSentListDom();
    });

    tabContentEl.querySelectorAll('[data-smode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sentForm.mediaMode = btn.dataset.smode;
        tabContentEl.querySelectorAll('[data-smode]').forEach((b) => {
          b.classList.toggle('active', b.dataset.smode === sentForm.mediaMode);
        });
        mediaBody.innerHTML = buildSentMediaHtml();
        bindSentMediaEvents();
      });
    });

    const cancelBtn = tabContentEl.querySelector('#sf-cancel-edit');
    if (cancelBtn) {
      cancelBtn.addEventListener('click', () => {
        sentForm = createEmptySentenceForm(sentForm.level);
        renderActiveTab();
      });
    }

    tabContentEl.querySelector('#admin-sent-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const cleaned = latinToSerbianCyrillic(sentEl.value.trim()).toUpperCase();
      const wordsCount = cleaned.split(/\s+/).filter(Boolean).length;
      if (wordsCount < 2) {
        showToast('Реченица мора имати бар 2 речи.', { type: 'error' });
        return;
      }

      const distractors = distEl.value
        .split(',')
        .map((x) => latinToSerbianCyrillic(x.trim()).toUpperCase())
        .filter(Boolean);

      const wasEdit = Boolean(sentForm.id);
      const savedLevel = sentForm.level;
      const res = appState.saveSentence({
        id: sentForm.id,
        level: savedLevel,
        sentence: cleaned,
        distractors,
        icon: sentForm.icon,
        svgKey: sentForm.imageData ? null : sentForm.svgKey,
        imageData: sentForm.imageData
      });
      if (!res.ok) {
        showToast(res.error, { type: 'error' });
        return;
      }

      soundEngine.correct();
      showToast(wasEdit ? 'Реченица је сачувана!' : 'Додата је нова реченица!', { type: 'success', icon: '💾' });
      sentForm = createEmptySentenceForm(savedLevel);
      notifyUpdate();
      renderActiveTab();
    });

    updateSentLivePreview();
    bindSentMediaEvents();
    bindSentListActions();
  }

  // =======================================================
  // ТАБ 3: МИСЛИША (ШАБЛОНИ + JSON ЕКСПОРТ / ИМПОРТ)
  // =======================================================
  function buildMislisaImageHtml() {
    return `
      <label class="upload-dropzone" for="mf-file-input">
        <span>🖼️ Кликните да отпремите слику или скицу задатка (макс. 400×400px)</span>
        <input id="mf-file-input" type="file" accept="image/*" class="hidden" />
      </label>
      ${misForm.imageData ? `
        <div class="upload-preview-wrap">
          <img src="${misForm.imageData}" class="upload-preview-thumb" alt="Скица" />
          <div style="flex:1">
            <div style="font-weight:800;font-size:14px;">Слика задатка</div>
            <div class="form-hint">${escapeHtml(misForm.imageMeta || 'Компресовано')}</div>
          </div>
          <button type="button" class="btn-mini btn-mini-danger" id="mf-clear-img">Уклони</button>
        </div>
      ` : ''}
    `;
  }

  function buildMislisaListHtml() {
    const list =
      misFilterGrade === 'all'
        ? appState.data.mislisa
        : appState.data.mislisa.filter((m) => m.grade === misFilterGrade);

    if (list.length === 0) {
      return `<p class="form-hint">Нема Мислиша задатака за овај филтер.</p>`;
    }
    return list.map((t) => {
      const gradeLabel = MISLISA_GRADES.find((g) => g.id === t.grade)?.label || t.grade;
      return `
        <div class="admin-list-item">
          <div class="admin-item-left">
            <div class="admin-item-thumb">${(t.imageData || t.imageUrl || t.svgKey) ? renderMediaHtml(t) : '🧠'}</div>
            <div class="admin-item-text">
              <div class="admin-item-title">${escapeHtml(t.question.slice(0, 74))}${t.question.length > 74 ? '…' : ''}</div>
              <div class="admin-item-sub">${escapeHtml(gradeLabel)} • Тачан: ${MISLISA_LETTERS[t.correctIndex]} (${escapeHtml(t.options?.[t.correctIndex] || '')})</div>
            </div>
          </div>
          <div class="admin-item-actions">
            <button type="button" class="btn-mini" data-edit-mis="${t.id}">Измени</button>
            <button type="button" class="btn-mini btn-mini-danger" data-del-mis="${t.id}">Обриши</button>
          </div>
        </div>
      `;
    }).join('');
  }

  function buildMislisaTabHtml() {
    const count =
      misFilterGrade === 'all'
        ? appState.data.mislisa.length
        : appState.data.mislisa.filter((m) => m.grade === misFilterGrade).length;

    return `
      <div class="template-bar">
        <div class="template-bar-text">
          📦 Шаблони и резервна копија (цела база речи, реченица и Мислиша задатака)
        </div>
        <div class="template-bar-actions">
          <button type="button" class="btn-3d btn-3d-sun" id="btn-export-template" style="padding:9px 15px;font-size:14px;">
            💾 Сачувај као шаблон (JSON)
          </button>
          <label class="btn-3d btn-3d-mint" style="padding:9px 15px;font-size:14px;cursor:pointer;">
            📂 Учитај шаблон (JSON)
            <input type="file" accept=".json,application/json" id="input-import-template" class="hidden" />
          </label>
        </div>
      </div>

      <div class="admin-split">
        <div class="admin-panel-box">
          <h3>${misForm.id ? '✏️ Измени Мислиша задатак' : '➕ Нови Мислиша задатак'}</h3>
          <form id="admin-mis-form" novalidate>
            <div class="form-group">
              <label for="mf-grade">Разред / Ниво</label>
              <select id="mf-grade" class="form-select">
                ${MISLISA_GRADES.map((g) => `
                  <option value="${g.id}" ${misForm.grade === g.id ? 'selected' : ''}>${escapeHtml(g.label)}</option>
                `).join('')}
              </select>
            </div>

            <div class="form-group">
              <label for="mf-question">Текст задатка (латиница се претвара у ћирилицу)</label>
              <textarea id="mf-question" class="form-textarea" placeholder="Унесите текст такмичарског задатка..." required>${escapeHtml(misForm.question)}</textarea>
            </div>

            <div class="form-group">
              <label>Слика или скица задатка (опционо)</label>
              <div id="mf-img-body">${buildMislisaImageHtml()}</div>
            </div>

            <div class="form-group">
              <label>5 понуђених одговора (обележите тачан одговор)</label>
              ${MISLISA_LETTERS.map((letter, idx) => `
                <div class="mislisa-opt-row">
                  <label class="mislisa-opt-radio ${Number(misForm.correctIndex) === idx ? 'checked' : ''}" data-mcorrect-wrap="${idx}">
                    <input type="radio" name="mf-correct" value="${idx}" ${Number(misForm.correctIndex) === idx ? 'checked' : ''} />
                    <span>${letter}</span>
                  </label>
                  <input
                    type="text"
                    class="form-input"
                    data-mopt="${idx}"
                    placeholder="Одговор ${letter}"
                    value="${escapeHtml(misForm.options[idx] || '')}"
                    required
                  />
                </div>
              `).join('')}
            </div>

            <div class="form-group">
              <label for="mf-explanation">Објашњење решења (приказује се након одговора)</label>
              <textarea id="mf-explanation" class="form-textarea" placeholder="Кратак опис како се долази до решења...">${escapeHtml(misForm.explanation)}</textarea>
            </div>

            <div style="display:flex;gap:10px;flex-wrap:wrap;">
              <button type="submit" class="btn-3d btn-3d-mint">
                ${misForm.id ? '💾 Сачувај измене' : '💾 Сачувај задатак'}
              </button>
              ${misForm.id ? `<button type="button" class="btn-3d btn-3d-neutral" id="mf-cancel-edit">Откажи</button>` : ''}
            </div>
          </form>
        </div>

        <div class="admin-panel-box">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:12px;flex-wrap:wrap;">
            <h3 style="margin:0;" id="mf-list-title">Задаци (${count})</h3>
            <select id="mf-filter-grade" class="form-select" style="width:auto;padding:7px 12px;">
              <option value="all" ${misFilterGrade === 'all' ? 'selected' : ''}>Сви разреди (${appState.data.mislisa.length})</option>
              ${MISLISA_GRADES.map((g) => `
                <option value="${g.id}" ${misFilterGrade === g.id ? 'selected' : ''}>${escapeHtml(g.label)}</option>
              `).join('')}
            </select>
          </div>
          <div class="admin-list" id="mf-list-wrap">${buildMislisaListHtml()}</div>
        </div>
      </div>
    `;
  }

  function bindMislisaTab() {
    const imgBody = tabContentEl.querySelector('#mf-img-body');
    const listWrap = tabContentEl.querySelector('#mf-list-wrap');
    const listTitle = tabContentEl.querySelector('#mf-list-title');
    const filterEl = tabContentEl.querySelector('#mf-filter-grade');

    tabContentEl.querySelector('#btn-export-template').addEventListener('click', () => {
      soundEngine.click();
      downloadJsonFile(appState.data, 'pametnica-3d-sablon.json');
      showToast('Шаблон је сачуван као JSON фајл!', { type: 'success', icon: '💾' });
    });

    const importInput = tabContentEl.querySelector('#input-import-template');
    importInput.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const parsed = await readJsonTemplateFile(file);
        const replaceAll = await showConfirmModal({
          title: 'Начин учитавања шаблона',
          message: 'Изаберите „Замени све” да бисте учитали тачно садржај из фајла, или „Додај на постојеће” да спојите.',
          confirmLabel: 'Замени све',
          cancelLabel: 'Додај на постојеће'
        });
        const res = appState.importTemplate(parsed, replaceAll ? 'replace' : 'merge');
        if (!res.ok) {
          showToast(res.error, { type: 'error' });
          return;
        }
        soundEngine.bonus();
        showToast('Шаблон је успешно учитан!', { type: 'success', icon: '📂' });
        notifyUpdate();
        refreshMisListDom();
      } catch (err) {
        showToast(err.message, { type: 'error' });
      } finally {
        importInput.value = '';
      }
    });

    function bindMisImageEvents() {
      const fileInput = imgBody.querySelector('#mf-file-input');
      if (fileInput) {
        fileInput.addEventListener('change', async (e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          try {
            const res = await compressImageFile(file, { maxWidth: 400, maxHeight: 400, quality: 0.78 });
            misForm.imageData = res.dataUrl;
            misForm.svgKey = null;
            misForm.imageMeta = `${res.width}×${res.height}px • ${res.sizeKb} KB`;
            imgBody.innerHTML = buildMislisaImageHtml();
            bindMisImageEvents();
            showToast(`Скица компресована (${res.sizeKb} KB).`, { type: 'success' });
          } catch (err) {
            showToast(err.message, { type: 'error' });
          }
        });
      }
      const clearBtn = imgBody.querySelector('#mf-clear-img');
      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          misForm.imageData = null;
          misForm.imageMeta = '';
          imgBody.innerHTML = buildMislisaImageHtml();
          bindMisImageEvents();
        });
      }
    }

    function refreshMisListDom() {
      const count =
        misFilterGrade === 'all'
          ? appState.data.mislisa.length
          : appState.data.mislisa.filter((m) => m.grade === misFilterGrade).length;
      listTitle.textContent = `Задаци (${count})`;
      const allOpt = filterEl.querySelector('option[value="all"]');
      if (allOpt) allOpt.textContent = `Сви разреди (${appState.data.mislisa.length})`;
      listWrap.innerHTML = buildMislisaListHtml();
      bindMisListActions();
    }

    function bindMisListActions() {
      listWrap.querySelectorAll('[data-edit-mis]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const t = appState.data.mislisa.find((m) => m.id === btn.dataset.editMis);
          if (!t) return;
          misForm = {
            id: t.id,
            grade: t.grade,
            question: t.question,
            options: [...(t.options || ['', '', '', '', ''])],
            correctIndex: Number(t.correctIndex) || 0,
            explanation: t.explanation || '',
            svgKey: t.svgKey || null,
            imageData: t.imageData || null,
            imageMeta: t.imageData ? 'Сачувана слика' : ''
          };
          renderActiveTab();
          tabContentEl.scrollTop = 0;
        });
      });

      listWrap.querySelectorAll('[data-del-mis]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const t = appState.data.mislisa.find((m) => m.id === btn.dataset.delMis);
          if (!t) return;
          const ok = await showConfirmModal({
            title: 'Обриши задатак?',
            message: 'Да ли сте сигурни да желите да обришете овај Мислиша задатак?',
            confirmLabel: 'Обриши',
            danger: true
          });
          if (!ok) return;
          appState.deleteMislisaTask(t.id);
          if (misForm.id === t.id) misForm = createEmptyMislisaForm(misFilterGrade);
          showToast('Задатак је обрисан.', { type: 'info' });
          notifyUpdate();
          refreshMisListDom();
        });
      });
    }

    tabContentEl.querySelectorAll('input[name="mf-correct"]').forEach((radio) => {
      radio.addEventListener('change', () => {
        misForm.correctIndex = Number(radio.value);
        tabContentEl.querySelectorAll('[data-mcorrect-wrap]').forEach((lbl) => {
          lbl.classList.toggle('checked', Number(lbl.dataset.mcorrectWrap) === misForm.correctIndex);
        });
      });
    });

    filterEl.addEventListener('change', () => {
      misFilterGrade = filterEl.value;
      refreshMisListDom();
    });

    const cancelBtn = tabContentEl.querySelector('#mf-cancel-edit');
    if (cancelBtn) {
      cancelBtn.addEventListener('click', () => {
        misForm = createEmptyMislisaForm(misFilterGrade);
        renderActiveTab();
      });
    }

    tabContentEl.querySelector('#admin-mis-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const grade = tabContentEl.querySelector('#mf-grade').value;
      const question = latinToSerbianCyrillic(tabContentEl.querySelector('#mf-question').value.trim());
      const explanation = latinToSerbianCyrillic(tabContentEl.querySelector('#mf-explanation').value.trim());
      const opts = [];
      tabContentEl.querySelectorAll('[data-mopt]').forEach((inp) => {
        opts[Number(inp.dataset.mopt)] = latinToSerbianCyrillic(inp.value.trim());
      });

      if (!question || opts.length < 5 || opts.some((o) => !o)) {
        showToast('Унесите текст задатка и свих 5 понуђених одговора (А–Д).', { type: 'error' });
        return;
      }

      const wasEdit = Boolean(misForm.id);
      const res = appState.saveMislisaTask({
        id: misForm.id,
        grade,
        question,
        options: opts,
        correctIndex: misForm.correctIndex,
        explanation,
        svgKey: misForm.imageData ? null : misForm.svgKey,
        imageData: misForm.imageData
      });
      if (!res.ok) {
        showToast(res.error, { type: 'error' });
        return;
      }

      soundEngine.correct();
      showToast(wasEdit ? 'Мислиша задатак је сачуван!' : 'Додат је нови Мислиша задатак!', { type: 'success', icon: '💾' });
      misForm = createEmptyMislisaForm(misFilterGrade);
      notifyUpdate();
      renderActiveTab();
    });

    bindMisImageEvents();
    bindMisListActions();
  }

  // =======================================================
  // ТАБ 4: ПОДЕШАВАЊА И РЕСЕТ (све се чува кликом на Save дугме!)
  // =======================================================
  function buildSettingsTabHtml() {
    const usage = getStorageUsage(appState.getCurrentUser()?.username || null);
    const recCount = Object.keys(settingsDraft.customLetterAudio || {}).length;
    return `
      <div class="admin-split">
        <div class="admin-panel-box">
          <h3>🔊 Гласовно читање (природни српски)</h3>
          <div class="form-group">
            <label for="set-speech-mode">Извор гласа</label>
            <select id="set-speech-mode" class="form-select">
              <option value="auto" ${settingsDraft.speechMode === 'auto' ? 'selected' : ''}>Аутоматски (српски системски или онлајн глас)</option>
              <option value="online" ${settingsDraft.speechMode === 'online' ? 'selected' : ''}>Онлајн српски глас (преко интернета)</option>
              <option value="system" ${settingsDraft.speechMode === 'system' ? 'selected' : ''}>Системски глас прегледача</option>
            </select>
            <span class="form-hint">Тренутно: <strong>${escapeHtml(speechEngine.getEngineStatus().label)}</strong></span>
          </div>

          <div class="form-group">
            <label for="set-speech-voice">Конкретан системски глас (опционо)</label>
            <select id="set-speech-voice" class="form-select">
              <option value="">Аутоматски избор (препоручено)</option>
              ${speechEngine.getAvailableVoices().map((v) => `
                <option value="${escapeHtml(v.voiceURI)}" ${settingsDraft.speechVoiceUri === v.voiceURI ? 'selected' : ''}>
                  ${escapeHtml(v.name)} (${escapeHtml(v.lang)})
                </option>
              `).join('')}
            </select>
          </div>

          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px;">
            <button type="button" class="btn-3d" id="btn-test-speech-word" style="padding:8px 14px;font-size:13px;">🔊 Тест реченице</button>
            <button type="button" class="btn-3d btn-3d-sun" id="btn-test-speech-letters" style="padding:8px 14px;font-size:13px;">🗣️ Тест: П, А, С</button>
          </div>

          <div style="padding:12px;border-radius:14px;background:#FFFFFF;border:2px solid #E6EEF8;margin-bottom:16px;">
            <div style="font-weight:800;font-size:14px;margin-bottom:6px;">🎙️ Сними свој глас за слова (опционо, 1.5с)</div>
            <p class="form-hint" style="margin:0 0 10px;">Након снимања или измене подешавања, кликните на „💾 Сачувај подешавања“ испод.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
              <select id="rec-letter-select" class="form-select" style="width:92px;padding:7px 10px;">
                ${SERBIAN_CYRILLIC_ALPHABET.map((ch) => {
                  const hasRec = Boolean(settingsDraft.customLetterAudio?.[ch]);
                  return `<option value="${ch}">${ch}${hasRec ? ' ✓' : ''}</option>`;
                }).join('')}
              </select>
              <button type="button" class="btn-mini" id="btn-rec-letter" style="background:#FFE6E2;color:#B52818;">🎙️ Сними</button>
              <button type="button" class="btn-mini" id="btn-play-rec-letter">▶ Пусти</button>
              <button type="button" class="btn-mini btn-mini-danger" id="btn-del-rec-letter">Обриши</button>
            </div>
            <div class="form-hint" style="margin-top:6px;" id="rec-count-hint">Снимљено слова: <strong>${recCount} / 30</strong></div>
          </div>

          <hr style="border:none;border-top:2px solid #E6EEF8;margin:16px 0;" />

          <h3>🔐 Промена Админ ПИН-а (опционо)</h3>
          <div class="form-group">
            <label for="pin-old">Тренутни ПИН (попуните само ако мењате ПИН)</label>
            <input id="pin-old" type="password" inputmode="numeric" maxlength="4" class="form-input" placeholder="••••" value="${escapeHtml(settingsDraft.oldPin)}" />
          </div>
          <div class="form-row-2">
            <div class="form-group">
              <label for="pin-new">Нови ПИН (4 цифре)</label>
              <input id="pin-new" type="password" inputmode="numeric" maxlength="4" class="form-input" placeholder="••••" value="${escapeHtml(settingsDraft.newPin)}" />
            </div>
            <div class="form-group">
              <label for="pin-confirm">Потврдите нови ПИН</label>
              <input id="pin-confirm" type="password" inputmode="numeric" maxlength="4" class="form-input" placeholder="••••" value="${escapeHtml(settingsDraft.confirmPin)}" />
            </div>
          </div>

          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-top:12px;padding-top:12px;border-top:2px solid #E6EEF8;">
            <span class="admin-save-status ${settingsDraft.dirty ? 'dirty' : ''}" id="settings-dirty-label">
              ${settingsDraft.dirty ? '● Имате несачуваних измена' : '✓ Сва подешавања су сачувана'}
            </span>
            <button type="button" class="btn-3d btn-3d-mint" id="btn-save-all-settings">💾 Сачувај подешавања</button>
          </div>
        </div>

        <div class="admin-panel-box">
          <h3>💾 Заузеће меморије и бекап</h3>
          <div class="form-hint" id="storage-usage-text">Искоришћено: <strong>${usage.kb} KB</strong> од ~${usage.maxKb} KB (${usage.percent}%)</div>
          <div class="storage-bar-track">
            <div class="storage-bar-fill" id="storage-usage-bar" style="width:${usage.percent}%"></div>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;margin:12px 0 18px;">
            <button type="button" class="btn-3d btn-3d-sun" id="btn-set-export">💾 Извези JSON бекап</button>
            <label class="btn-3d btn-3d-mint" style="cursor:pointer;">
              📂 Увези JSON бекап
              <input type="file" accept=".json,application/json" id="input-set-import" class="hidden" />
            </label>
          </div>

          <hr style="border:none;border-top:2px solid #E6EEF8;margin:16px 0;" />

          <h3>🔄 Ресетовање података</h3>
          <div style="display:flex;flex-direction:column;gap:14px;">
            <div style="padding:14px;border-radius:14px;background:#FFFFFF;border:2px solid #E6EEF8;">
              <div style="font-weight:800;margin-bottom:4px;">Ресетуј поене и напредак детета</div>
              <p class="form-hint" style="margin:0 0 12px;">Поени, звездице и откључани нивои се враћају на нулу. Сав ваш садржај остаје сачуван.</p>
              <button type="button" class="btn-3d btn-3d-sun" id="btn-reset-progress">↻ Ресетуј поене детета</button>
            </div>

            <div style="padding:14px;border-radius:14px;background:#FFF5F6;border:2px solid #FFD0D6;">
              <div style="font-weight:800;color:var(--danger-dark);margin-bottom:4px;">Врати на почетне (фабричке) податке</div>
              <p class="form-hint" style="margin:0 0 12px;">Брише све измене, додате слике и задатке, враћа ПИН на 1234 и почетни скуп игара.</p>
              <button type="button" class="btn-3d btn-3d-danger" id="btn-reset-factory">🗑️ Врати све на почетак</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function bindSettingsTab() {
    const modeEl = tabContentEl.querySelector('#set-speech-mode');
    const voiceEl = tabContentEl.querySelector('#set-speech-voice');
    const oldPinEl = tabContentEl.querySelector('#pin-old');
    const newPinEl = tabContentEl.querySelector('#pin-new');
    const confirmPinEl = tabContentEl.querySelector('#pin-confirm');
    const dirtyLabel = tabContentEl.querySelector('#settings-dirty-label');
    const recSelect = tabContentEl.querySelector('#rec-letter-select');
    const recBtn = tabContentEl.querySelector('#btn-rec-letter');
    const playRecBtn = tabContentEl.querySelector('#btn-play-rec-letter');
    const delRecBtn = tabContentEl.querySelector('#btn-del-rec-letter');
    const recCountHint = tabContentEl.querySelector('#rec-count-hint');

    function markDirty(isDirty = true) {
      settingsDraft.dirty = isDirty;
      if (dirtyLabel) {
        dirtyLabel.classList.toggle('dirty', isDirty);
        dirtyLabel.textContent = isDirty ? '● Имате несачуваних измена' : '✓ Сва подешавања су сачувана';
      }
    }

    function refreshRecorderSelectDom() {
      const currentVal = recSelect.value;
      recSelect.innerHTML = SERBIAN_CYRILLIC_ALPHABET.map((ch) => {
        const hasRec = Boolean(settingsDraft.customLetterAudio?.[ch]);
        return `<option value="${ch}" ${ch === currentVal ? 'selected' : ''}>${ch}${hasRec ? ' ✓' : ''}</option>`;
      }).join('');
      const cnt = Object.keys(settingsDraft.customLetterAudio || {}).length;
      recCountHint.innerHTML = `Снимљено слова: <strong>${cnt} / 30</strong>`;
    }

    modeEl.addEventListener('change', () => {
      settingsDraft.speechMode = modeEl.value;
      markDirty(true);
    });

    voiceEl.addEventListener('change', () => {
      settingsDraft.speechVoiceUri = voiceEl.value;
      markDirty(true);
    });

    [oldPinEl, newPinEl, confirmPinEl].forEach((inp) => {
      inp.addEventListener('input', () => {
        settingsDraft.oldPin = oldPinEl.value.trim();
        settingsDraft.newPin = newPinEl.value.trim();
        settingsDraft.confirmPin = confirmPinEl.value.trim();
        if (settingsDraft.oldPin || settingsDraft.newPin || settingsDraft.confirmPin) {
          markDirty(true);
        }
      });
    });

    // Тест гласа користи тренутни нацрт пре снимања
    tabContentEl.querySelector('#btn-test-speech-word').addEventListener('click', () => {
      const prevMode = appState.data.settings.speechMode;
      const prevUri = appState.data.settings.speechVoiceUri;
      appState.data.settings.speechMode = settingsDraft.speechMode;
      appState.data.settings.speechVoiceUri = settingsDraft.speechVoiceUri;
      speechEngine.speakText('Здраво! Свезналица играоница ради одлично!');
      appState.data.settings.speechMode = prevMode;
      appState.data.settings.speechVoiceUri = prevUri;
    });

    tabContentEl.querySelector('#btn-test-speech-letters').addEventListener('click', () => {
      const prevMode = appState.data.settings.speechMode;
      const prevUri = appState.data.settings.speechVoiceUri;
      const prevClips = appState.data.customLetterAudio;
      appState.data.settings.speechMode = settingsDraft.speechMode;
      appState.data.settings.speechVoiceUri = settingsDraft.speechVoiceUri;
      appState.data.customLetterAudio = settingsDraft.customLetterAudio;
      speechEngine.speakLetterByLetter('ПАС');
      appState.data.settings.speechMode = prevMode;
      appState.data.settings.speechVoiceUri = prevUri;
      appState.data.customLetterAudio = prevClips;
    });

    recBtn.addEventListener('click', async () => {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined') {
        showToast('Овај прегледач не подржава снимање микрофоном.', { type: 'error' });
        return;
      }
      const letter = recSelect.value;
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const chunks = [];
        const recorder = new MediaRecorder(stream);
        recBtn.disabled = true;
        recBtn.textContent = '⏺️ Снимам...';

        recorder.ondataavailable = (ev) => {
          if (ev.data && ev.data.size > 0) chunks.push(ev.data);
        };
        recorder.onstop = () => {
          stream.getTracks().forEach((t) => t.stop());
          const blob = new Blob(chunks, { type: recorder.mimeType || 'audio/webm' });
          const reader = new FileReader();
          reader.onload = () => {
            settingsDraft.customLetterAudio[letter] = reader.result;
            recBtn.disabled = false;
            recBtn.textContent = '🎙️ Сними';
            refreshRecorderSelectDom();
            markDirty(true);
            showToast(`Снимљено слово „${letter}” — кликните „💾 Сачувај подешавања“.`, { type: 'success', icon: '🎙️' });
          };
          reader.readAsDataURL(blob);
        };

        recorder.start();
        setTimeout(() => {
          if (recorder.state === 'recording') recorder.stop();
        }, 1400);
      } catch {
        showToast('Микрофон није доступан или дозвола није одобрена.', { type: 'error' });
        recBtn.disabled = false;
        recBtn.textContent = '🎙️ Сними';
      }
    });

    playRecBtn.addEventListener('click', () => {
      const letter = recSelect.value;
      const prevClips = appState.data.customLetterAudio;
      appState.data.customLetterAudio = settingsDraft.customLetterAudio;
      speechEngine.speakLetterByLetter(letter);
      appState.data.customLetterAudio = prevClips;
    });

    delRecBtn.addEventListener('click', () => {
      const letter = recSelect.value;
      if (!settingsDraft.customLetterAudio?.[letter]) {
        showToast(`Нема снимка за слово „${letter}”.`, { type: 'info' });
        return;
      }
      delete settingsDraft.customLetterAudio[letter];
      refreshRecorderSelectDom();
      markDirty(true);
      showToast(`Уклоњен снимак за „${letter}” — кликните „💾 Сачувај подешавања“.`, { type: 'info' });
    });

    // ГЛАВНО SAVE ДУГМЕ ЗА СВА ПОДЕШАВАЊА
    tabContentEl.querySelector('#btn-save-all-settings').addEventListener('click', () => {
      const wantsPinChange = Boolean(settingsDraft.oldPin || settingsDraft.newPin || settingsDraft.confirmPin);
      if (wantsPinChange) {
        if (settingsDraft.oldPin !== appState.data.settings.adminPin) {
          showToast('Тренутни ПИН није исправан.', { type: 'error' });
          return;
        }
        if (!/^\d{4}$/.test(settingsDraft.newPin)) {
          showToast('Нови ПИН мора имати тачно 4 цифре.', { type: 'error' });
          return;
        }
        if (settingsDraft.newPin !== settingsDraft.confirmPin) {
          showToast('Нови ПИН и потврда се не поклапају.', { type: 'error' });
          return;
        }
      }

      appState.data.settings.speechMode = settingsDraft.speechMode;
      appState.data.settings.speechVoiceUri = settingsDraft.speechVoiceUri;
      appState.data.customLetterAudio = { ...settingsDraft.customLetterAudio };
      if (wantsPinChange) {
        appState.data.settings.adminPin = settingsDraft.newPin;
      }

      const res = appState.persist();
      if (!res.ok) {
        showToast(res.error, { type: 'error' });
        return;
      }

      settingsDraft.oldPin = '';
      settingsDraft.newPin = '';
      settingsDraft.confirmPin = '';
      oldPinEl.value = '';
      newPinEl.value = '';
      confirmPinEl.value = '';
      markDirty(false);

      const usage = getStorageUsage(appState.getCurrentUser()?.username || null);
      const usageTxt = tabContentEl.querySelector('#storage-usage-text');
      const usageBar = tabContentEl.querySelector('#storage-usage-bar');
      if (usageTxt) usageTxt.innerHTML = `Искоришћено: <strong>${usage.kb} KB</strong> од ~${usage.maxKb} KB (${usage.percent}%)`;
      if (usageBar) usageBar.style.width = `${usage.percent}%`;

      soundEngine.correct();
      showToast(wantsPinChange ? 'Сва подешавања и нови ПИН су сачувани!' : 'Сва подешавања су успешно сачувана!', {
        type: 'success',
        icon: '💾'
      });
    });

    tabContentEl.querySelector('#btn-set-export').addEventListener('click', () => {
      soundEngine.click();
      downloadJsonFile(appState.data, 'pametnica-3d-bekap.json');
      showToast('Резервна копија је преузета!', { type: 'success' });
    });

    const importInp = tabContentEl.querySelector('#input-set-import');
    importInp.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const parsed = await readJsonTemplateFile(file);
        const ok = await showConfirmModal({
          title: 'Учитати JSON бекап?',
          message: 'Ово ће заменити тренутне речи, реченице и Мислиша задатке подацима из фајла.',
          confirmLabel: 'Учитај'
        });
        if (!ok) return;
        const res = appState.importTemplate(parsed, 'replace');
        if (!res.ok) {
          showToast(res.error, { type: 'error' });
          return;
        }
        settingsDraft.customLetterAudio = { ...(appState.data.customLetterAudio || {}) };
        showToast('Подаци су успешно учитани!', { type: 'success' });
        notifyUpdate();
        renderActiveTab();
      } catch (err) {
        showToast(err.message, { type: 'error' });
      } finally {
        importInp.value = '';
      }
    });

    tabContentEl.querySelector('#btn-reset-progress').addEventListener('click', async () => {
      const ok = await showConfirmModal({
        title: 'Ресетуј поене детета?',
        message: 'Поени, звездице и откључани нивои биће враћени на нулу, а ваш садржај остаје сачуван.',
        confirmLabel: 'Ресетуј поене',
        danger: true
      });
      if (!ok) return;
      appState.resetProgress();
      showToast('Поени и напредак детета су ресетовани.', { type: 'info' });
      notifyUpdate();
    });

    tabContentEl.querySelector('#btn-reset-factory').addEventListener('click', async () => {
      const ok = await showConfirmModal({
        title: 'Врати на почетне податке?',
        message: 'Све прилагођене речи, слике, реченице и Мислиша задаци биће обрисани, а ПИН враћен на 1234.',
        confirmLabel: 'Врати све',
        danger: true
      });
      if (!ok) return;
      appState.resetAllToDefaults();
      settingsDraft = {
        speechMode: 'auto',
        speechVoiceUri: '',
        customLetterAudio: {},
        oldPin: '',
        newPin: '',
        confirmPin: '',
        dirty: false
      };
      showToast('Апликација је враћена на почетне податке.', { type: 'warning' });
      notifyUpdate();
      renderActiveTab();
    });
  }

  renderActiveTab();
}
