/**
 * Једноставна пријава и регистрација корисника (само корисничко име + лозинка, без мејла)
 * - Непријављени корисници користе Дефолтни профил (Гост) са подразумеваним питањима.
 * - Пријављени корисник има своју потпуно изоловану базу питања и измене у Админ панелу
 *   важе искључиво за његовог корисника.
 */

import { appState } from '../core/state.js?v=26';
import { soundEngine } from '../audio/soundEngine.js?v=26';
import { escapeHtml, showToast } from '../core/ui.js?v=26';

export function openAuthModal({
  initialMode = null, // 'login' | 'register' | 'profile'
  reasonText = '',
  onAuthChanged = null,
  onOpenAdmin = null
} = {}) {
  const modalRoot = document.getElementById('modal-root');
  if (!modalRoot) return;

  let mode = initialMode || (appState.isLoggedIn() ? 'profile' : 'login');
  let escHandler = null;

  function closeModal() {
    if (escHandler) {
      window.removeEventListener('keydown', escHandler);
      escHandler = null;
    }
    modalRoot.classList.add('hidden');
    modalRoot.classList.remove('modal-fade-in');
    modalRoot.innerHTML = '';
    modalRoot.onclick = null;
  }

  // Монтирај оквир модала ЈЕДНОМ — без блинкања при пребацивању табова
  modalRoot.classList.remove('hidden');
  modalRoot.classList.add('modal-fade-in');
  modalRoot.innerHTML = `
    <div class="modal-card modal-card-enter auth-modal-card" role="dialog" aria-label="Кориснички налог">
      <div class="auth-modal-top">
        <div class="auth-modal-title-row">
          <span class="auth-modal-icon" aria-hidden="true">👤</span>
          <div>
            <h2 id="auth-modal-heading">Кориснички налог</h2>
            <p class="auth-modal-sub" id="auth-modal-sub">Само корисничко име и лозинка — без мејла!</p>
          </div>
        </div>
        <button type="button" class="modal-close-btn" id="auth-close-btn" aria-label="Затвори">✕</button>
      </div>
      <div class="auth-modal-body" id="auth-modal-body"></div>
    </div>
  `;

  modalRoot.querySelector('#auth-close-btn').addEventListener('click', () => {
    soundEngine.click();
    closeModal();
  });

  modalRoot.onclick = (e) => {
    if (e.target === modalRoot) closeModal();
  };

  escHandler = (e) => {
    if (e.key === 'Escape') closeModal();
  };
  window.addEventListener('keydown', escHandler);

  const bodyEl = modalRoot.querySelector('#auth-modal-body');
  const headingEl = modalRoot.querySelector('#auth-modal-heading');
  const subEl = modalRoot.querySelector('#auth-modal-sub');

  function renderBody() {
    const user = appState.getCurrentUser();

    if (mode === 'profile' && user) {
      const { words, sentences, mislisa, progress } = appState.data;
      headingEl.textContent = `Пријављен: ${user.displayName}`;
      subEl.textContent = 'Све измене у Админ панелу чувају се искључиво за овог корисника.';

      bodyEl.innerHTML = `
        <div class="auth-profile-card">
          <div class="auth-profile-badge">✅ Активан лични профил</div>
          <div class="auth-profile-stats">
            <div class="auth-stat-box"><span>📝 Речи</span><strong>${words.length}</strong></div>
            <div class="auth-stat-box"><span>📖 Реченице</span><strong>${sentences.length}</strong></div>
            <div class="auth-stat-box"><span>🧠 Мислиша</span><strong>${mislisa.length}</strong></div>
            <div class="auth-stat-box"><span>🏆 Поени</span><strong>${progress.score}</strong></div>
          </div>

          <div class="auth-profile-actions">
            ${onOpenAdmin ? `
              <button type="button" class="btn-3d btn-3d-mint" id="auth-btn-open-admin">⚙️ Отвори мој Админ панел</button>
            ` : ''}
            <button type="button" class="btn-3d btn-3d-neutral" id="auth-btn-switch-user">🔄 Промени корисника</button>
            <button type="button" class="btn-3d btn-3d-coral" id="auth-btn-logout">🚪 Одјави се (Дефолтни профил)</button>
          </div>
        </div>
      `;

      const adminBtn = bodyEl.querySelector('#auth-btn-open-admin');
      if (adminBtn && onOpenAdmin) {
        adminBtn.addEventListener('click', () => {
          soundEngine.click();
          closeModal();
          onOpenAdmin();
        });
      }

      bodyEl.querySelector('#auth-btn-switch-user').addEventListener('click', () => {
        soundEngine.click();
        mode = 'login';
        renderBody();
      });

      bodyEl.querySelector('#auth-btn-logout').addEventListener('click', () => {
        soundEngine.click();
        appState.logoutUser();
        showToast('Одјављени сте. Активан је Дефолтни профил (Гост).', { type: 'info', icon: '👤' });
        closeModal();
        if (onAuthChanged) onAuthChanged();
      });
      return;
    }

    const isRegister = mode === 'register';
    headingEl.textContent = isRegister ? 'Нови корисник' : 'Пријава корисника';
    subEl.textContent = 'Само корисничко име и лозинка — без мејла и регистрације преко других сервиса.';

    bodyEl.innerHTML = `
      ${reasonText ? `<div class="auth-reason-banner">🔒 ${escapeHtml(reasonText)}</div>` : ''}

      <div class="auth-tabs" role="tablist">
        <button type="button" class="auth-tab-btn ${!isRegister ? 'active' : ''}" id="auth-tab-login" role="tab" aria-selected="${!isRegister}">
          🔑 Пријава
        </button>
        <button type="button" class="auth-tab-btn ${isRegister ? 'active' : ''}" id="auth-tab-register" role="tab" aria-selected="${isRegister}">
          ✨ Нови корисник
        </button>
      </div>

      <form id="auth-form" class="auth-form" autocomplete="off">
        <div class="auth-field">
          <label for="auth-username">Корисничко име</label>
          <input
            type="text"
            id="auth-username"
            class="auth-input"
            maxlength="24"
            placeholder="нпр. мила, марко, учитељица"
            required
          />
        </div>

        <div class="auth-field">
          <label for="auth-password">Лозинка</label>
          <input
            type="password"
            id="auth-password"
            class="auth-input"
            maxlength="40"
            placeholder="Унесите лозинку (мин. 3 знака)"
            required
          />
        </div>

        ${isRegister ? `
          <div class="auth-field">
            <label for="auth-password-confirm">Потврдите лозинку</label>
            <input
              type="password"
              id="auth-password-confirm"
              class="auth-input"
              maxlength="40"
              placeholder="Поновите лозинку"
              required
            />
          </div>
        ` : ''}

        <div class="auth-error-msg" id="auth-error-msg" role="alert"></div>

        <button type="submit" class="btn-3d btn-3d-mint auth-submit-btn" id="auth-submit-btn">
          ${isRegister ? '✨ Направи налог и пријави се' : '🔑 Пријави се'}
        </button>
      </form>

      <div class="auth-info-note">
        ℹ️ Непријављени корисници увек користе <strong>Дефолтни профил</strong>. Измене питања кроз Админ панел везују се <strong>искључиво</strong> за пријављеног корисника.
      </div>
    `;

    bodyEl.querySelector('#auth-tab-login').addEventListener('click', () => {
      if (mode === 'login') return;
      soundEngine.click();
      mode = 'login';
      renderBody();
    });

    bodyEl.querySelector('#auth-tab-register').addEventListener('click', () => {
      if (mode === 'register') return;
      soundEngine.click();
      mode = 'register';
      renderBody();
    });

    const userInput = bodyEl.querySelector('#auth-username');
    const passInput = bodyEl.querySelector('#auth-password');
    const confirmInput = bodyEl.querySelector('#auth-password-confirm');
    const errEl = bodyEl.querySelector('#auth-error-msg');
    const formEl = bodyEl.querySelector('#auth-form');

    setTimeout(() => {
      if (userInput) userInput.focus();
    }, 40);

    formEl.addEventListener('submit', async (e) => {
      e.preventDefault();
      errEl.textContent = '';

      const uname = userInput.value.trim();
      const pwd = passInput.value;

      if (isRegister) {
        if (pwd !== (confirmInput?.value || '')) {
          soundEngine.wrong();
          errEl.textContent = 'Лозинке се не поклапају.';
          return;
        }
        const res = await appState.registerUser(uname, pwd);
        if (!res.ok) {
          soundEngine.wrong();
          errEl.textContent = res.error || 'Грешка при креирању налога.';
          return;
        }
        soundEngine.correct();
        showToast(`Добродошли, ${res.user.displayName}! Сада имате своју базу питања.`, {
          type: 'success',
          icon: '✨',
          duration: 3200
        });
        closeModal();
        if (onAuthChanged) onAuthChanged(res.user);
      } else {
        const res = await appState.loginUser(uname, pwd);
        if (!res.ok) {
          soundEngine.wrong();
          errEl.textContent = res.error || 'Погрешно корисничко име или лозинка.';
          return;
        }
        soundEngine.correct();
        showToast(`Успешна пријава: ${res.user.displayName}! Учитана су ваша питања.`, {
          type: 'success',
          icon: '👤',
          duration: 3000
        });
        closeModal();
        if (onAuthChanged) onAuthChanged(res.user);
      }
    });
  }

  renderBody();
}
