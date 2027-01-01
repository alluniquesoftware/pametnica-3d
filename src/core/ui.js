/**
 * UI помоћне функције: Toast поруке, кастом потврдни модали (без alert/confirm),
 * лебдећи беџеви поена, 3Д нагињање картица и анимација лета коцкице у слот.
 */

export function escapeHtml(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/**
 * Приказује неблокирајућу Toast поруку.
 */
export function showToast(message, { type = 'info', icon = null, duration = 3000 } = {}) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const defaultIcons = {
    success: '🎉',
    warning: '⭐',
    error: '⚠️',
    info: '💡'
  };

  const toast = document.createElement('div');
  toast.className = `toast-item toast-${type}`;
  toast.innerHTML = `
    <span class="toast-icon" aria-hidden="true">${icon || defaultIcons[type] || '✨'}</span>
    <span>${escapeHtml(message)}</span>
  `;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('toast-leaving');
    setTimeout(() => toast.remove(), 260);
  }, duration);
}

/**
 * Лебдећи беџ са поенима (+10, +15 ★, +30, -2) на месту догађаја.
 */
export function spawnFloatingScore(text, targetEl, variant = 'good') {
  const layer = document.getElementById('floating-badges-layer');
  if (!layer) return;

  let x = window.innerWidth / 2;
  let y = window.innerHeight * 0.4;
  if (targetEl && targetEl.getBoundingClientRect) {
    const rect = targetEl.getBoundingClientRect();
    x = rect.left + rect.width / 2;
    y = rect.top + rect.height / 2;
  }

  const badge = document.createElement('div');
  badge.className = `float-score-badge float-score-${variant}`;
  badge.textContent = text;
  badge.style.left = `${x}px`;
  badge.style.top = `${y}px`;
  layer.appendChild(badge);

  setTimeout(() => badge.remove(), 1100);
}

/**
 * Кастом неблокирајући модал за потврду акције (замена за confirm()).
 */
export function showConfirmModal({ title, message, confirmLabel = 'Потврди', cancelLabel = 'Откажи', danger = false }) {
  return new Promise((resolve) => {
    const overlay = document.createElement('div');
    overlay.className = 'modal-root';
    overlay.style.zIndex = '1300';
    overlay.innerHTML = `
      <div class="modal-card">
        <div class="confirm-modal-body">
          <div style="font-size:44px" aria-hidden="true">${danger ? '⚠️' : '❓'}</div>
          <h3>${escapeHtml(title)}</h3>
          <p>${escapeHtml(message)}</p>
          <div class="confirm-actions">
            <button type="button" class="btn-3d btn-3d-neutral" data-action="cancel">${escapeHtml(cancelLabel)}</button>
            <button type="button" class="btn-3d ${danger ? 'btn-3d-danger' : 'btn-3d-mint'}" data-action="ok">${escapeHtml(confirmLabel)}</button>
          </div>
        </div>
      </div>
    `;

    const cleanup = (val) => {
      overlay.remove();
      resolve(val);
    };

    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) cleanup(false);
    });
    overlay.querySelector('[data-action="cancel"]').addEventListener('click', () => cleanup(false));
    overlay.querySelector('[data-action="ok"]').addEventListener('click', () => cleanup(true));

    document.body.appendChild(overlay);
  });
}

/**
 * Топли неблокирајући модал са понудом за прелазак на тежи ниво.
 */
export function showLevelUpOfferModal({
  title,
  message,
  nextLabel = 'Пређи на тежи ниво →',
  stayLabel = 'Остани на овом нивоу'
}) {
  return new Promise((resolve) => {
    const overlay = document.createElement('div');
    overlay.className = 'modal-root';
    overlay.style.zIndex = '1300';
    overlay.innerHTML = `
      <div class="modal-card">
        <div class="confirm-modal-body">
          <div style="font-size:52px" aria-hidden="true">🏆</div>
          <h3>${escapeHtml(title)}</h3>
          <p>${escapeHtml(message)}</p>
          <div class="confirm-actions">
            <button type="button" class="btn-3d btn-3d-neutral" data-action="stay">${escapeHtml(stayLabel)}</button>
            <button type="button" class="btn-3d btn-3d-mint" data-action="next">${escapeHtml(nextLabel)}</button>
          </div>
        </div>
      </div>
    `;

    const cleanup = (goNext) => {
      overlay.remove();
      resolve(goNext);
    };

    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) cleanup(false);
    });
    overlay.querySelector('[data-action="stay"]').addEventListener('click', () => cleanup(false));
    overlay.querySelector('[data-action="next"]').addEventListener('click', () => cleanup(true));

    document.body.appendChild(overlay);
  });
}

/**
 * Интерактивно 3Д нагињање картица на покрет миша или додир.
 */
export function attach3DTilt(elements, maxTilt = 10) {
  elements.forEach((el) => {
    const handleMove = (clientX, clientY) => {
      const rect = el.getBoundingClientRect();
      const px = (clientX - rect.left) / rect.width;
      const py = (clientY - rect.top) / rect.height;
      const rotY = (px - 0.5) * (maxTilt * 2);
      const rotX = (0.5 - py) * (maxTilt * 2);
      el.style.setProperty('--mx', `${Math.round(px * 100)}%`);
      el.style.setProperty('--my', `${Math.round(py * 100)}%`);
      el.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-4px)`;
    };

    el.addEventListener('mousemove', (e) => handleMove(e.clientX, e.clientY));
    el.addEventListener('mouseleave', () => {
      el.style.transform = 'rotateX(0deg) rotateY(0deg) translateY(0)';
    });
    el.addEventListener('touchstart', (e) => {
      if (e.touches[0]) handleMove(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    el.addEventListener('touchend', () => {
      el.style.transform = 'rotateX(0deg) rotateY(0deg) translateY(0)';
    }, { passive: true });
  });
}

/**
 * Анимира лет копије 3Д коцкице/плочице до циљног слота.
 */
export function animateTileFly(sourceEl, targetEl, onArrive) {
  if (!sourceEl || !targetEl) {
    if (onArrive) onArrive();
    return;
  }

  const from = sourceEl.getBoundingClientRect();
  const to = targetEl.getBoundingClientRect();

  const clone = sourceEl.cloneNode(true);
  clone.classList.add('flying-tile-clone');
  clone.style.left = `${from.left}px`;
  clone.style.top = `${from.top}px`;
  clone.style.width = `${from.width}px`;
  clone.style.height = `${from.height}px`;
  clone.style.transform = 'translate3d(0, 0, 0) scale(1)';

  document.body.appendChild(clone);

  const dx = to.left + to.width / 2 - (from.left + from.width / 2);
  const dy = to.top + to.height / 2 - (from.top + from.height / 2);

  requestAnimationFrame(() => {
    clone.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(1.06)`;
  });

  setTimeout(() => {
    clone.remove();
    if (onArrive) onArrive();
  }, 330);
}

/**
 * Мешање низа (Fisher-Yates).
 */
export function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
