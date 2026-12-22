// Shared palette, gradients, ink patterns and SVG builders: a red-lit engraving — flat oxblood shapes, hatching in the shadows, and three lights: lamp crimson, the obscura's cold window, old brass.
export const C = {
  ink: '#0b0608',
  wallHi: '#3d1c23',
  wall: '#2b1219',
  wallLo: '#190a10',
  floorHi: '#311a13',
  floorLo: '#170b09',
  woodHi: '#4a2b1e',
  wood: '#33190f',
  woodDeep: '#1f0e0c',
  woodLine: '#160908',
  red: '#ff4a36',
  redHot: '#ff8a66',
  redDeep: '#8f1b24',
  ember: '#ffb066',
  cream: '#f3e5c8',
  paper: '#ecd9b3',
  paperLo: '#c9b086',
  paperInk: '#2c1c13',
  brass: '#d6a14b',
  brassHi: '#ffe1a3',
  brassLo: '#7b5322',
  iron: '#262124',
  ironHi: '#4a4145',
  green: '#5fbf9a',
  greenDeep: '#1d4a44',
  glass: '#a9ddd6',
  blueNight: '#1c2748',
};
export const FONT = {
  serif: "'IM Fell English', Georgia, 'Times New Roman', serif",
  sc: "'IM Fell English SC', 'IM Fell English', Georgia, serif",
  type: "'Special Elite', 'Courier New', Courier, monospace",
};
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
/** Build a text element with the room's typography. */
export function label(x, y, str, opts = {}) {
  const { size = 10, fill = C.cream, font = 'type', anchor = 'middle', spacing = 0, opacity = 1, rotate = null, style = '' } = opts;
  const rot = rotate === null ? '' : ` transform="rotate(${rotate} ${x} ${y})"`;
  return `<text x="${x}" y="${y}" font-family="${FONT[font]}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" letter-spacing="${spacing}" opacity="${opacity}" style="${style}"${rot}>${esc(str)}</text>`;
}
/** A dashed brass outline that appears when the player hovers a hotspot. */
export function glintFrame(x, y, w, h, r = 12) {
  return `<g class="glint"><rect class="glint-frame" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/></g>`;
}
/** An ellipse glint for round hotspots. */
export function glintOval(cx, cy, rx, ry) {
  return `<g class="glint"><ellipse class="glint-frame" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></g>`;
}
/** A dot of light that twinkles over interactable things on hover. */
export function glintDot(x, y, r = 3.2) {
  return `<g class="glint"><circle class="glint-dot" cx="${x}" cy="${y}" r="${r}"/><circle cx="${x}" cy="${y}" r="${r * 2.6}" fill="rgba(255,225,160,.25)"/></g>`;
}
/** A row of rivets along a segment. */
export function rivets(x1, y, x2, step, r = 2.2, fill = C.brassLo) {
  let out = '';
  for (let x = x1; x <= x2; x += step) out += `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
  return out;
}
/** The shared <defs> block for the room SVG. */
export function roomDefs() {
  return `
<defs>
<linearGradient id="gWall" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#3f1d24"/><stop offset=".45" stop-color="#2c1219"/><stop offset="1" stop-color="#180a10"/>
</linearGradient>
<linearGradient id="gWallL" x1="0" y1="0" x2="1" y2="0">
<stop offset="0" stop-color="#120709"/><stop offset="1" stop-color="#22101a"/>
</linearGradient>
<linearGradient id="gWallR" x1="0" y1="0" x2="1" y2="0">
<stop offset="0" stop-color="#22101a"/><stop offset="1" stop-color="#0f0608"/>
</linearGradient>
<linearGradient id="gFloor" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#341b14"/><stop offset=".5" stop-color="#24120e"/><stop offset="1" stop-color="#140908"/>
</linearGradient>
<linearGradient id="gCeil" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#170a0c"/><stop offset="1" stop-color="#0a0506"/>
</linearGradient>
<linearGradient id="gDoorWood" x1="0" y1="0" x2="1" y2="0">
<stop offset="0" stop-color="#46271e"/><stop offset=".45" stop-color="#2c1613"/><stop offset="1" stop-color="#3a201a"/>
</linearGradient>
<linearGradient id="gFrameWood" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#2a1512"/><stop offset="1" stop-color="#170b0a"/>
</linearGradient>
<linearGradient id="gIron" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#352e31"/><stop offset=".5" stop-color="#1a1618"/><stop offset="1" stop-color="#272124"/>
</linearGradient>
<linearGradient id="gBench" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#4c2c1e"/><stop offset="1" stop-color="#30170f"/>
</linearGradient>
<linearGradient id="gBenchFront" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#281310"/><stop offset="1" stop-color="#170a09"/>
</linearGradient>
<linearGradient id="gBrass" x1="0" y1="0" x2="1" y2="1">
<stop offset="0" stop-color="#f6d78f"/><stop offset=".42" stop-color="#d6a14b"/><stop offset=".78" stop-color="#875e27"/><stop offset="1" stop-color="#cf9c4e"/>
</linearGradient>
<radialGradient id="gBrassRound" cx=".35" cy=".3" r=".85">
<stop offset="0" stop-color="#ffeab8"/><stop offset=".45" stop-color="#d8a551"/><stop offset=".8" stop-color="#8a6028"/><stop offset="1" stop-color="#6b4a1e"/>
</radialGradient>
<linearGradient id="gPaper" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#f7ecd2"/><stop offset="1" stop-color="#d8c199"/>
</linearGradient>
<linearGradient id="gCanvas" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#f0e2c4"/><stop offset=".7" stop-color="#dcc8a2"/><stop offset="1" stop-color="#c2ab82"/>
</linearGradient>
<radialGradient id="gLampGlow" cx=".5" cy=".5" r=".5">
<stop offset="0" stop-color="#fff0d2" stop-opacity=".95"/>
<stop offset=".16" stop-color="#ffb27a" stop-opacity=".6"/>
<stop offset=".4" stop-color="#ff5a3c" stop-opacity=".3"/>
<stop offset=".68" stop-color="#9c2030" stop-opacity=".13"/>
<stop offset="1" stop-color="#7a1420" stop-opacity="0"/>
</radialGradient>
<radialGradient id="gPoolWarm" cx=".5" cy=".5" r=".5">
<stop offset="0" stop-color="#ff9a6a" stop-opacity=".3"/><stop offset="1" stop-color="#ff9a6a" stop-opacity="0"/>
</radialGradient>
<radialGradient id="gDoorLight" cx=".5" cy=".44" r=".7">
<stop offset="0" stop-color="#fffaf0"/><stop offset=".5" stop-color="#ffe2ab"/><stop offset="1" stop-color="#f0a45c"/>
</radialGradient>
<linearGradient id="gSky" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#0a1024"/><stop offset=".62" stop-color="#1b2547"/><stop offset="1" stop-color="#2b3364"/>
</linearGradient>
<radialGradient id="gWinWarm" cx=".5" cy=".42" r=".72">
<stop offset="0" stop-color="#fff3cd"/><stop offset=".55" stop-color="#f6b569"/><stop offset="1" stop-color="#dd8a41"/>
</radialGradient>
<linearGradient id="gGlassDark" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#27323f"/><stop offset=".5" stop-color="#0d1218"/><stop offset="1" stop-color="#05070a"/>
</linearGradient>
<linearGradient id="gLiquidDev" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#cfbc93"/><stop offset="1" stop-color="#96855f"/>
</linearGradient>
<linearGradient id="gLiquidStop" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#b9c9c2"/><stop offset="1" stop-color="#7c9990"/>
</linearGradient>
<linearGradient id="gLiquidFix" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#dbceac"/><stop offset="1" stop-color="#a89a77"/>
</linearGradient>
<linearGradient id="gTrayRim" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#a4a9b0"/><stop offset="1" stop-color="#4a4e55"/>
</linearGradient>
<linearGradient id="gShelfShade" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#0b0507"/><stop offset="1" stop-color="#22101a"/>
</linearGradient>
<linearGradient id="gVerdigris" x1="0" y1="0" x2="1" y2="0">
<stop offset="0" stop-color="#66c2b2"/><stop offset=".5" stop-color="#2f7e72"/><stop offset="1" stop-color="#17423c"/>
</linearGradient>
<pattern id="pHatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
<line x1="0" y1="0" x2="0" y2="7" stroke="#070304" stroke-width="2.1" opacity=".5"/>
</pattern>
<pattern id="pHatchFine" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
<line x1="0" y1="0" x2="0" y2="5" stroke="#070304" stroke-width="1.2" opacity=".5"/>
</pattern>
<pattern id="pHatchLight" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-36)">
<line x1="0" y1="0" x2="0" y2="6" stroke="#ffd9a8" stroke-width="1.1" opacity=".14"/>
</pattern>
<pattern id="pCross" width="9" height="9" patternUnits="userSpaceOnUse">
<path d="M0 0L9 9M9 0L0 9" stroke="#060304" stroke-width="1.5" opacity=".45"/>
</pattern>
<pattern id="pStipple" width="11" height="11" patternUnits="userSpaceOnUse">
<circle cx="2" cy="3" r="1" fill="#060304" opacity=".5"/><circle cx="7.5" cy="8" r="1.1" fill="#060304" opacity=".45"/>
</pattern>
<pattern id="pGrainLines" width="8" height="4" patternUnits="userSpaceOnUse">
<line x1="0" y1="1" x2="8" y2="1" stroke="#000" stroke-width=".8" opacity=".3"/>
<line x1="0" y1="3.4" x2="8" y2="3.4" stroke="#ffd9a8" stroke-width=".6" opacity=".05"/>
</pattern>
<filter id="fSoft" x="-20%" y="-20%" width="140%" height="140%">
<feGaussianBlur stdDeviation="5"/>
</filter>
<filter id="fSoft2" x="-30%" y="-30%" width="160%" height="160%">
<feGaussianBlur stdDeviation="2.2"/>
</filter>
<filter id="fBlurBig" x="-40%" y="-40%" width="180%" height="180%">
<feGaussianBlur stdDeviation="11"/>
</filter>
<clipPath id="clipProj"><rect x="472" y="80" width="296" height="252" rx="3"/></clipPath>
<clipPath id="clipCabUpper"><rect x="967" y="246" width="170" height="154" rx="2"/></clipPath>
<clipPath id="clipDoorway"><rect x="116" y="132" width="182" height="440" rx="2"/></clipPath>
<clipPath id="clipRoom"><rect x="0" y="0" width="1280" height="720"/></clipPath>
</defs>`;
}