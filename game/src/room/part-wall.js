// Room shell: mottled walls, floorboards, stopped clock, fuse box, floor props and the apron.
import { label, glintOval, glintFrame, glintDot } from './palette.js';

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
<!-- uneven plaster, damp and age -->
<ellipse cx="330" cy="250" rx="230" ry="170" fill="url(#gBlotch)"/>
<ellipse cx="760" cy="330" rx="260" ry="120" fill="url(#gBlotch)" opacity=".7"/>
<ellipse cx="1085" cy="290" rx="200" ry="180" fill="url(#gBlotch)" opacity=".65"/>
<ellipse cx="150" cy="330" rx="150" ry="200" fill="url(#gBlotchDark)"/>
<ellipse cx="1000" cy="524" rx="260" ry="86" fill="url(#gBlotchDark)" opacity=".8"/>
<ellipse cx="520" cy="486" rx="220" ry="64" fill="url(#gBlotchDark)" opacity=".55"/>
<path d="M412 58 q 6 90 -4 190 M1178 58 q -8 80 -2 150 M884 28 q 10 14 4 24" stroke="#0b0406" stroke-width="4" fill="none" opacity=".45" filter="url(#fSoft2)"/>
<g stroke="#0c0507" fill="none" opacity=".6">
<path d="M422 58 q 12 24 -4 44 q -10 14 3 26" stroke-width="1.5"/>
<path d="M1170 62 q -13 28 1 48 m -1 -28 q -10 6 -18 2" stroke-width="1.4"/>
<path d="M126 512 q 22 -12 40 0 q 10 22 -6 34" stroke-width="1.3" opacity=".7"/>
<path d="M332 300 q 10 12 4 26 m -4 -14 q 8 4 14 2" stroke-width="1.2" opacity=".7"/>
</g>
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
<path d="M 280 4 L 1042 4" stroke="#3a1c20" stroke-width="1" opacity=".5"/>
<!-- floor -->
<polygon points="0,720 70,568 1210,568 1280,720" fill="url(#gFloor)"/>
<polygon points="0,720 70,568 300,568 220,720" fill="url(#pHatch)" opacity=".45"/>
<polygon points="1280,720 1210,568 1040,568 1130,720" fill="url(#pHatch)" opacity=".45"/>
${boardLines}
<path d="M0 600 L1280 600" stroke="#120807" stroke-width="2" opacity=".55"/>
<path d="M0 646 L1280 646" stroke="#120807" stroke-width="2.4" opacity=".6"/>
<path d="M0 700 L1280 700" stroke="#120807" stroke-width="2.6" opacity=".65"/>
<path d="M120 590 q 60 -3 120 0 M560 596 q 40 -2 80 0 M900 590 q 50 3 100 0" stroke="#5a2f20" stroke-width="1" opacity=".3" fill="none"/>
<!-- drain and its puddle -->
<ellipse cx="392" cy="608" rx="26" ry="8" fill="#0e0707" stroke="#3a221a" stroke-width="2"/>
<path d="M372 608h40M378 604h28M378 612h28" stroke="#3a221a" stroke-width="1.4" opacity=".8"/>
<ellipse cx="448" cy="616" rx="86" ry="15" fill="url(#gPuddle)"/>
<ellipse cx="448" cy="616" rx="54" ry="8" fill="#ffb494" opacity=".08"/>
<!-- plumbing up the left corner -->
<rect x="82" y="26" width="11" height="542" fill="url(#gIron)" opacity=".85"/>
<rect x="85" y="26" width="2.4" height="542" fill="#6a5c5e" opacity=".35"/>
<rect x="74" y="150" width="27" height="9" rx="2" fill="#2a2326"/>
<rect x="74" y="420" width="27" height="9" rx="2" fill="#2a2326"/>
<!-- cobwebs, both top corners -->
<path d="M70 26 Q 40 60 0 80 M70 26 Q 46 44 36 0 M70 26 Q 22 70 4 76 M70 26 Q 50 40 42 6" stroke="#d8c8b0" stroke-width=".8" opacity=".16" fill="none"/>
<path d="M1210 26 Q 1244 60 1280 82 M1210 26 Q 1236 44 1246 0 M1210 26 Q 1262 68 1276 76 M1210 26 Q 1232 40 1240 8" stroke="#d8c8b0" stroke-width=".8" opacity=".14" fill="none"/>
</g>`;
}

function fuseBox() {
  return `
