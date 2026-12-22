// Close-up of the test strip pinned above the trays: four trial exposures, three of
// them grey or drowned, and one ringed in red wax pencil.
const CARDS = [
  { label: '9 sec', ghost: 0.22, shape: 0.14, tilt: -1.6 },
  { label: '11 sec', ghost: 0.4, shape: 0.28, tilt: 1.2 },
  { label: '13 sec', ghost: 0.62, shape: 0.5, tilt: -0.8, ring: true },
  { label: '15 sec', ghost: 0.84, shape: 0.62, tilt: 1.8 },
];
export function testStripView() {
  const cards = CARDS.map((c) => `
<div class="strip-card ${c.ring ? 'circled' : ''}" style="--tilt:${c.tilt}deg">
<svg viewBox="0 0 100 132" aria-hidden="true">
<rect x="1" y="1" width="98" height="130" rx="2" fill="#efe0c0" stroke="#6b4a26" stroke-opacity=".5"/>
<rect x="9" y="10" width="82" height="96" fill="#a8906a" opacity="${c.ghost}"/>
<ellipse cx="50" cy="56" rx="20" ry="25" fill="#463122" opacity="${c.shape}"/>
<path d="M 18 96 Q 50 74 86 92 L 90 104 L 12 104 Z" fill="#3a2a1c" opacity="${c.shape}"/>
<path d="M 9 10 L 40 10 L 9 52 Z" fill="#fff" opacity=".12"/>
${c.ring ? '<ellipse cx="50" cy="60" rx="44" ry="52" fill="none" stroke="#d3261c" stroke-width="4.5" transform="rotate(-5 50 60)"/><ellipse cx="50" cy="60" rx="40" ry="48" fill="none" stroke="#ff6a55" stroke-width="1.2" opacity=".6" transform="rotate(-5 50 60)"/>' : ''}
</svg>
<div class="strip-label">${c.label}</div>
</div>`).join('');
  return {
    title: 'The Test Strip',
    sub: 'Four trial exposures pinned above the trays. Three of them are wrong, and M. knew it.',
    panelClass: 'panel-teststrip',
    html: `
<div class="strip-view">
<div class="strip-row">${cards}</div>
<p class="strip-note">“PLATE IV — like the circled one. — M.”</p>
</div>`,
  };
}