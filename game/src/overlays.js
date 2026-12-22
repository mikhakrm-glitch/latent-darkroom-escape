// One lock close-up at a time: a modal panel built by the lock's own builder (game/src/locks/).
// A builder is called as build(game, opts) and returns { title, sub?, panelClass?, html, onMount?(body, api) }.
// onMount may return { keydown(event) } for keys while the close-up is open; Esc or the backdrop steps back.

const builders = new Map();
let active = null;
let root = null;

export function registerOverlay(name, builder) {
  builders.set(name, builder);
}

export function isOverlayOpen() {
  return active !== null;
}

function openOverlay(name, game, opts = {}) {
  const builder = builders.get(name);
  if (!builder || !root) return;
  root.classList.toggle('fill', Boolean(opts.fill));
  if (active) closeOverlay();
  const spec = builder(game, opts);
  root.hidden = false;
  root.innerHTML = `
    <div class="overlay-backdrop"></div>
    <div class="overlay-panel ${spec.panelClass || ''}" role="dialog" aria-modal="true" aria-label="${escapeAttr(spec.title)}">
      <button class="overlay-close" type="button" aria-label="Step back">step back ×</button>
      <h2 class="overlay-title">${spec.title}</h2>
      ${spec.sub ? `<p class="overlay-sub">${spec.sub}</p>` : ''}
      <div class="overlay-body">${spec.html || ''}</div>
    </div>`;
  const body = root.querySelector('.overlay-body');
  const api = {
    close: closeOverlay,
    msg(text, kind = '') {
      let el = body.querySelector('.lock-msg');
      if (!el) {
        el = document.createElement('p');
        body.appendChild(el);
      }
      el.textContent = text || '';
      el.className = `lock-msg ${kind}`.trim();
    },
  };
  const handlers = spec.onMount?.(body, api);
  const keyHandler = typeof handlers?.keydown === 'function' ? handlers.keydown : null;
  const onKey = (event) => {
    if (!active) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      closeOverlay();
      return;
    }
    if (active.keyHandler?.(event)) {
      event.preventDefault();
      event.stopPropagation();
    }
  };
  active = { onKey, keyHandler };
  window.addEventListener('keydown', onKey, true);
  root.querySelector('.overlay-backdrop').addEventListener('click', closeOverlay);
  root.querySelector('.overlay-close').addEventListener('click', closeOverlay);
}

function closeOverlay() {
  if (!active) return;
  window.removeEventListener('keydown', active.onKey, true);
  active = null;
  root.hidden = true;
  root.classList.remove('fill');
  root.innerHTML = '';
}

/** Attach the overlay root element; returns the controller the game keeps. */

export function mountOverlays(element) {
  root = element;
  return { open: (name, game, opts) => openOverlay(name, game, opts) };
}

function escapeAttr(s) {
  return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}
