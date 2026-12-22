// The camera obscura: projection sheet (streetScene, reused by the close-up) and the brass-lensed box.
import { label, glintFrame, glintDot } from './palette.js';

function streetScene(uid) {
  const sw = 33.67;
  const bw = 38.33;
  let stripes = '';
  for (let i = 0; i < 6; i += 1) {
    const t1 = 52 + i * sw;
    const t2 = 52 + (i + 1) * sw;
    const b1 = 38 + i * bw;
    const b2 = 38 + (i + 1) * bw;
    stripes += `<polygon points="${t1.toFixed(1)},130 ${t2.toFixed(1)},130 ${b2.toFixed(1)},146 ${b1.toFixed(1)},146" fill="${i % 2 === 0 ? '#8f3434' : '#d9c8a4'}"/>`;
  }
  let cobbles = '';
  const rows = [[217, 5, 19], [227, 14, 20], [238, 6, 21], [249, 15, 22]];
  for (const [y, x0, step] of rows) {
    for (let x = x0; x < 300; x += step) {
      cobbles += `<ellipse cx="${x}" cy="${y}" rx="${step * 0.36}" ry="2.3" fill="${(x + y) % 3 === 0 ? '#232e52' : '#1a2340'}"/>`;
    }
  }
  return `
<defs>
<linearGradient id="${uid}sky" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#0a1024"/><stop offset=".6" stop-color="#1b2547"/><stop offset="1" stop-color="#2a3262"/>
</linearGradient>
<linearGradient id="${uid}street" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#192142"/><stop offset="1" stop-color="#0f142b"/>
</linearGradient>
<radialGradient id="${uid}win" cx=".5" cy=".42" r=".72">
<stop offset="0" stop-color="#fff3cd"/><stop offset=".55" stop-color="#f6b569"/><stop offset="1" stop-color="#dd8a41"/>
</radialGradient>
<radialGradient id="${uid}lampglow" cx=".5" cy=".5" r=".5">
<stop offset="0" stop-color="#ffecb8" stop-opacity=".95"/><stop offset=".5" stop-color="#ffe7ad" stop-opacity=".35"/><stop offset="1" stop-color="#ffe7ad" stop-opacity="0"/>
</radialGradient>
<radialGradient id="${uid}vig" cx=".5" cy=".5" r=".72">
<stop offset="0" stop-color="#0a0e1c" stop-opacity="0"/><stop offset=".64" stop-color="#0a0e1c" stop-opacity="0"/><stop offset=".9" stop-color="#090c1c" stop-opacity=".34"/><stop offset="1" stop-color="#080a1a" stop-opacity=".68"/>
</radialGradient>
</defs>
<rect x="0" y="0" width="300" height="256" fill="url(#${uid}street)"/>
<rect x="0" y="0" width="300" height="152" fill="url(#${uid}sky)"/>
<!-- stars -->
<g fill="#dfe6ff">
<rect x="42" y="30" width="1.6" height="1.6" opacity=".8"/><rect x="84" y="20" width="1.4" height="1.4" opacity=".7"/>
<rect x="122" y="44" width="1.8" height="1.8" opacity=".85"/><rect x="168" y="24" width="1.4" height="1.4" opacity=".7"/>
<rect x="268" y="52" width="1.6" height="1.6" opacity=".8"/><rect x="64" y="58" width="1.2" height="1.2" opacity=".6"/>
<rect x="198" y="36" width="1.2" height="1.2" opacity=".65"/>
</g>
<!-- moon -->
<circle cx="240" cy="40" r="26" fill="#f2e4c4" opacity=".08"/>
<circle cx="240" cy="40" r="14" fill="#f2e4c4"/>
<circle cx="246" cy="35" r="12" fill="#111a36"/>
<!-- far roofs -->
<path d="M0 152 L0 124 L12 124 L12 112 L18 112 L18 124 L32 124 L32 134 L46 134 L46 152 Z" fill="#0a0f1e"/>
<path d="M252 152 L252 128 L262 128 L262 112 L268 112 L268 128 L286 128 L286 138 L300 138 L300 152 Z" fill="#0a0f1e"/>
<!-- the shop: Mercer & Son, Photographic Chemists -->
<rect x="38" y="66" width="224" height="142" fill="#252e4e"/>
<rect x="38" y="66" width="14" height="142" fill="#1a2140"/>
<rect x="32" y="60" width="236" height="8" fill="#171d38"/>
<rect x="46" y="68" width="10" height="3" fill="#10152c"/><rect x="70" y="68" width="10" height="3" fill="#10152c"/><rect x="94" y="68" width="10" height="3" fill="#10152c"/><rect x="196" y="68" width="10" height="3" fill="#10152c"/><rect x="220" y="68" width="10" height="3" fill="#10152c"/><rect x="244" y="68" width="10" height="3" fill="#10152c"/>
<rect x="58" y="70" width="184" height="26" fill="#12172c" stroke="#c9a25a" stroke-width="1"/>
${label(150, 88.5, 'MERCER & SON', { size: 15.5, fill: '#f2dfb4', font: 'sc', spacing: 1.1 })}
${label(122, 106.5, 'PHOTOGRAPHIC CHEMISTS', { size: 4.7, fill: '#b9b294', font: 'type', spacing: 1.25 })}
<!-- house number plaque -->
<rect x="176" y="100" width="44" height="24" rx="1.5" fill="#f3e3c2" stroke="#2a1c14" stroke-width="1.3"/>
${label(198, 119, '612', { size: 19, fill: '#241812', font: 'type', spacing: 1.6 })}
<!-- awning -->
${stripes}
<rect x="36" y="146" width="234" height="7" fill="#7c2f33"/>
<line x1="36" y1="146" x2="270" y2="146" stroke="#d9c8a4" stroke-width=".9" opacity=".5"/>
${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<circle cx="${50 + i * 29.5}" cy="153" r="4.2" fill="${i % 2 === 0 ? '#7c2f33' : '#6e272c'}"/>`).join('')}
  <!-- display window -->
  <rect x="52" y="160" width="108" height="46" fill="url(#${uid}win)" stroke="#141a30" stroke-width="2"/>
  <line x1="88" y1="160" x2="88" y2="206" stroke="#141a30" stroke-width="1.8"/>
  <line x1="124" y1="160" x2="124" y2="206" stroke="#141a30" stroke-width="1.8"/>
  <g fill="#5a2e14" opacity=".55">
    <rect x="60" y="188" width="6" height="14"/><rect x="62" y="184" width="2" height="4"/>
    <rect x="70" y="191" width="5" height="11"/><rect x="71.5" y="188" width="2" height="3"/>
    <rect x="97" y="190" width="6" height="12"/><rect x="99" y="186" width="2" height="4"/>
    <ellipse cx="140" cy="176" rx="6.5" ry="8.5"/>
  </g>
  <rect x="48" y="206" width="116" height="4" fill="#171d38"/>
  <!-- shop door -->
  <rect x="168" y="152" width="48" height="56" fill="#2b1e16" stroke="#c9a25a" stroke-width="1"/>
  <rect x="174" y="158" width="36" height="22" fill="url(#${uid}win)" opacity=".92"/>
  <line x1="192" y1="158" x2="192" y2="180" stroke="#2b1e16" stroke-width="1.4"/>
  <rect x="176" y="186" width="32" height="16" fill="none" stroke="#4a3521" stroke-width="1"/>
  <circle cx="209" cy="187" r="1.9" fill="#e8c47c"/>
  <rect x="162" y="208" width="60" height="4.5" fill="#171d38"/>
  <!-- streetlamp on the left -->
  <circle cx="21.5" cy="114" r="22" fill="url(#${uid}lampglow)"/>
  <rect x="20" y="116" width="3" height="94" fill="#0c1122"/>
  <rect x="16.5" y="111" width="10" height="6" rx="1.2" fill="#0a0e1c"/>
  <polygon points="21.5,118 3,210 42,210" fill="#ffe7ad" opacity=".1"/>
  <!-- pavement and cobbles -->
  <rect x="0" y="210" width="300" height="46" fill="url(#${uid}street)"/>
  <line x1="0" y1="210" x2="300" y2="210" stroke="#080c1c" stroke-width="2.4"/>
  ${cobbles}
  <polygon points="56,211 162,211 150,254 44,254" fill="#f2b05e" opacity=".14"/>
  <polygon points="72,211 148,211 138,252 62,252" fill="#ffd58a" opacity=".1"/>
  <!-- the cat on the kerb, watching the shop -->
  <g fill="#06080e">
    <ellipse cx="236" cy="202.5" rx="8" ry="5.2"/>
    <circle cx="228.5" cy="195" r="4.4"/>
    <polygon points="225.5,192 226.5,186.5 230,190.5"/>
    <polygon points="229.5,190.5 232.5,186.5 233.5,192"/>
  </g>
  <path class="cat-tail" d="M 241 204 C 248 206 252 200 251 195" stroke="#06080e" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  <!-- projection vignette -->
  <rect x="0" y="0" width="300" height="256" fill="url(#${uid}vig)"/>`;
}

export function streetSceneGroup(uid, upsideDown = false) {
return `<g class="proj-scene${upsideDown ? ' upside-down' : ''}">${streetScene(uid)}</g>`;
}

function projectionSheet() {
return `
  <defs>
    <radialGradient id="gProjEdge" cx=".5" cy=".5" r=".72">
      <stop offset="0" stop-color="#0a0e1c" stop-opacity="0"/>
      <stop offset=".6" stop-color="#0a0e1c" stop-opacity="0"/>
      <stop offset=".9" stop-color="#0a0e1c" stop-opacity=".4"/>
      <stop offset="1" stop-color="#0a0e1c" stop-opacity=".74"/>
    </radialGradient>
  </defs>
  <g class="hot" data-hot="obscura" data-label="Camera obscura" tabindex="0" role="button" aria-label="The projection sheet on the wall">
    <!-- cold light spilling off the canvas onto the wall, and its shadow -->
    <ellipse cx="620" cy="206" rx="300" ry="250" fill="url(#gColdSpill)"/>
    <ellipse cx="620" cy="354" rx="180" ry="11" fill="#040203" opacity=".6" filter="url(#fSoft2)"/>
    <rect x="440" y="52" width="362" height="304" rx="6" fill="#a9c2ff" opacity=".06" filter="url(#fBlurBig)"/>
    <!-- heavy canvas sheet -->
    <path d="M 446 56 L 794 56 L 790 338 Q 620 352 450 338 Z" fill="url(#gCanvas)" stroke="#7a5c3a" stroke-width="1.8"/>
    <path d="M 446 56 L 794 56 L 790 338 Q 620 352 450 338 Z" fill="url(#pHatchLight)" opacity=".7"/>
    <path d="M 447 57 L 793 57" stroke="#ffe9c4" stroke-width="1.6" opacity=".55"/>
    <path d="M 470 62 C 474 160 470 250 474 344 M 766 60 C 762 160 766 250 762 342" stroke="#8a6a44" stroke-width="1.1" opacity=".35" fill="none"/>
    <path d="M 452 326 Q 620 340 788 326" stroke="#8a6a44" stroke-width="1" opacity=".3" fill="none"/>
    <!-- tacks -->
    ${[[456, 62], [786, 62], [621, 66], [458, 334], [784, 334], [621, 346]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.2" fill="#3a2a1c" stroke="#15100c" stroke-width=".8"/><circle cx="${x - 0.8}" cy="${y - 0.8}" r="1" fill="#c9b08a" opacity=".7"/>`).join('')}
    <!-- the projected street -->
    <rect x="470" y="78" width="300" height="256" fill="#0a0e1c" stroke="#5a4326" stroke-width="2"/>
    <svg id="room-canvas" x="472" y="80" width="296" height="252" viewBox="0 0 300 256" preserveAspectRatio="none" aria-hidden="true">${streetSceneGroup('rm', true)}</svg>
    <rect x="472" y="80" width="296" height="252" fill="url(#gProjEdge)"/>
    <path d="M 620 80 L 620 332" stroke="#f0e2c4" stroke-width="1" opacity=".08"/>
    <path d="M 472 206 L 768 206" stroke="#f0e2c4" stroke-width="1" opacity=".06"/>
    ${glintFrame(444, 50, 356, 302, 12)}
    ${glintDot(802, 60)}
  </g>`;
}

function obscuraRig() {
return `
  <g id="obscura-rig">
    <ellipse cx="394" cy="662" rx="112" ry="16" fill="#000" opacity=".38"/>
    <line x1="386" y1="352" x2="318" y2="666" stroke="#24120e" stroke-width="9.5" stroke-linecap="round"/>
    <line x1="383" y1="354" x2="315" y2="660" stroke="#5a3324" stroke-width="1.6" opacity=".45"/>
    <line x1="398" y1="352" x2="470" y2="670" stroke="#24120e" stroke-width="9.5" stroke-linecap="round"/>
    <line x1="401" y1="354" x2="472" y2="664" stroke="#5a3324" stroke-width="1.6" opacity=".45"/>
    <line x1="392" y1="352" x2="398" y2="646" stroke="#1a0d0a" stroke-width="8" stroke-linecap="round"/>
    <path d="M 350 543 Q 394 560 442 547" stroke="#1d0e0b" stroke-width="4" fill="none"/>
    <circle cx="318" cy="668" r="5.2" fill="url(#gBrassRound)"/>
    <circle cx="470" cy="672" r="5.2" fill="url(#gBrassRound)"/>
    <circle cx="398" cy="648" r="4.4" fill="url(#gBrassRound)"/>
    <rect x="374" y="344" width="36" height="14" rx="3" fill="url(#gBrass)" stroke="#5c3d15" stroke-width="1.4"/>
    <circle cx="392" cy="364" r="4.6" fill="url(#gBrassRound)" stroke="#5c3d15" stroke-width="1"/>
    <rect x="377" y="361" width="30" height="5.6" rx="2.8" fill="url(#gBrass)" stroke="#5c3d15" stroke-width="1" transform="rotate(-16 392 364)"/>
    <g class="hot" data-hot="obscura" data-label="Camera obscura" tabindex="0" role="button" aria-label="The camera obscura box">
      <!-- faint light cone from lens to sheet -->
      <polygon points="486,310 472,86 472,332" fill="#b9d0ff" opacity=".035"/>
      <!-- wooden box -->
      <rect x="334" y="276" width="104" height="74" rx="6" fill="url(#gDoorWood)" stroke="#120a08" stroke-width="2.2"/>
      <rect x="334" y="276" width="104" height="74" rx="6" fill="url(#gBlotchDark)" opacity=".5"/>
      <path d="M340 277.5 h92" stroke="#ffb98f" stroke-width="1.3" opacity=".4"/>
      <rect x="343" y="285" width="86" height="56" rx="3" fill="#2a1512" stroke="#5a3320" stroke-width="1.2"/>
      <rect x="343" y="285" width="86" height="56" fill="url(#pHatchFine)" opacity=".4"/>
      <!-- brass corner brackets -->
      <path d="M334 290 v-8 a6 6 0 0 1 6 -6 h8 M432 290 v-8 a6 6 0 0 0 -6 -6 h-8 M334 336 v8 a6 6 0 0 0 6 6 h8 M432 336 v8 a6 6 0 0 1 -6 6 h-8" fill="none" stroke="url(#gBrass)" stroke-width="4.5" stroke-linecap="round"/>
      <rect x="350" y="306" width="46" height="22" rx="2" fill="#f0dfbc" stroke="#5a4326" stroke-width="1"/>
      ${label(373, 317, 'OBSCURA', { size: 6.6, fill: '#2c1c13', spacing: 0.6 })}
${label(373, 324.5, 'No. 6', { size: 5.4, fill: '#5a3c20' })}
<circle id="obscura-led" cx="422" cy="293" r="2.8" fill="#ff5a45"/>
<path d="M 364 276 Q 388 263 412 276" stroke="#1c1819" stroke-width="5" fill="none" stroke-linecap="round"/>
<!-- black focusing cloth tucked over the corner, behind the lever -->
<path d="M 338 272 C 346 264 358 264 364 270 C 358 292 350 314 346 336 C 342 354 338 368 334 384 C 326 376 322 358 324 340 C 320 318 320 294 326 280 C 330 274 334 272 338 272 Z" fill="url(#gCloth)" stroke="#0a060a" stroke-width="1.3"/>
<path d="M 350 272 C 344 298 336 330 332 366" stroke="#6a4a5c" stroke-width="1.1" fill="none" opacity=".4"/>
<path d="M 327 292 C 324 314 326 338 330 352" stroke="#ff9d7c" stroke-width="1" fill="none" opacity=".3"/>
<!-- brass lever -->
<g id="obscura-lever">
<circle cx="345" cy="322" r="5.5" fill="#2a1c12" stroke="#5c3d15" stroke-width="1"/>
<line x1="345" y1="322" x2="316" y2="304" stroke="#1c1310" stroke-width="5.5" stroke-linecap="round"/>
<circle cx="316" cy="304" r="7.5" fill="url(#gBrassRound)" stroke="#5c3d15" stroke-width="1.4"/>
<circle cx="314" cy="302" r="2" fill="#fff0c8" opacity=".6"/>
</g>
<!-- lens barrel -->
<rect x="438" y="301" width="40" height="33" rx="2" fill="url(#gBrass)" stroke="#5c3d15" stroke-width="1.6"/>
<path d="M440 302.5 h35" stroke="#fff3d0" stroke-width="1.5" opacity=".7"/>
<line x1="446" y1="301" x2="446" y2="334" stroke="#6b4a1e" stroke-width="1.4" opacity=".7"/>
<line x1="453" y1="301" x2="453" y2="334" stroke="#fff0c8" stroke-width="1.2" opacity=".4"/>
<line x1="463" y1="301" x2="463" y2="334" stroke="#6b4a1e" stroke-width="1.4" opacity=".7"/>
<ellipse cx="478" cy="317.5" rx="9" ry="22" fill="#a9c2ff" opacity=".12"/>
<ellipse cx="478" cy="317.5" rx="6.2" ry="17.6" fill="#3a2a16" stroke="#ffe1a3" stroke-width="1.2"/>
<ellipse cx="478" cy="317.5" rx="4.8" ry="14" fill="#120c0e" stroke="#b98d45" stroke-width=".8"/>
<ellipse class="lens-glass" cx="478" cy="317.5" rx="3.4" ry="10.2" fill="url(#gLensGlass)"/>
<circle cx="476.6" cy="311.5" r="1.7" fill="#fff" opacity=".85"/>
<circle cx="479.4" cy="324.5" r="1" fill="#cfe6ff" opacity=".6"/>
${glintFrame(326, 258, 164, 102, 12)}
${glintDot(320, 294)}
</g>
</g>`;
}

export function obscuraScene() {
  return `<g id="obscura">${projectionSheet()}${obscuraRig()}</g>`;
}