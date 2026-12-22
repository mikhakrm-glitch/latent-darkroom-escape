// The pockets strip along the bottom of the frame: three brass-bound slots that show what
// the room has given up. Clicking an item opens its close-up.
import { state, onChange } from './state.js';
const ITEMS = {
  'plate-exposed': {
    name: 'Plate IV',
    sub: 'exposed · click to look',
    icon: `<svg viewBox="0 0 60 60" aria-hidden="true"><rect width="60" height="60" fill="#e2cfa8"/><rect x="8" y="12" width="44" height="36" rx="3" fill="#0d1117" stroke="#6c7a86" stroke-width="1.6"/><polygon points="14,12 26,12 12,40 8,40 8,26" fill="#9fc0d8" opacity=".22"/><path d="M40 12 L46 12 L30 48 L24 48 Z" fill="#9fc0d8" opacity=".12"/><line x1="14" y1="24" x2="30" y2="22" stroke="#ff6a55" stroke-width="1.6" opacity=".35"/></svg>`,
  },
  'plate-developed': {
    name: 'Plate IV · developed',
    sub: 'what the wall wrote · click to look',
    icon: `<svg viewBox="0 0 60 60" aria-hidden="true"><rect width="60" height="60" fill="#ead7b1"/><rect x="6" y="8" width="48" height="44" fill="#f4e8cf" stroke="#6b4a26"/><rect x="10" y="12" width="40" height="34" fill="#cdb88f"/><rect x="13" y="15" width="9" height="28" fill="#6b5a44"/><text x="37" y="28" font-family="'Special Elite',monospace" font-size="10.5" fill="#c9231f" text-anchor="middle">7 4</text><text x="37" y="40" font-family="'Special Elite',monospace" font-size="10.5" fill="#c9231f" text-anchor="middle">1 9</text></svg>`,
  },
};
export function createInventory(game) {
  const root = document.getElementById('pockets');
  root.innerHTML = '<div class="pockets-label">What you<br>carry<small>POCKETS</small></div><div class="pockets-slots" id="slots"></div>';
  const slots = root.querySelector('#slots');
  const render = () => {
    let html = '';
    for (let i = 0; i < 3; i += 1) {
      const id = state.inventory[i];
      const item = id ? ITEMS[id] : null;
      if (item) {
        html += `<div class="slot"><button class="slot-item" type="button" data-item="${id}" title="${item.name} — click to inspect"><span class="slot-icon">${item.icon}</span><span class="slot-name">${item.name}<small>${item.sub}</small></span></button></div>`;
      } else {
        html += '<div class="slot"><span class="slot-empty">— empty —</span></div>';
      }
    }
    slots.innerHTML = html;
  };
  slots.addEventListener('click', (event) => {
    const btn = event.target.closest('.slot-item');
    if (!btn) return;
    game.audio.click();
    game.openOverlay(btn.dataset.item === 'plate-exposed' ? 'plate-exposed' : 'developed');
  });
  onChange((type) => {
    if (type === 'inventory' || type === 'pose') render();
  });
  render();
  return { render };
}