<g id="fuse-box">
<line x1="360" y1="52" x2="360" y2="92" stroke="#221c1e" stroke-width="5"/>
<line x1="358.4" y1="54" x2="358.4" y2="90" stroke="#6a5c5e" stroke-width="1" opacity=".4"/>
<rect x="333" y="90" width="54" height="68" rx="4" fill="#3a3436" stroke="#100c0d" stroke-width="2"/>
<rect x="337" y="94" width="46" height="60" rx="2" fill="#cdbb9b" opacity=".88"/>
<rect x="337" y="94" width="46" height="60" rx="2" fill="url(#pHatchFine)" opacity=".45"/>
<circle cx="350" cy="116" r="8.5" fill="#2a2326"/><circle cx="350" cy="116" r="5.6" fill="#937d54"/>
<circle cx="370" cy="116" r="8.5" fill="#2a2326"/><circle cx="370" cy="116" r="5.6" fill="#937d54"/>
<circle cx="348" cy="114" r="1.6" fill="#fff0c8" opacity=".5"/>
<rect x="343" y="132" width="34" height="15" rx="2" fill="#241c1c"/>
<rect x="348" y="128" width="7" height="22" rx="2" fill="url(#gBrass)" transform="rotate(-18 351 139)"/>
<circle cx="351" cy="139" r="3" fill="#3a2a12"/>
${label(360, 105, 'FUSES', { size: 5.2, fill: '#3a2c1e', spacing: 1.3 })}
</g>`;
}

function floorProps() {
  return `
<g id="floor-props">
<ellipse cx="132" cy="628" rx="50" ry="8" fill="#000" opacity=".45"/>
<rect x="94" y="576" width="76" height="48" rx="2" fill="#3a2216" stroke="#120a07" stroke-width="2"/>
<rect x="94" y="576" width="76" height="48" rx="2" fill="url(#pHatchFine)" opacity=".4"/>
<path d="M94 588 h76 M94 614 h76 M113 576 v48 M151 576 v48" stroke="#1c100b" stroke-width="1.6" opacity=".8"/>
<path d="M94 576 h76" stroke="#ffb98f" stroke-width="1" opacity=".3"/>
<text x="132" y="609" font-family="'Special Elite', 'Courier New', monospace" font-size="8" fill="#c9a877" text-anchor="middle" letter-spacing="2.2" opacity=".5">PLATES</text>
<rect x="104" y="558" width="16" height="20" rx="3" fill="url(#gVerdigris)" opacity=".85"/>
<rect x="126" y="562" width="14" height="16" rx="3" fill="#c2803a" opacity=".85"/>
<rect x="107" y="562" width="3" height="12" rx="1.5" fill="#fff" opacity=".25"/>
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
<g class="hot" data-hot="clock" data-label="Stopped clock" tabindex="0" role="button" aria-label="A stopped wall clock">
<circle cx="${cx}" cy="${cy}" r="37" fill="#0e0707" opacity=".55"/>
<rect x="${cx - 4}" y="${cy - 43}" width="8" height="8" rx="2" fill="url(#gBrass)" stroke="#5c3d15" stroke-width="1"/>
<circle cx="${cx}" cy="${cy}" r="33" fill="url(#gFrameWood)" stroke="#5a3620" stroke-width="2"/>
<circle cx="${cx}" cy="${cy}" r="33" fill="none" stroke="#ffb98f" stroke-width="1" opacity=".35" stroke-dasharray="30 170" transform="rotate(-150 ${cx} ${cy})"/>
<circle cx="${cx}" cy="${cy}" r="26.5" fill="#e3d0aa" stroke="#7a5a30" stroke-width="1.4"/>
<circle cx="${cx}" cy="${cy}" r="26.5" fill="url(#gBlotchDark)" opacity=".35"/>
${ticks}
${label(cx, cy - 12, 'XII', { size: 6.5, fill: '#3a2718', spacing: 0.5 })}
${label(cx + 13, cy + 2.5, 'III', { size: 6.5, fill: '#3a2718' })}
${label(cx, cy + 17, 'VI', { size: 6.5, fill: '#3a2718' })}
${label(cx - 13, cy + 2.5, 'IX', { size: 6.5, fill: '#3a2718' })}
<g transform="rotate(106.5 ${cx} ${cy})"><line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - 13}" stroke="#241510" stroke-width="3" stroke-linecap="round"/></g>
<g transform="rotate(198 ${cx} ${cy})"><line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - 19}" stroke="#241510" stroke-width="2" stroke-linecap="round"/></g>
<circle cx="${cx}" cy="${cy}" r="2.6" fill="url(#gBrassRound)"/>
<path d="M${cx + 12} ${cy - 20} L${cx + 5} ${cy - 3} L${cx + 14} ${cy + 12}" stroke="#3a2718" stroke-width=".8" opacity=".7" fill="none"/>
<path d="M${cx - 18} ${cy - 14} A 24 24 0 0 1 ${cx - 4} ${cy - 23}" stroke="#fff" stroke-width="1.6" opacity=".28" fill="none"/>
${glintOval(cx, cy, 42, 44)}
${glintDot(238, 60)}
</g>`;
}

function apronOnHook() {
  return `
