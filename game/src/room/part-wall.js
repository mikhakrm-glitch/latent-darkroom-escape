// The shell of the room: back wall, side walls, ceiling, floorboards, the stopped clock
// and the apron hanging on the right-hand wall.
import { C, label, glintOval, glintFrame, glintDot } from './palette.js';
function wallsAndFloor() {
  const boards = [[110, -324], [205, -151], [300, 22], [395, 195], [490, 367], [585, 540], [695, 740], [790, 913], [885, 1086], [980, 1258], [1075, 1431], [1170, 1604]];
  let boardLines = '';
  for (const [tx, bx] of boards) {
    boardLines += `<line x1="${tx}" y1="568" x2="${bx}" y2="720" stroke="#120807" stroke-width="2.4" opacity=".85"/>`;
    boardLines += `<line x1="${tx + 3}" y1="568" x2="${bx + 5}" y2="720" stroke="#6b3a26" stroke-width="1" opacity=".18"/>`;
  }
  return `
<g id="shell">
<rect x="0" y="0" width="1280" height="720" fill="#0b0608"/>
<!-- back wall -->
<rect x="70" y="26" width="1140" height="542" fill="url(#gWall)"/>
<rect x="70" y="26" width="1140" height="150" fill="url(#pHatchLight)" opacity=".8"/>
<rect x="70" y="26" width="150" height="542" fill="url(#pHatch)" opacity=".5"/>
<rect x="1120" y="26" width="90" height="542" fill="url(#pHatch)" opacity=".55"/>
<rect x="70" y="496" width="1140" height="72" fill="url(#pHatchFine)" opacity=".55"/>
<!-- picture rail and skirting -->
<line x1="70" y1="52" x2="1210" y2="52" stroke="#160a0c" stroke-width="5" opacity=".8"/>
<line x1="70" y1="55" x2="1210" y2="55" stroke="#7a4034" stroke-width="1" opacity=".35"/>
<rect x="70" y="556" width="1140" height="12" fill="#120809"/>
<line x1="70" y1="557" x2="1210" y2="557" stroke="#5a3226" stroke-width="1.2" opacity=".5"/>
<!-- side walls -->
<polygon points="0,0 70,26 70,568 0,720" fill="url(#gWallL)"/>
<polygon points="0,0 70,26 70,568 0,720" fill="url(#pHatch)" opacity=".5"/>
<polygon points="1280,0 1210,26 1210,568 1280,720" fill="url(#gWallR)"/>
<polygon points="1280,0 1210,26 1210,568 1280,720" fill="url(#pHatch)" opacity=".45"/>
<!-- ceiling -->
<polygon points="0,0 1280,0 1210,26 70,26" fill="url(#gCeil)"/>
<polygon points="238,0 296,0 280,26 244,26" fill="#080405"/>
<polygon points="992,0 1052,0 1038,26 1000,26" fill="#080405"/>
<!-- floor -->
<polygon points="0,720 70,568 1210,568 1280,720" fill="url(#gFloor)"/>
<polygon points="0,720 70,568 300,568 220,720" fill="url(#pHatch)" opacity=".45"/>
<polygon points="1280,720 1210,568 1040,568 1130,720" fill="url(#pHatch)" opacity=".45"/>
${boardLines}
<path d="M0 600 L1280 600" stroke="#120807" stroke-width="2" opacity=".55"/>
<path d="M0 646 L1280 646" stroke="#120807" stroke-width="2.4" opacity=".6"/>
<path d="M0 700 L1280 700" stroke="#120807" stroke-width="2.6" opacity=".65"/>
<!-- drain -->
<ellipse cx="392" cy="608" rx="26" ry="8" fill="#0e0707" stroke="#3a221a" stroke-width="2"/>
<path d="M372 608h40M378 604h28M378 612h28" stroke="#3a221a" stroke-width="1.4" opacity=".8"/>
<!-- plumbing up the left corner -->
<rect x="82" y="26" width="11" height="542" fill="url(#gIron)" opacity=".85"/>
<rect x="85" y="26" width="2.4" height="542" fill="#6a5c5e" opacity=".35"/>
<rect x="74" y="150" width="27" height="9" rx="2" fill="#2a2326"/>
<rect x="74" y="420" width="27" height="9" rx="2" fill="#2a2326"/>
<!-- cobweb, top left -->
<path d="M70 26 Q 40 60 0 80 M70 26 Q 46 44 36 0 M70 26 Q 22 70 4 76 M70 26 Q 50 40 42 6" stroke="#d8c8b0" stroke-width=".8" opacity=".16" fill="none"/>
</g>`;
}
function stoppedClock() {
  const cx = 200;
  const cy = 86;
  let ticks = '';
  for (let i = 0; i < 12; i += 1) {
    const a = (i * 30 * Math.PI) / 180;
    const r1 = 19.5;
    const r2 = i % 3 === 0 ? 24 : 22;
    ticks += `<line x1="${cx + Math.sin(a) * r1}" y1="${cy - Math.cos(a) * r1}" x2="${cx + Math.sin(a) * r2}" y2="${cy - Math.cos(a) * r2}" stroke="#3a2718" stroke-width="${i % 3 === 0 ? 2 : 1.1}"/>`;
  }
  return `
<g class="hot" data-hot="clock" tabindex="0" role="button" aria-label="A stopped wall clock">
<circle cx="${cx}" cy="${cy}" r="36" fill="#0e0707" opacity=".55"/>
<circle cx="${cx}" cy="${cy}" r="33" fill="url(#gFrameWood)" stroke="#5a3620" stroke-width="2"/>
<circle cx="${cx}" cy="${cy}" r="26.5" fill="#e3d0aa" stroke="#7a5a30" stroke-width="1.4"/>
${ticks}
${label(cx, cy - 12, 'XII', { size: 6.5, fill: '#3a2718', spacing: 0.5 })}
${label(cx + 13, cy + 2.5, 'III', { size: 6.5, fill: '#3a2718' })}
${label(cx, cy + 17, 'VI', { size: 6.5, fill: '#3a2718' })}
${label(cx - 13, cy + 2.5, 'IX', { size: 6.5, fill: '#3a2718' })}
<g transform="rotate(106.5 ${cx} ${cy})"><line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - 13}" stroke="#241510" stroke-width="3" stroke-linecap="round"/></g>
<g transform="rotate(198 ${cx} ${cy})"><line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - 19}" stroke="#241510" stroke-width="2" stroke-linecap="round"/></g>
<circle cx="${cx}" cy="${cy}" r="2.6" fill="url(#gBrassRound)"/>
<path d="M${cx + 12} ${cy - 20} L${cx + 5} ${cy - 3} L${cx + 14} ${cy + 12}" stroke="#3a2718" stroke-width=".8" opacity=".7" fill="none"/>
<path d="M${cx - 18} ${cy - 14} A 24 24 0 0 1 ${cx - 4} ${cy - 23}" stroke="#fff" stroke-width="1.4" opacity=".25" fill="none"/>
${glintOval(cx, cy, 42, 42)}
${glintDot(236, 62)}
</g>`;
}
function apronOnHook() {
  return `
<g class="hot" data-hot="apron" tabindex="0" role="button" aria-label="An apron on a hook">
<circle cx="1232" cy="318" r="4" fill="url(#gBrassRound)" stroke="#3a2410" stroke-width="1"/>
<path d="M1218 328 L1232 320 M1246 328 L1232 320" stroke="#3a2628" stroke-width="2.4" stroke-linecap="round"/>
<path d="M1206 336 C 1200 366 1198 420 1200 470 L1204 524 L1256 530 L1258 470 C 1260 420 1258 366 1252 336 C 1240 328 1222 328 1206 336 Z" fill="#2e1f21" stroke="#53383a" stroke-width="1.6"/>
<path d="M1222 344 C 1218 400 1216 446 1218 512 M1240 342 C 1244 396 1246 450 1244 516" stroke="#1c1214" stroke-width="1.6" fill="none" opacity=".8"/>
<path d="M1208 340 C 1204 372 1202 420 1204 466" stroke="#6a4a4c" stroke-width="1.2" fill="none" opacity=".5"/>
<rect x="1216" y="430" width="34" height="42" rx="3" fill="#241618" stroke="#4a3032" stroke-width="1.2"/>
<path d="M1220 432 h26" stroke="#5e4042" stroke-width="1" opacity=".6"/>
<line x1="1227" y1="434" x2="1231" y2="417" stroke="#e03a2c" stroke-width="4.2" stroke-linecap="round"/>
<line x1="1228" y1="431" x2="1231" y2="419" stroke="#ff7a66" stroke-width="1.2" stroke-linecap="round" opacity=".7"/>
${glintFrame(1190, 304, 82, 238, 16)}
${glintDot(1200, 314)}
</g>`;
}
export function wallScene() {
  return `<g id="walls">${wallsAndFloor()}${stoppedClock()}${apronOnHook()}</g>`;
}