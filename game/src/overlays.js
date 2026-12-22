// One lock close-up at a time: a small modal system with a builder registry.
// Builders live beside their lock under game/src/locks/ and are registered from main.js.
// A builder is called as build(game, opts) and returns:
//   { title, sub?, panelClass?, html, onMount?(body, api), onClose?(), keydown?(event, api), allowEscape?, lockBackdrop? }
const builders = new Map();
let active = null;
let root = null;
export function registerOverlay(name, builder) {
  builders.set(name, builder);
}
export function isOverlayOpen() {
  return active !== null;
}
/** Open (or rebuild) the named close-up. */
export function openOverlay(name, game, opts = {}) {
  const builder = builders.get(name);
  if (!builder || !root) return;
  if (active) {
    active.spec.onClose?.();
    window.removeEventListener('keydown', active.onKey, true);
    active = null;
  }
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
const panel = root.querySelector('.overlay-panel');
const body = root.querySelector('.overlay-body');
const api = {
name,
game,
el: body,
panel,
close: closeOverlay,
msg(text, kind = '') {
let el = body.querySelector('.lock-msg');
if (!el) {
el = document.createElement('p');
el.className = 'lock-msg';
body.appendChild(el);
}
el.textContent = text || '';
el.className = `lock-msg ${kind}`.trim();
},
reopen(nextName, nextOpts) {
openOverlay(nextName, game, nextOpts);
},
};
const handlers = spec.onMount?.(body, api);
const keyHandler = handlers && typeof handlers.keydown === 'function' ? handlers.keydown : spec.keydown || null;
const onKey = (event) => {
if (!active) return;
if (event.key === 'Escape' && active.spec.allowEscape !== false) {
event.preventDefault();
event.stopPropagation();
closeOverlay();
return;
}
if (active.keyHandler) {
const handled = active.keyHandler(event, active.api);
if (handled) {
event.preventDefault();
event.stopPropagation();
}
}
};
active = { name, spec, api, onKey, keyHandler };
window.addEventListener('keydown', onKey, true);
root.querySelector('.overlay-backdrop')?.addEventListener('click', () => {
if (active && active.spec.lockBackdrop !== true) closeOverlay();
});
root.querySelector('.overlay-close')?.addEventListener('click', () => closeOverlay());
}
/** Step back from the current close-up. */
export function closeOverlay() {
if (!active) return;
const { spec, onKey } = active;
window.removeEventListener('keydown', onKey, true);
active = null;
spec.onClose?.();
if (root) {
root.hidden = true;
root.innerHTML = '';
}
}
/** Attach the overlay root element and return the controller the game keeps. */
export function mountOverlays(element) {
root = element;
return { open: (name, game, opts) => openOverlay(name, game, opts), close: closeOverlay, isOpen: isOverlayOpen };
}
function escapeAttr(s) {
return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}