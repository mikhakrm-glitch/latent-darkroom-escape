// The red safelight, the drying line with three prints, film strips, and the room's light shafts.
import { glintOval, glintFrame, glintDot } from './palette.js';

function safelight() {
  return `
<g class="hot" data-hot="lamp" data-label="Red safelight" tabindex="0" role="button" aria-label="The red safelight">
<ellipse cx="884" cy="24" rx="16" ry="4.4" fill="#241c1e" stroke="#0c0809" stroke-width="1.2"/>
<line x1="884" y1="26" x2="884" y2="53" stroke="#140d0e" stroke-width="4"/>
<line x1="884" y1="28" x2="884" y2="52" stroke="#6a5a5e" stroke-width="1" opacity=".45" stroke-dasharray="2 3"/>
<rect x="875" y="42" width="18" height="9" rx="2.5" fill="#2e2629" stroke="#0c0809" stroke-width="1"/>
<circle cx="884" cy="41" r="3.6" fill="url(#gBrassRound)"/>
<path d="M 852 84 C 852 48 916 48 916 84 L 923 96 L 845 96 Z" fill="url(#gShadeMetal)" stroke="#0b0708" stroke-width="1.8"/>
<path d="M 859 82 C 861 58 886 51 902 64" stroke="#b8a8ac" stroke-width="1.6" fill="none" opacity=".4"/>
<path d="M 852 84 C 852 48 916 48 916 84" stroke="#ff9d7c" stroke-width="1.1" fill="none" opacity=".35"/>
<ellipse cx="884" cy="96" rx="39" ry="7" fill="#1a1215" stroke="#4a3e42" stroke-width="1"/>
<ellipse cx="884" cy="96" rx="29" ry="4.8" fill="#31161a"/>
<path d="M 847 95 Q 884 105 921 95" stroke="#ff9d7c" stroke-width="1.3" fill="none" opacity=".5"/>
<g id="lamp-bulb">
<circle cx="884" cy="97" r="21" fill="#ff6a4d" opacity=".5"/>
<circle cx="884" cy="97" r="11.5" fill="#ff5a45"/>
<circle cx="884" cy="97" r="7.6" fill="#ffd9b0"/>
<path d="M 878 97 q 6 -5 12 0" stroke="#fff6e6" stroke-width="2" fill="none" stroke-linecap="round"/>
<circle cx="881" cy="94" r="2.6" fill="#fff6e6"/>
</g>
<g fill="none" stroke="#241c20" stroke-width="1.5" opacity=".85">
<path d="M 862 95 Q 860 120 884 128"/>
<path d="M 906 95 Q 908 120 884 128"/>
<path d="M 884 95 L 884 128"/>
<ellipse cx="884" cy="128" rx="15" ry="3.4"/>
</g>
${glintOval(884, 80, 48, 42)}
${glintDot(836, 52)}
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
<rect x="${x + 3}" y="${y + 4}" width="${w}" height="${h}" fill="#070304" opacity=".5"/>
<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#gPaper)" stroke="#4a3320" stroke-width="1"/>
<rect x="${ix}" y="${iy}" width="${iw}" height="${ih}" fill="#0c0d12"/>
${art}
<polygon points="${ix},${iy} ${ix + iw * 0.45},${iy} ${ix},${iy + ih * 0.55}" fill="#fff" opacity=".055"/>
<rect x="${cx - 3.4}" y="${y - 7}" width="6.8" height="15" rx="2" fill="#c9a36a" stroke="#5a3e20" stroke-width=".8"/>
<line x1="${cx - 3}" y1="${y + 1}" x2="${cx + 3}" y2="${y + 1}" stroke="#7a5a30" stroke-width="1"/>
</g>`;
}

