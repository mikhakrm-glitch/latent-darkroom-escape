// Small living details that keep the still frame breathing: dust motes drifting in the
// lamp's cone. Deterministic (fixed seed) so screenshots and play look alike.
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
/** Fill the room's #dust layer with slowly drifting warm specks. */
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