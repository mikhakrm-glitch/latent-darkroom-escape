// Dust motes drifting in the lamp's cone: deterministic seeded animation.

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function seedDust(svg) {
  const dust = svg.querySelector('#dust');
  if (!dust) return;
  const rand = mulberry32(20261222);
  let out = '';
  for (let i = 0; i < 22; i += 1) {
    const x = 540 + rand() * 500;
    const y = 70 + rand() * 380;
    const r = 1 + rand() * 1.9;
    const dur = 11 + rand() * 11;
    const delay = -rand() * 18;
    const dx = (rand() * 2 - 1) * 34;
    const dy = -(18 + rand() * 40);
    const peak = 0.16 + rand() * 0.3;
    out += `<circle class="mote" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(2)}" fill="#ffcfa4" style="--dur:${dur.toFixed(1)}s;--delay:${delay.toFixed(1)}s;--dx:${dx.toFixed(0)}px;--dy:${dy.toFixed(0)}px;--peak:${peak.toFixed(2)}"/>`;
  }
  dust.innerHTML = out;
}
/** A small paper token that flies from a pickup spot into its pocket slot. */
export function flyPickup(text, fromX, fromY) {
  const stage = document.getElementById('stage');
  const slots = [...document.querySelectorAll('.slot-item')];
  const target = slots[slots.length - 1];
  if (!stage || !target) return;
  const sr = stage.getBoundingClientRect();
  const tr = target.getBoundingClientRect();
  const scale = sr.width / 1280 || 1;
  const tx = (tr.left - sr.left) / scale + tr.width / scale / 2;
  const ty = (tr.top - sr.top) / scale + tr.height / scale / 2;
  const el = document.createElement('div');
  el.className = 'fly-item';
  el.textContent = text;
  el.style.left = (fromX - 50) + 'px';
  el.style.top = (fromY - 14) + 'px';
  stage.appendChild(el);
  void el.offsetWidth;
  el.style.transform = 'translate(' + Math.round(tx - fromX) + 'px,' + Math.round(ty - fromY) + 'px) scale(.6)';
  el.style.opacity = '0';
  setTimeout(() => el.remove(), 700);
}

/** Small brass nameplate label following the pointer over a hotspot. */
export function bindHoverTip(roomSvg, isActive) {
  const tip = document.createElement('div');
  tip.id = 'tip';
  document.getElementById('stage').appendChild(tip);
  const move = (event) => {
    if (!isActive()) { tip.classList.remove('on'); return; }
    const hot = event.target.closest?.('[data-hot]');
    if (!hot) { tip.classList.remove('on'); return; }
    const text = hot.dataset.label || hot.getAttribute('aria-label') || '';
    if (!text) { tip.classList.remove('on'); return; }
    if (tip.textContent !== text) tip.textContent = text;
    const sr = document.getElementById('stage').getBoundingClientRect();
    const scale = sr.width / 1280 || 1;
    const x = (event.clientX - sr.left) / scale;
    const y = (event.clientY - sr.top) / scale;
    tip.style.left = Math.min(1120, Math.max(12, x + 20)) + 'px';
    tip.style.top = Math.max(48, y - 34) + 'px';
    tip.classList.add('on');
  };
  roomSvg.addEventListener('pointermove', move);
  roomSvg.addEventListener('pointerleave', () => tip.classList.remove('on'));
  document.getElementById('overlay').addEventListener('click', () => tip.classList.remove('on'));
}
