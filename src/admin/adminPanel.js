/**
 * Админ панел заштићен ПИН-ом (подразумевано 1234)
 * 4 таба: Речи, Реченице, Мислиша (шаблони), Подешавања и ресет
 * Садржи Canvas компресију слика (макс. 400x400px) и JSON експорт/импорт шаблона.
 */

import { MISLISA_GRADES, MISLISA_LETTERS, SERBIAN_CYRILLIC_ALPHABET } from '../data/defaultData.js';
import { ICON_GALLERY, renderMediaHtml } from '../data/illustrations.js';
import {
  compressImageFile,
  downloadJsonFile,
  readJsonTemplateFile,
  getStorageUsage,
  isSerbianCyrillicWord
} from '../core/storage.js';
import { appState } from '../core/state.js';
import { soundEngine } from '../audio/soundEngine.js';
import { speechEngine } from '../audio/speechEngine.js';
import { escapeHtml, showToast, showConfirmModal } from '../core/ui.js';

const EXPECTED_WORD_LENGTH = { 1: 3, 2: 4, 3: 5, 4: 6 };

export function openAdminFlow({ onContentUpdated } = {}) {
  const modalRoot = document.getElementById('modal-root');
  if (!modalRoot) return;

  let enteredPin = '';
  let keyHandler = null;

  function closeModal() {
    if (keyHandler) {
      window.removeEventListener('keydown', keyHandler);
      keyHandler = null;
    }
    modalRoot.classList.add('hidden');
    modalRoot.innerHTML = '';
  }

  function renderPinModal(errorMsg = '') {
    const isDefaultPin = appState.data.settings.adminPin === '1234';
    modalRoot.classList.remove('hidden');
    modalRoot.innerHTML = `
      <div class="modal-card" role="dialog" aria-label="Админ ПИН">
        <div class="pin-modal-body">
          <div style="display:flex;justify-content:flex-end;">
            <button type="button" class="modal-close-btn" id="pin-close-btn" aria-label="Затвори">✕</button>
          </div>
          <div class="pin-icon" aria-hidden="true">🔐</div>
          <h2>Админ панел</h2>
          <p class="pin-subtitle">
            Унесите 4-цифрени ПИН за родитеље и учитеље${isDefaultPin ? ' (подразумевано: 1234)' : ''}.
          </p>

          <div class="pin-dots ${errorMsg ? 'shake' : ''}" id="pin-dots">
            ${[0, 1, 2, 3].map((i) => `<span class="pin-dot ${i < enteredPin.length ? 'filled' : ''}"></span>`).join('')}
          </div>

          <div class="pin-error-msg" id="pin-error-msg">${escapeHtml(errorMsg)}</div>

          <div class="pin-keypad">
            ${['1', '2', '3', '4', '5', '6', '7', '8', '9', 'Очисти', '0', '⌫'].map((key) => `
              <button type="button" class="pin-key" data-pin-key="${key}">
                ${key === 'Очисти' ? 'C' : key}
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    `;

    modalRoot.querySelector('#pin-close-btn').addEventListener('click', () => {
      soundEngine.click();
      closeModal();
    });

    modalRoot.onclick = (e) => {
      if (e.target === modalRoot) closeModal();
    };

    modalRoot.querySelectorAll('.pin-key').forEach((btn) => {
      btn.addEventListener('click', () => {
        handlePinInput(btn.dataset.pinKey);
      });
    });
  }

  function handlePinInput(key) {
    soundEngine.click();
    if (key === 'Очисти') {
      enteredPin = '';
      renderPinModal();
      return;
    }
    if (key === '⌫') {
      enteredPin = enteredPin.slice(0, -1);
      renderPinModal();
      return;
    }
    if (/^\d$/.test(key) && enteredPin.length < 4) {
      enteredPin += key;
      if (enteredPin.length === 4) {
        if (enteredPin === appState.data.settings.adminPin) {
          soundEngine.correct();
          if (keyHandler) {
            window.removeEventListener('keydown', keyHandler);
            keyHandler = null;
          }
          renderAdminPanel();
        } else {
          soundEngine.wrong();
          enteredPin = '';
          renderPinModal('Погрешан ПИН. Покушајте поново.');
        }
      } else {
        renderPinModal();
      }
    }
  }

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

  renderPinModal();

  // =======================================================
  // ГЛАВНИ АДМИН ПАНЕЛ (4 ТАБА)
  // =======================================================
  function renderAdminPanel() {
    let activeTab = 'words';

    // Стање форми
    let wordFilterLevel = 1;
    let wordForm = createEmptyWordForm(1);

    let sentFilterLevel = 1;
    let sentForm = createEmptySentenceForm(1);

    let misFilterGrade = 'all';
    let misForm = createEmptyMislisaForm('razred1');

    function createEmptyWordForm(lvl) {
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

    function createEmptySentenceForm(lvl) {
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

    function createEmptyMislisaForm(grade) {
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

    function draw() {
      modalRoot.classList.remove('hidden');
      modalRoot.onclick = (e) => {
        if (e.target === modalRoot) closeModal();
      };

      modalRoot.innerHTML = `
        <div class="modal-card modal-card-wide" role="dialog" aria-label="Админ панел">
          <div class="modal-header">
            <h2>⚙️ Админ панел — Уређивање садржаја</h2>
            <button type="button" class="modal-close-btn" id="admin-close-btn" aria-label="Затвори">✕</button>
          </div>

          <div class="admin-tabs" role="tablist">
            <button type="button" class="admin-tab-btn ${activeTab === 'words' ? 'active' : ''}" data-tab="words">🧩 Речи</button>
            <button type="button" class="admin-tab-btn ${activeTab === 'sentences' ? 'active' : ''}" data-tab="sentences">📝 Реченице</button>
            <button type="button" class="admin-tab-btn ${activeTab === 'mislisa' ? 'active' : ''}" data-tab="mislisa">🧠 Мислиша (Шаблони)</button>
            <button type="button" class="admin-tab-btn ${activeTab === 'settings' ? 'active' : ''}" data-tab="settings">🛠️ Подешавања и ресет</button>
          </div>

          <div class="admin-body" id="admin-tab-content">
            ${activeTab === 'words' ? renderWordsTab() : ''}
            ${activeTab === 'sentences' ? renderSentencesTab() : ''}
            ${activeTab === 'mislisa' ? renderMislisaTab() : ''}
            ${activeTab === 'settings' ? renderSettingsTab() : ''}
          </div>
        </div>
      `;

      modalRoot.querySelector('#admin-close-btn').addEventListener('click', () => {
        soundEngine.click();
        closeModal();
      });

      modalRoot.querySelectorAll('.admin-tab-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          soundEngine.click();
          activeTab = btn.dataset.tab;
          draw();
        });
      });

      if (activeTab === 'words') bindWordsTab();
      if (activeTab === 'sentences') bindSentencesTab();
      if (activeTab === 'mislisa') bindMislisaTab();
      if (activeTab === 'settings') bindSettingsTab();
    }

    // -------------------------------------------------------
    // ТАБ 1: РЕЧИ
    // -------------------------------------------------------
    function renderWordsTab() {
      const list = appState.data.words.filter((w) => w.level === wordFilterLevel);
      const reqLen = EXPECTED_WORD_LENGTH[wordForm.level];
      return `
        <div class="admin-split">
          <div class="admin-panel-box">
            <h3>${wordForm.id ? '✏️ Измени реч' : '➕ Додај нову реч'}</h3>
            <form id="admin-word-form">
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
                <label for="wf-word">Реч на ћирилици (тачно ${reqLen} слова)</label>
                <input
                  id="wf-word"
                  type="text"
                  class="form-input"
                  placeholder="нпр. ${reqLen === 3 ? 'ПАС' : reqLen === 4 ? 'КУЋА' : reqLen === 5 ? 'ЛОПТА' : 'ЈАБУКА'}"
                  value="${escapeHtml(wordForm.word)}"
                  maxlength="10"
                  required
                />
                <span class="form-hint">Унесите искључиво српска ћирилична слова. Аутоматски се претвара у велика штампана слова.</span>
              </div>

              <div class="form-group">
                <label>Слика или иконица појма</label>
                <div class="media-mode-tabs">
                  <button type="button" class="media-mode-btn ${wordForm.mediaMode === 'icon' ? 'active' : ''}" data-wmode="icon">😀 Иконица</button>
                  <button type="button" class="media-mode-btn ${wordForm.mediaMode === 'upload' ? 'active' : ''}" data-wmode="upload">🖼️ Отпреми слику</button>
                </div>

                ${wordForm.mediaMode === 'icon' ? `
                  <div class="icon-picker-grid">
                    ${ICON_GALLERY.map((ic) => `
                      <button type="button" class="icon-pick-item ${wordForm.icon === ic && !wordForm.imageData ? 'selected' : ''}" data-wicon="${ic}">
                        ${ic}
                      </button>
                    `).join('')}
                  </div>
                ` : `
                  <label class="upload-dropzone" for="wf-file-input">
                    <span style="font-size:28px">📤</span>
                    <strong>Кликните за избор слике са рачунара</strong>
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
                `}
              </div>

              <div style="display:flex;gap:10px;flex-wrap:wrap;">
                <button type="submit" class="btn-3d btn-3d-mint">${wordForm.id ? '💾 Сачувај измене' : '➕ Додај реч'}</button>
                ${wordForm.id ? `<button type="button" class="btn-3d btn-3d-neutral" id="wf-cancel-edit">Откажи</button>` : ''}
              </div>
            </form>
          </div>

          <div class="admin-panel-box">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:12px;flex-wrap:wrap;">
              <h3 style="margin:0;">Листа речи (${list.length})</h3>
              <select id="wf-filter-level" class="form-select" style="width:auto;padding:7px 12px;">
                <option value="1" ${wordFilterLevel === 1 ? 'selected' : ''}>Ниво 1 (3 слова)</option>
                <option value="2" ${wordFilterLevel === 2 ? 'selected' : ''}>Ниво 2 (4 слова)</option>
                <option value="3" ${wordFilterLevel === 3 ? 'selected' : ''}>Ниво 3 (5 слова)</option>
                <option value="4" ${wordFilterLevel === 4 ? 'selected' : ''}>Ниво 4 (6 слова)</option>
              </select>
            </div>

            <div class="admin-list">
              ${list.length === 0 ? `<p class="form-hint">Нема речи у овом нивоу.</p>` : list.map((w) => `
                <div class="admin-list-item">
                  <div class="admin-item-left">
                    <div class="admin-item-thumb">${renderMediaHtml(w)}</div>
                    <div class="admin-item-text">
                      <div class="admin-item-title">${escapeHtml(w.word)}</div>
                      <div class="admin-item-sub">Ниво ${w.level} • ${[...w.word].length} слова ${w.imageData ? '• Прилагођена слика' : ''}</div>
                    </div>
                  </div>
                  <div class="admin-item-actions">
                    <button type="button" class="btn-mini" data-edit-word="${w.id}">Измени</button>
                    <button type="button" class="btn-mini btn-mini-danger" data-del-word="${w.id}">Обриши</button>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    }

    function bindWordsTab() {
      const levelSelect = modalRoot.querySelector('#wf-level');
      const wordInput = modalRoot.querySelector('#wf-word');
      const filterSelect = modalRoot.querySelector('#wf-filter-level');

      levelSelect.addEventListener('change', () => {
        wordForm.level = Number(levelSelect.value);
        wordForm.word = wordInput.value;
        draw();
      });

      filterSelect.addEventListener('change', () => {
        wordFilterLevel = Number(filterSelect.value);
        draw();
      });

      modalRoot.querySelectorAll('[data-wmode]').forEach((btn) => {
        btn.addEventListener('click', () => {
          wordForm.word = wordInput.value;
          wordForm.mediaMode = btn.dataset.wmode;
          draw();
        });
      });

      modalRoot.querySelectorAll('[data-wicon]').forEach((btn) => {
        btn.addEventListener('click', () => {
          wordForm.word = wordInput.value;
          wordForm.icon = btn.dataset.wicon;
          wordForm.imageData = null;
          wordForm.svgKey = null;
          draw();
        });
      });

      const fileInput = modalRoot.querySelector('#wf-file-input');
      if (fileInput) {
        fileInput.addEventListener('change', async (e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          try {
            wordForm.word = wordInput.value;
            const res = await compressImageFile(file, { maxWidth: 400, maxHeight: 400, quality: 0.78 });
            wordForm.imageData = res.dataUrl;
            wordForm.svgKey = null;
            wordForm.imageMeta = `${res.width}×${res.height}px • ${res.sizeKb} KB`;
            showToast(`Слика компресована (${res.width}×${res.height}px, ${res.sizeKb} KB).`, { type: 'success' });
            draw();
          } catch (err) {
            showToast(err.message, { type: 'error' });
          }
        });
      }

      const clearImgBtn = modalRoot.querySelector('#wf-clear-img');
      if (clearImgBtn) {
        clearImgBtn.addEventListener('click', () => {
          wordForm.word = wordInput.value;
          wordForm.imageData = null;
          wordForm.imageMeta = '';
          draw();
        });
      }

      const cancelBtn = modalRoot.querySelector('#wf-cancel-edit');
      if (cancelBtn) {
        cancelBtn.addEventListener('click', () => {
          wordForm = createEmptyWordForm(wordFilterLevel);
          draw();
        });
      }

      modalRoot.querySelector('#admin-word-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const cleaned = wordInput.value.trim().toUpperCase();
        const expected = EXPECTED_WORD_LENGTH[wordForm.level];
        if (!isSerbianCyrillicWord(cleaned)) {
          showToast('Реч мора садржати искључиво српска ћирилична слова (без размака и латинице).', { type: 'error' });
          return;
        }
        if ([...cleaned].length !== expected) {
          showToast(`За Ниво ${wordForm.level} реч мора имати тачно ${expected} слова (унето: ${[...cleaned].length}).`, { type: 'error' });
          return;
        }

        const saveRes = appState.saveWord({
          id: wordForm.id,
          level: wordForm.level,
          word: cleaned,
          icon: wordForm.icon,
          svgKey: wordForm.imageData ? null : wordForm.svgKey,
          imageData: wordForm.imageData
        });

        if (!saveRes.ok) {
          showToast(saveRes.error, { type: 'error' });
          return;
        }

        wordFilterLevel = wordForm.level;
        showToast(wordForm.id ? `Реч „${cleaned}” је ажурирана.` : `Додата је реч „${cleaned}”!`, { type: 'success' });
        wordForm = createEmptyWordForm(wordFilterLevel);
        notifyUpdate();
        draw();
      });

      modalRoot.querySelectorAll('[data-edit-word]').forEach((btn) => {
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
          draw();
        });
      });

      modalRoot.querySelectorAll('[data-del-word]').forEach((btn) => {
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
          showToast(`Реч „${item.word}” је обрисана.`, { type: 'info' });
          notifyUpdate();
          draw();
        });
      });
    }

    // -------------------------------------------------------
    // ТАБ 2: РЕЧЕНИЦЕ
    // -------------------------------------------------------
    function renderSentencesTab() {
      const list = appState.data.sentences.filter((s) => s.level === sentFilterLevel);
      return `
        <div class="admin-split">
          <div class="admin-panel-box">
            <h3>${sentForm.id ? '✏️ Измени реченицу' : '➕ Додај нову реченицу'}</h3>
            <form id="admin-sent-form">
              <div class="form-group">
                <label for="sf-level">Ниво реченице</label>
                <select id="sf-level" class="form-select">
                  <option value="1" ${sentForm.level === 1 ? 'selected' : ''}>Ниво 1 — 3 речи</option>
                  <option value="2" ${sentForm.level === 2 ? 'selected' : ''}>Ниво 2 — 4 речи</option>
                  <option value="3" ${sentForm.level === 3 ? 'selected' : ''}>Ниво 3 — 5+ речи</option>
                </select>
              </div>

              <div class="form-group">
                <label for="sf-sentence">Тачна реченица (ћирилица)</label>
                <input
                  id="sf-sentence"
                  type="text"
                  class="form-input"
                  placeholder="нпр. МАЧКА ПИЈЕ ВОДУ."
                  value="${escapeHtml(sentForm.sentence)}"
                  required
                />
              </div>

              <div class="form-group">
                <label for="sf-distractors">Додатне „лажне” речи (сметње, одвојене зарезом)</label>
                <input
                  id="sf-distractors"
                  type="text"
                  class="form-input"
                  placeholder="нпр. АУТО, КЊИГА, СУНЦЕ"
                  value="${escapeHtml(sentForm.distractorsText)}"
                />
              </div>

              <div class="form-group">
                <label>Помоћна слика или иконица</label>
                <div class="media-mode-tabs">
                  <button type="button" class="media-mode-btn ${sentForm.mediaMode === 'icon' ? 'active' : ''}" data-smode="icon">😀 Иконица</button>
                  <button type="button" class="media-mode-btn ${sentForm.mediaMode === 'upload' ? 'active' : ''}" data-smode="upload">🖼️ Отпреми слику</button>
                </div>

                ${sentForm.mediaMode === 'icon' ? `
                  <div class="icon-picker-grid">
                    ${ICON_GALLERY.map((ic) => `
                      <button type="button" class="icon-pick-item ${sentForm.icon === ic && !sentForm.imageData ? 'selected' : ''}" data-sicon="${ic}">
                        ${ic}
                      </button>
                    `).join('')}
                  </div>
                ` : `
                  <label class="upload-dropzone" for="sf-file-input">
                    <span style="font-size:28px">📤</span>
                    <strong>Изабери слику (макс. 400×400px)</strong>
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
                `}
              </div>

              <div style="display:flex;gap:10px;flex-wrap:wrap;">
                <button type="submit" class="btn-3d btn-3d-mint">${sentForm.id ? '💾 Сачувај измене' : '➕ Додај реченицу'}</button>
                ${sentForm.id ? `<button type="button" class="btn-3d btn-3d-neutral" id="sf-cancel-edit">Откажи</button>` : ''}
              </div>
            </form>
          </div>

          <div class="admin-panel-box">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:12px;flex-wrap:wrap;">
              <h3 style="margin:0;">Листа реченица (${list.length})</h3>
              <select id="sf-filter-level" class="form-select" style="width:auto;padding:7px 12px;">
                <option value="1" ${sentFilterLevel === 1 ? 'selected' : ''}>Ниво 1 (3 речи)</option>
                <option value="2" ${sentFilterLevel === 2 ? 'selected' : ''}>Ниво 2 (4 речи)</option>
                <option value="3" ${sentFilterLevel === 3 ? 'selected' : ''}>Ниво 3 (5+ речи)</option>
              </select>
            </div>

            <div class="admin-list">
              ${list.length === 0 ? `<p class="form-hint">Нема реченица у овом нивоу.</p>` : list.map((s) => `
                <div class="admin-list-item">
                  <div class="admin-item-left">
                    <div class="admin-item-thumb">${renderMediaHtml(s)}</div>
                    <div class="admin-item-text">
                      <div class="admin-item-title">${escapeHtml(s.sentence)}</div>
                      <div class="admin-item-sub">Сметње: ${escapeHtml((s.distractors || []).join(', ') || 'нема')}</div>
                    </div>
                  </div>
                  <div class="admin-item-actions">
                    <button type="button" class="btn-mini" data-edit-sent="${s.id}">Измени</button>
                    <button type="button" class="btn-mini btn-mini-danger" data-del-sent="${s.id}">Обриши</button>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    }

    function bindSentencesTab() {
      const levelEl = modalRoot.querySelector('#sf-level');
      const sentEl = modalRoot.querySelector('#sf-sentence');
      const distEl = modalRoot.querySelector('#sf-distractors');
      const filterEl = modalRoot.querySelector('#sf-filter-level');

      const syncInputs = () => {
        sentForm.level = Number(levelEl.value);
        sentForm.sentence = sentEl.value;
        sentForm.distractorsText = distEl.value;
      };

      filterEl.addEventListener('change', () => {
        syncInputs();
        sentFilterLevel = Number(filterEl.value);
        draw();
      });

      modalRoot.querySelectorAll('[data-smode]').forEach((btn) => {
        btn.addEventListener('click', () => {
          syncInputs();
          sentForm.mediaMode = btn.dataset.smode;
          draw();
        });
      });

      modalRoot.querySelectorAll('[data-sicon]').forEach((btn) => {
        btn.addEventListener('click', () => {
          syncInputs();
          sentForm.icon = btn.dataset.sicon;
          sentForm.imageData = null;
          sentForm.svgKey = null;
          draw();
        });
      });

      const fileInput = modalRoot.querySelector('#sf-file-input');
      if (fileInput) {
        fileInput.addEventListener('change', async (e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          try {
            syncInputs();
            const res = await compressImageFile(file, { maxWidth: 400, maxHeight: 400, quality: 0.78 });
            sentForm.imageData = res.dataUrl;
            sentForm.svgKey = null;
            sentForm.imageMeta = `${res.width}×${res.height}px • ${res.sizeKb} KB`;
            showToast(`Слика компресована (${res.sizeKb} KB).`, { type: 'success' });
            draw();
          } catch (err) {
            showToast(err.message, { type: 'error' });
          }
        });
      }

      const clearBtn = modalRoot.querySelector('#sf-clear-img');
      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          syncInputs();
          sentForm.imageData = null;
          sentForm.imageMeta = '';
          draw();
        });
      }

      const cancelBtn = modalRoot.querySelector('#sf-cancel-edit');
      if (cancelBtn) {
        cancelBtn.addEventListener('click', () => {
          sentForm = createEmptySentenceForm(sentFilterLevel);
          draw();
        });
      }

      modalRoot.querySelector('#admin-sent-form').addEventListener('submit', (e) => {
        e.preventDefault();
        syncInputs();
        const cleaned = sentForm.sentence.trim().toUpperCase();
        const wordsCount = cleaned.split(/\s+/).filter(Boolean).length;
        if (wordsCount < 2) {
          showToast('Реченица мора имати бар 2 речи.', { type: 'error' });
          return;
        }
        const distractors = sentForm.distractorsText
          .split(',')
          .map((x) => x.trim().toUpperCase())
          .filter(Boolean);

        const res = appState.saveSentence({
          id: sentForm.id,
          level: sentForm.level,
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

        sentFilterLevel = sentForm.level;
        showToast(sentForm.id ? 'Реченица је ажурирана!' : 'Додата је нова реченица!', { type: 'success' });
        sentForm = createEmptySentenceForm(sentFilterLevel);
        notifyUpdate();
        draw();
      });

      modalRoot.querySelectorAll('[data-edit-sent]').forEach((btn) => {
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
          draw();
        });
      });

      modalRoot.querySelectorAll('[data-del-sent]').forEach((btn) => {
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
          showToast('Реченица је обрисана.', { type: 'info' });
          notifyUpdate();
          draw();
        });
      });
    }

    // -------------------------------------------------------
    // ТАБ 3: МИСЛИША (ШАБЛОНИ) + JSON ЕКСПОРТ / ИМПОРТ
    // -------------------------------------------------------
    function renderMislisaTab() {
      const list = misFilterGrade === 'all'
        ? appState.data.mislisa
        : appState.data.mislisa.filter((m) => m.grade === misFilterGrade);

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
            <form id="admin-mis-form">
              <div class="form-group">
                <label for="mf-grade">Разред / Ниво</label>
                <select id="mf-grade" class="form-select">
                  ${MISLISA_GRADES.map((g) => `
                    <option value="${g.id}" ${misForm.grade === g.id ? 'selected' : ''}>${escapeHtml(g.label)}</option>
                  `).join('')}
                </select>
              </div>

              <div class="form-group">
                <label for="mf-question">Текст задатка (ћирилица)</label>
                <textarea id="mf-question" class="form-textarea" placeholder="Унесите текст такмичарског задатка..." required>${escapeHtml(misForm.question)}</textarea>
              </div>

              <div class="form-group">
                <label>Слика или скица задатка (опционо, макс. 400×400px)</label>
                <label class="upload-dropzone" for="mf-file-input">
                  <span>🖼️ Кликните да отпремите слику или скицу задатка</span>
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
                <button type="submit" class="btn-3d btn-3d-mint">${misForm.id ? '💾 Сачувај измене' : '➕ Сачувај задатак'}</button>
                ${misForm.id ? `<button type="button" class="btn-3d btn-3d-neutral" id="mf-cancel-edit">Откажи</button>` : ''}
              </div>
            </form>
          </div>

          <div class="admin-panel-box">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:12px;flex-wrap:wrap;">
              <h3 style="margin:0;">Задаци (${list.length})</h3>
              <select id="mf-filter-grade" class="form-select" style="width:auto;padding:7px 12px;">
                <option value="all" ${misFilterGrade === 'all' ? 'selected' : ''}>Сви разреди</option>
                ${MISLISA_GRADES.map((g) => `
                  <option value="${g.id}" ${misFilterGrade === g.id ? 'selected' : ''}>${escapeHtml(g.label)}</option>
                `).join('')}
              </select>
            </div>

            <div class="admin-list">
              ${list.length === 0 ? `<p class="form-hint">Нема Мислиша задатака за овај филтер.</p>` : list.map((t) => {
                const gradeLabel = MISLISA_GRADES.find((g) => g.id === t.grade)?.label || t.grade;
                return `
                  <div class="admin-list-item">
                    <div class="admin-item-left">
                      <div class="admin-item-thumb">${(t.imageData || t.svgKey) ? renderMediaHtml(t) : '🧠'}</div>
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
              }).join('')}
            </div>
          </div>
        </div>
      `;
    }

    function bindMislisaTab() {
      const exportBtn = modalRoot.querySelector('#btn-export-template');
      const importInput = modalRoot.querySelector('#input-import-template');

      exportBtn.addEventListener('click', () => {
        soundEngine.click();
        downloadJsonFile(appState.data, 'pametnica-3d-sablon.json');
        showToast('Шаблон је сачуван као JSON фајл!', { type: 'success', icon: '💾' });
      });

      importInput.addEventListener('change', async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        try {
          const parsed = await readJsonTemplateFile(file);
          const replaceAll = await showConfirmModal({
            title: 'Начин учитавања шаблона',
            message: 'Изаберите „Замени све” да бисте учитали тачно садржај из фајла, или „Откажи” па ћемо спојити са постојећим.',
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
          draw();
        } catch (err) {
          showToast(err.message, { type: 'error' });
        } finally {
          importInput.value = '';
        }
      });

      const syncMisInputs = () => {
        misForm.grade = modalRoot.querySelector('#mf-grade').value;
        misForm.question = modalRoot.querySelector('#mf-question').value;
        misForm.explanation = modalRoot.querySelector('#mf-explanation').value;
        modalRoot.querySelectorAll('[data-mopt]').forEach((inp) => {
          misForm.options[Number(inp.dataset.mopt)] = inp.value;
        });
        const checkedRadio = modalRoot.querySelector('input[name="mf-correct"]:checked');
        if (checkedRadio) misForm.correctIndex = Number(checkedRadio.value);
      };

      modalRoot.querySelectorAll('input[name="mf-correct"]').forEach((radio) => {
        radio.addEventListener('change', () => {
          misForm.correctIndex = Number(radio.value);
          modalRoot.querySelectorAll('[data-mcorrect-wrap]').forEach((lbl) => {
            lbl.classList.toggle('checked', Number(lbl.dataset.mcorrectWrap) === misForm.correctIndex);
          });
        });
      });

      modalRoot.querySelector('#mf-filter-grade').addEventListener('change', (e) => {
        syncMisInputs();
        misFilterGrade = e.target.value;
        draw();
      });

      const fileInput = modalRoot.querySelector('#mf-file-input');
      if (fileInput) {
        fileInput.addEventListener('change', async (e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          try {
            syncMisInputs();
            const res = await compressImageFile(file, { maxWidth: 400, maxHeight: 400, quality: 0.78 });
            misForm.imageData = res.dataUrl;
            misForm.svgKey = null;
            misForm.imageMeta = `${res.width}×${res.height}px • ${res.sizeKb} KB`;
            showToast(`Скица компресована (${res.sizeKb} KB).`, { type: 'success' });
            draw();
          } catch (err) {
            showToast(err.message, { type: 'error' });
          }
        });
      }

      const clearImg = modalRoot.querySelector('#mf-clear-img');
      if (clearImg) {
        clearImg.addEventListener('click', () => {
          syncMisInputs();
          misForm.imageData = null;
          misForm.imageMeta = '';
          draw();
        });
      }

      const cancelBtn = modalRoot.querySelector('#mf-cancel-edit');
      if (cancelBtn) {
        cancelBtn.addEventListener('click', () => {
          misForm = createEmptyMislisaForm(misFilterGrade);
          draw();
        });
      }

      modalRoot.querySelector('#admin-mis-form').addEventListener('submit', (e) => {
        e.preventDefault();
        syncMisInputs();
        const trimmedQ = misForm.question.trim();
        const opts = misForm.options.map((o) => o.trim());
        if (!trimmedQ || opts.some((o) => !o)) {
          showToast('Унесите текст задатка и свих 5 понуђених одговора (А–Д).', { type: 'error' });
          return;
        }

        const res = appState.saveMislisaTask({
          id: misForm.id,
          grade: misForm.grade,
          question: trimmedQ,
          options: opts,
          correctIndex: misForm.correctIndex,
          explanation: misForm.explanation.trim(),
          svgKey: misForm.imageData ? null : misForm.svgKey,
          imageData: misForm.imageData
        });
        if (!res.ok) {
          showToast(res.error, { type: 'error' });
          return;
        }

        showToast(misForm.id ? 'Мислиша задатак је ажуриран!' : 'Додат је нови Мислиша задатак!', { type: 'success' });
        misForm = createEmptyMislisaForm(misFilterGrade);
        notifyUpdate();
        draw();
      });

      modalRoot.querySelectorAll('[data-edit-mis]').forEach((btn) => {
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
          draw();
        });
      });

      modalRoot.querySelectorAll('[data-del-mis]').forEach((btn) => {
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
          showToast('Задатак је обрисан.', { type: 'info' });
          notifyUpdate();
          draw();
        });
      });
    }

    // -------------------------------------------------------
    // ТАБ 4: ПОДЕШАВАЊА И РЕСЕТ
    // -------------------------------------------------------
    function renderSettingsTab() {
      const usage = getStorageUsage();
      return `
        <div class="admin-split">
          <div class="admin-panel-box">
            <h3>🔐 Промена Админ ПИН-а</h3>
            <form id="admin-pin-form">
              <div class="form-group">
                <label for="pin-old">Тренутни ПИН</label>
                <input id="pin-old" type="password" inputmode="numeric" maxlength="4" class="form-input" placeholder="••••" required />
              </div>
              <div class="form-row-2">
                <div class="form-group">
                  <label for="pin-new">Нови ПИН (4 цифре)</label>
                  <input id="pin-new" type="password" inputmode="numeric" maxlength="4" class="form-input" placeholder="••••" required />
                </div>
                <div class="form-group">
                  <label for="pin-confirm">Потврдите нови ПИН</label>
                  <input id="pin-confirm" type="password" inputmode="numeric" maxlength="4" class="form-input" placeholder="••••" required />
                </div>
              </div>
              <button type="submit" class="btn-3d">💾 Сачувај нови ПИН</button>
            </form>

            <hr style="border:none;border-top:2px solid #E6EEF8;margin:20px 0;" />

            <h3>💾 Заузеће меморије (localStorage)</h3>
            <div class="form-hint">Искоришћено: <strong>${usage.kb} KB</strong> од ~${usage.maxKb} KB (${usage.percent}%)</div>
            <div class="storage-bar-track">
              <div class="storage-bar-fill" style="width:${usage.percent}%"></div>
            </div>
            <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px;">
              <button type="button" class="btn-3d btn-3d-sun" id="btn-set-export">💾 Извези JSON бекап</button>
              <label class="btn-3d btn-3d-mint" style="cursor:pointer;">
                📂 Увези JSON бекап
                <input type="file" accept=".json,application/json" id="input-set-import" class="hidden" />
              </label>
            </div>
          </div>

          <div class="admin-panel-box">
            <h3>🔊 Гласовно читање (природни српски)</h3>
            <div class="form-group">
              <label for="set-speech-mode">Извор гласа</label>
              <select id="set-speech-mode" class="form-select">
                <option value="auto" ${(appState.data.settings.speechMode || 'auto') === 'auto' ? 'selected' : ''}>Аутоматски (српски системски или онлајн глас)</option>
                <option value="online" ${appState.data.settings.speechMode === 'online' ? 'selected' : ''}>Онлајн српски глас (природни српски преко интернета)</option>
                <option value="system" ${appState.data.settings.speechMode === 'system' ? 'selected' : ''}>Системски глас прегледача</option>
              </select>
              <span class="form-hint">Тренутно: <strong>${escapeHtml(speechEngine.getEngineStatus().label)}</strong></span>
            </div>

            <div class="form-group">
              <label for="set-speech-voice">Изабери конкретан системски глас (опционо)</label>
              <select id="set-speech-voice" class="form-select">
                <option value="">Аутоматски избор (препоручено)</option>
                ${speechEngine.getAvailableVoices().map((v) => `
                  <option value="${escapeHtml(v.voiceURI)}" ${appState.data.settings.speechVoiceUri === v.voiceURI ? 'selected' : ''}>
                    ${escapeHtml(v.name)} (${escapeHtml(v.lang)})
                  </option>
                `).join('')}
              </select>
              <span class="form-hint">Савет: Microsoft Edge и Android/iOS имају уграђене природне српске гласове (Sophie / Nicholas / sr-RS).</span>
            </div>

            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px;">
              <button type="button" class="btn-3d" id="btn-test-speech-word" style="padding:8px 14px;font-size:13px;">🔊 Тест реченице</button>
              <button type="button" class="btn-3d btn-3d-sun" id="btn-test-speech-letters" style="padding:8px 14px;font-size:13px;">🗣️ Тест: П, А, С</button>
            </div>

            <div style="padding:12px;border-radius:14px;background:#FFFFFF;border:2px solid #E6EEF8;margin-bottom:16px;">
              <div style="font-weight:800;font-size:14px;margin-bottom:6px;">🎙️ Сними свој глас за слова (опционо, 1.5с по слову)</div>
              <p class="form-hint" style="margin:0 0 10px;">Ако желите потпуно природан родитељски изговор чистих гласова (П, С, М...), изаберите слово и снимите га.</p>
              <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
                <select id="rec-letter-select" class="form-select" style="width:92px;padding:7px 10px;">
                  ${SERBIAN_CYRILLIC_ALPHABET.map((ch) => {
                    const hasRec = Boolean(appState.data.customLetterAudio?.[ch]);
                    return `<option value="${ch}">${ch}${hasRec ? ' ✓' : ''}</option>`;
                  }).join('')}
                </select>
                <button type="button" class="btn-mini" id="btn-rec-letter" style="background:#FFE6E2;color:#B52818;">🎙️ Сними</button>
                <button type="button" class="btn-mini" id="btn-play-rec-letter">▶ Пусти</button>
                <button type="button" class="btn-mini btn-mini-danger" id="btn-del-rec-letter">Обриши</button>
              </div>
              <div class="form-hint" style="margin-top:6px;">Снимљено слова: <strong>${Object.keys(appState.data.customLetterAudio || {}).length} / 30</strong></div>
            </div>

            <hr style="border:none;border-top:2px solid #E6EEF8;margin:16px 0;" />

            <h3>🔄 Ресетовање података</h3>
            <div style="display:flex;flex-direction:column;gap:14px;">
              <div style="padding:14px;border-radius:14px;background:#FFFFFF;border:2px solid #E6EEF8;">
                <div style="font-weight:800;margin-bottom:4px;">Ресетуј поене и напредак детета</div>
                <p class="form-hint" style="margin:0 0 12px;">Поени, звездице и откључани нивои се враћају на почетак. Све ваше додате речи, реченице и задаци остају сачувани.</p>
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
      const speechModeEl = modalRoot.querySelector('#set-speech-mode');
      if (speechModeEl) {
        speechModeEl.addEventListener('change', () => {
          appState.setSpeechSettings({ speechMode: speechModeEl.value });
          showToast('Начин гласовног читања је сачуван.', { type: 'success' });
          draw();
        });
      }

      const speechVoiceEl = modalRoot.querySelector('#set-speech-voice');
      if (speechVoiceEl) {
        speechVoiceEl.addEventListener('change', () => {
          appState.setSpeechSettings({ speechVoiceUri: speechVoiceEl.value });
          showToast('Изабрани глас је сачуван.', { type: 'success' });
          draw();
        });
      }

      const testWordBtn = modalRoot.querySelector('#btn-test-speech-word');
      if (testWordBtn) {
        testWordBtn.addEventListener('click', () => {
          speechEngine.speakText('Здраво! Паметница 3Д ради одлично!');
        });
      }

      const testLettersBtn = modalRoot.querySelector('#btn-test-speech-letters');
      if (testLettersBtn) {
        testLettersBtn.addEventListener('click', () => {
          speechEngine.speakLetterByLetter('ПАС');
        });
      }

      const recSelect = modalRoot.querySelector('#rec-letter-select');
      const recBtn = modalRoot.querySelector('#btn-rec-letter');
      const playRecBtn = modalRoot.querySelector('#btn-play-rec-letter');
      const delRecBtn = modalRoot.querySelector('#btn-del-rec-letter');

      if (recBtn && recSelect) {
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
                const res = appState.saveLetterAudio(letter, reader.result);
                if (!res.ok) {
                  showToast(res.error, { type: 'error' });
                } else {
                  showToast(`Снимљен је глас за слово „${letter}”!`, { type: 'success', icon: '🎙️' });
                }
                draw();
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
      }

      if (playRecBtn && recSelect) {
        playRecBtn.addEventListener('click', () => {
          speechEngine.speakLetterByLetter(recSelect.value);
        });
      }

      if (delRecBtn && recSelect) {
        delRecBtn.addEventListener('click', () => {
          const letter = recSelect.value;
          if (!appState.data.customLetterAudio?.[letter]) {
            showToast(`Нема сачуваног снимка за слово „${letter}”.`, { type: 'info' });
            return;
          }
          appState.deleteLetterAudio(letter);
          showToast(`Обрисан је снимак за слово „${letter}”.`, { type: 'info' });
          draw();
        });
      }
      modalRoot.querySelector('#admin-pin-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const oldPin = modalRoot.querySelector('#pin-old').value.trim();
        const newPin = modalRoot.querySelector('#pin-new').value.trim();
        const confirmPin = modalRoot.querySelector('#pin-confirm').value.trim();

        if (oldPin !== appState.data.settings.adminPin) {
          showToast('Тренутни ПИН није исправан.', { type: 'error' });
          return;
        }
        if (!/^\d{4}$/.test(newPin)) {
          showToast('Нови ПИН мора имати тачно 4 цифре.', { type: 'error' });
          return;
        }
        if (newPin !== confirmPin) {
          showToast('Нови ПИН и потврда се не поклапају.', { type: 'error' });
          return;
        }

        appState.setAdminPin(newPin);
        soundEngine.correct();
        showToast('Админ ПИН је успешно промењен!', { type: 'success' });
        draw();
      });

      modalRoot.querySelector('#btn-set-export').addEventListener('click', () => {
        soundEngine.click();
        downloadJsonFile(appState.data, 'pametnica-3d-bekap.json');
        showToast('Резервна копија је преузета!', { type: 'success' });
      });

      const importInp = modalRoot.querySelector('#input-set-import');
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
          showToast('Подаци су успешно учитани!', { type: 'success' });
          notifyUpdate();
          draw();
        } catch (err) {
          showToast(err.message, { type: 'error' });
        } finally {
          importInp.value = '';
        }
      });

      modalRoot.querySelector('#btn-reset-progress').addEventListener('click', async () => {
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
        draw();
      });

      modalRoot.querySelector('#btn-reset-factory').addEventListener('click', async () => {
        const ok = await showConfirmModal({
          title: 'Врати на почетне податке?',
          message: 'Све прилагођене речи, слике, реченице и Мислиша задаци биће обрисани, а ПИН враћен на 1234.',
          confirmLabel: 'Врати све',
          danger: true
        });
        if (!ok) return;
        appState.resetAllToDefaults();
        showToast('Апликација је враћена на почетне податке.', { type: 'warning' });
        notifyUpdate();
        draw();
      });
    }

    draw();
  }
}