function filmStrip(x, y, len, rot) {
  let holes = '';
  for (let i = 0; i < len; i += 7) holes += `<rect x="${x - 3}" y="${y + 5 + i}" width="1.7" height="3.2"/><rect x="${x + 1.4}" y="${y + 5 + i}" width="1.7" height="3.2"/>`;
  return `
<g transform="rotate(${rot} ${x} ${y})">
<rect x="${x + 3}" y="${y + 4}" width="9" height="${len + 6}" fill="#070304" opacity=".4"/>
<rect x="${x - 4.7}" y="${y}" width="9.4" height="${len + 6}" rx="1.5" fill="#17110f" stroke="#0a0708" stroke-width=".8"/>
<g fill="#d9c39b" opacity=".72">${holes}</g>
<rect x="${x - 2.7}" y="${y + 11}" width="5.4" height="8.5" fill="#2a1c1c"/>
<rect x="${x - 2.7}" y="${y + 26}" width="5.4" height="8.5" fill="#241a1c"/>
<rect x="${x - 2.7}" y="${y + 41}" width="5.4" height="8" fill="#2a1c1c"/>
<rect x="${x - 3.4}" y="${y - 8}" width="6.8" height="13" rx="2" fill="#c9a36a" stroke="#5a3e20" stroke-width=".8"/>
</g>`;
}

function dryingLine() {
  return `
<g class="hot" data-hot="prints" data-label="Drying line prints" tabindex="0" role="button" aria-label="Prints and film strips clipped to a drying line">
<circle cx="952" cy="58" r="3.4" fill="#2a2326" stroke="#0c0809" stroke-width="1"/>
<circle cx="1206" cy="96" r="3.4" fill="#2a2326" stroke="#0c0809" stroke-width="1"/>
<path d="M 952 58 Q 1076 114 1206 96" stroke="#c9b08a" stroke-width="1.8" fill="none" opacity=".85"/>
<path d="M 952 58 Q 1076 114 1206 96" stroke="#3a2a18" stroke-width="1.2" fill="none" opacity=".45" stroke-dasharray="2.5 4"/>
${printCard(974, 78, 54, 68, -2.5, 'lamp')}
${filmStrip(1037, 86, 44, 2.5)}
${printCard(1048, 90, 54, 68, 1.8, 'door')}
${printCard(1124, 100, 52, 64, -1.6, 'figure')}
${filmStrip(1190, 100, 40, -3)}
${glintFrame(962, 64, 242, 108, 10)}
${glintDot(1214, 92)}
</g>`;
}

export function linenScene() {
  return `
<g id="linen">
${dryingLine()}
</g>
<g id="lighting">
<g pointer-events="none">
<polygon points="868,102 900,102 726,560 556,560" fill="url(#gRay)" opacity=".5" filter="url(#fSoft2)"/>
<polygon points="872,102 896,102 946,640 826,640" fill="url(#gRay)" opacity=".38" filter="url(#fSoft2)"/>
<polygon points="890,102 912,102 1148,592 1004,592" fill="url(#gRay)" opacity=".42" filter="url(#fSoft2)"/>
<circle id="lamp-glow" cx="884" cy="96" r="400" fill="url(#gLampGlow)"/>
<circle cx="884" cy="96" r="96" fill="url(#gLampGlow)" opacity=".95"/>
<circle cx="884" cy="94" r="48" fill="url(#gLampGlow)"/>
<ellipse cx="690" cy="520" rx="300" ry="120" fill="url(#gPoolWarm)" opacity=".5"/>
<ellipse cx="270" cy="430" rx="390" ry="310" fill="url(#gPoolWarm)" opacity=".24"/>
<g fill="#ffd0a0">
<circle cx="836" cy="140" r="3.4" opacity=".08"/><circle cx="928" cy="168" r="2.2" opacity=".1"/>
<circle cx="774" cy="118" r="2.6" opacity=".07"/><circle cx="962" cy="122" r="1.8" opacity=".1"/>
<circle cx="858" cy="212" r="2" opacity=".07"/><circle cx="944" cy="246" r="1.6" opacity=".08"/>
<circle cx="802" cy="286" r="1.6" opacity=".06"/><circle cx="900" cy="330" r="2.2" opacity=".06"/>
</g>
</g>
${safelight()}
</g>`;
}