<g class="hot" data-hot="apron" data-label="Apron" tabindex="0" role="button" aria-label="An apron on a hook">
<circle cx="1232" cy="318" r="4" fill="url(#gBrassRound)" stroke="#3a2410" stroke-width="1"/>
<path d="M1218 328 L1232 320 M1246 328 L1232 320" stroke="#3a2628" stroke-width="2.4" stroke-linecap="round"/>
<path d="M1206 336 C 1200 366 1198 420 1200 470 L1204 524 L1256 530 L1258 470 C 1260 420 1258 366 1252 336 C 1240 328 1222 328 1206 336 Z" fill="#2e1f21" stroke="#53383a" stroke-width="1.6"/>
<path d="M1222 344 C 1218 400 1216 446 1218 512 M1240 342 C 1244 396 1246 450 1244 516" stroke="#1c1214" stroke-width="1.6" fill="none" opacity=".8"/>
<path d="M1208 340 C 1204 372 1202 420 1204 466" stroke="#6a4a4c" stroke-width="1.2" fill="none" opacity=".5"/>
<path d="M1252 338 C 1256 380 1258 430 1256 476" stroke="#ff9d7c" stroke-width="1" fill="none" opacity=".3"/>
<rect x="1216" y="430" width="34" height="42" rx="3" fill="#241618" stroke="#4a3032" stroke-width="1.2"/>
<path d="M1220 432 h26" stroke="#5e4042" stroke-width="1" opacity=".6"/>
<g id="apron-pencil"><line x1="1227" y1="434" x2="1231" y2="417" stroke="#e03a2c" stroke-width="4.2" stroke-linecap="round"/><line x1="1228" y1="431" x2="1231" y2="419" stroke="#ff7a66" stroke-width="1.2" stroke-linecap="round" opacity=".7"/></g>
${glintFrame(1190, 304, 82, 238, 16)}
${glintDot(1200, 314)}
</g>`;
}

export function wallScene() {
  return `<g id="walls">${wallsAndFloor()}${fuseBox()}${floorProps()}${stoppedClock()}${apronOnHook()}</g>`;
}