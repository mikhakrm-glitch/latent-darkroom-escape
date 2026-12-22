// The red safelight hanging from the ceiling and the darkroom's drying line:
// three small prints of this same room, clipped above the cabinet.
import { C, label, glintOval, glintFrame, glintDot } from './palette.js';
function safelight() {
  return `
<g class="hot" data-hot="lamp" tabindex="0" role="button" aria-label="The red safelight">
<line x1="884" y1="24" x2="884" y2="48" stroke="#0d0708" stroke-width="3.4"/>
<ellipse cx="884" cy="88" rx="28" ry="5.4" fill="#241612"/>
<path d="M 860 78 C 860 50 908 50 908 78 L 912 88 L 856 88 Z" fill="url(#gIron)" stroke="#0c0809" stroke-width="1.6"/>
<path d="M 864 72 C 868 58 896 56 904 74" stroke="#6a5c60" stroke-width="1.4" fill="none" opacity=".5"/>
<g id="lamp-bulb">
<circle cx="884" cy="89" r="19" fill="#ff6a4d" opacity=".45"/>
<circle cx="884" cy="89" r="11" fill="#ff5a45"/>
<circle cx="884" cy="89" r="7.4" fill="#ffd9b0"/>
<circle cx="881" cy="86" r="3" fill="#fff6e6"/>
</g>
${glintOval(884, 76, 42, 34)}
${glintDot(842, 56)}
</g>`;
}
function printCard(x, y, w, h, rot, kind) {
  const ix = x + 5;
  const iy = y + 5;
  const iw = w - 10;
  const ih = h - 15;
  const cx = x + w / 2;
  let art = '';
  if (kind === 'lamp') {
    art = `<rect x="${ix}" y="${iy}" width="${iw}" height="${ih}" fill="#1a1216"/>
<circle cx="${cx}" cy="${iy + ih * 0.4}" r="16" fill="#ff5a45" opacity=".22"/>
<circle cx="${cx}" cy="${iy + ih * 0.4}" r="6.5" fill="#ff6a52"/>
<circle cx="${cx}" cy="${iy + ih * 0.4}" r="3" fill="#ffd9b0"/>
<rect x="${ix}" y="${iy + ih - 9}" width="${iw}" height="9" fill="#0c0708"/>`;
  } else if (kind === 'door') {
    art = `<rect x="${ix}" y="${iy}" width="${iw}" height="${ih}" fill="#14161d"/>
<rect x="${cx - 8}" y="${iy + 7}" width="17" height="${ih - 9}" fill="#ffd9a2"/>
<polygon points="${cx - 8},${iy + ih - 2} ${cx + 9},${iy + ih - 2} ${cx + 20},${iy + ih + 2} ${cx - 20},${iy + ih + 2}" fill="#ffd9a2" opacity=".35"/>
<circle cx="${cx + 15}" cy="${iy + ih * 0.5}" r="2" fill="#ff5a45"/>
<path d="M ${cx - 8} ${iy + 7} L ${cx + 9} ${iy + 7} L ${cx + 9} ${iy + ih - 2}" fill="none" stroke="#3a2a1c" stroke-width="1.2"/>`;
  } else {
    art = `<rect x="${ix}" y="${iy}" width="${iw}" height="${ih}" fill="#0e1118"/>
<ellipse cx="${cx}" cy="${iy + ih * 0.34}" rx="6.4" ry="8" fill="#cfc2a8" opacity=".82"/>
<path d="M ${cx - 13} ${iy + ih} C ${cx - 13} ${iy + ih * 0.6} ${cx + 13} ${iy + ih * 0.6} ${cx + 13} ${iy + ih} Z" fill="#b9ab90" opacity=".62"/>
<ellipse cx="${cx - 2.6}" cy="${iy + ih * 0.34}" rx="1.2" ry="1.6" fill="#12141c"/>
<ellipse cx="${cx + 2.6}" cy="${iy + ih * 0.34}" rx="1.2" ry="1.6" fill="#12141c"/>`;
  }
  return `
<g transform="rotate(${rot} ${cx} ${y + 10})">
<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#gPaper)" stroke="#4a3320" stroke-width="1"/>
<rect x="${ix}" y="${iy}" width="${iw}" height="${ih}" fill="#0c0d12"/>
${art}
<polygon points="${ix},${iy} ${ix + iw * 0.45},${iy} ${ix},${iy + ih * 0.55}" fill="#fff" opacity=".055"/>
<rect x="${cx - 3.4}" y="${y - 7}" width="6.8" height="15" rx="2" fill="#c9a36a" stroke="#5a3e20" stroke-width=".8"/>
<line x1="${cx - 3}" y1="${y + 1}" x2="${cx + 3}" y2="${y + 1}" stroke="#7a5a30" stroke-width="1"/>
</g>`;
}
function dryingLine() {
  return `
<g class="hot" data-hot="prints" tabindex="0" role="button" aria-label="Three prints clipped to a drying line">
<circle cx="952" cy="58" r="3.4" fill="#2a2326" stroke="#0c0809" stroke-width="1"/>
<circle cx="1206" cy="96" r="3.4" fill="#2a2326" stroke="#0c0809" stroke-width="1"/>
<path d="M 952 58 Q 1076 114 1206 96" stroke="#c9b08a" stroke-width="1.8" fill="none" opacity=".85"/>
<path d="M 952 58 Q 1076 114 1206 96" stroke="#3a2a18" stroke-width="1.2" fill="none" opacity=".45" stroke-dasharray="2.5 4"/>
${printCard(974, 78, 54, 68, -2.5, 'lamp')}
${printCard(1048, 90, 54, 68, 1.8, 'door')}
${printCard(1124, 100, 52, 64, -1.6, 'figure')}
${glintFrame(962, 64, 228, 108, 10)}
${glintDot(1196, 98)}
</g>`;
}
export function linenScene() {
  return `
<g id="linen">
${dryingLine()}
</g>
<g id="lighting">
<g pointer-events="none">
<circle id="lamp-glow" cx="884" cy="96" r="400" fill="url(#gLampGlow)"/>
<circle cx="884" cy="96" r="86" fill="url(#gLampGlow)" opacity=".9"/>
<ellipse cx="690" cy="520" rx="300" ry="120" fill="url(#gPoolWarm)" opacity=".5"/>
<ellipse cx="270" cy="430" rx="390" ry="310" fill="url(#gPoolWarm)" opacity=".24"/>
<g fill="#ffd0a0">
<circle cx="836" cy="140" r="3.4" opacity=".08"/><circle cx="928" cy="168" r="2.2" opacity=".1"/>
<circle cx="774" cy="118" r="2.6" opacity=".07"/><circle cx="962" cy="122" r="1.8" opacity=".1"/>
</g>
</g>
${safelight()}
</g>`;
}