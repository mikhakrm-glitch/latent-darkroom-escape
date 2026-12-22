// The iron door: architrave, stencilled planks, straps, peephole, handle and brass keypad.
import { label, glintFrame, glintDot, rivets } from './palette.js';

function doorLeaf() {
  return `
<rect x="116" y="132" width="182" height="440" rx="2" fill="url(#gDoorWood)" stroke="#0d0606" stroke-width="2.2"/>
<line x1="152" y1="134" x2="152" y2="570" stroke="#140a09" stroke-width="1.8" opacity=".85"/>
<line x1="190" y1="134" x2="190" y2="570" stroke="#140a09" stroke-width="1.8" opacity=".85"/>
<line x1="228" y1="134" x2="228" y2="570" stroke="#140a09" stroke-width="1.8" opacity=".85"/>
<line x1="266" y1="134" x2="266" y2="570" stroke="#140a09" stroke-width="1.8" opacity=".85"/>
<line x1="154" y1="134" x2="154" y2="570" stroke="#6b3a2a" stroke-width="1" opacity=".22"/>
<line x1="230" y1="134" x2="230" y2="570" stroke="#6b3a2a" stroke-width="1" opacity=".18"/>
<rect x="116" y="132" width="182" height="440" fill="url(#pHatchFine)" opacity=".5"/>
<rect x="116" y="132" width="182" height="440" fill="url(#gBlotchDark)" opacity=".55"/>
<path d="M118 132 h178" stroke="#ffb98f" stroke-width="1.3" opacity=".35"/>
${label(206, 254, 'DARK ROOM', { size: 14, fill: '#e9c9a8', font: 'sc', spacing: 5, opacity: 0.24, rotate: -1.5 })}
<path d="M206 262 q 30 3 58 -1" stroke="#e9c9a8" stroke-width="1" opacity=".14" fill="none"/>
<!-- iron straps -->
<rect x="114" y="170" width="186" height="20" fill="url(#gIron)" stroke="#0b0809" stroke-width="1.4"/>
<rect x="114" y="512" width="186" height="20" fill="url(#gIron)" stroke="#0b0809" stroke-width="1.4"/>
<path d="M116 171 h182 M116 513 h182" stroke="#8a7a7e" stroke-width="1" opacity=".35"/>
${rivets(132, 180, 288, 26, 2.6, '#5e4d42')}
${rivets(132, 522, 288, 26, 2.6, '#5e4d42')}
<!-- corner guards -->
<path d="M116 546 v22 a4 4 0 0 0 4 4 h22 v-14 h-12 v-12 z M298 546 v22 a4 4 0 0 1 -4 4 h-22 v-14 h12 v-12 z" fill="#221c1e" stroke="#0b0809" stroke-width="1.2"/>
<circle cx="128" cy="560" r="2" fill="#5e4d42"/><circle cx="286" cy="560" r="2" fill="#5e4d42"/>
<!-- peephole grille -->
<circle cx="164" cy="212" r="16" fill="#0c0708" stroke="#3c2a22" stroke-width="3"/>
<line x1="156.5" y1="200" x2="156.5" y2="224" stroke="#7a6658" stroke-width="1.7"/>
<line x1="164" y1="198" x2="164" y2="226" stroke="#7a6658" stroke-width="1.7"/>
<line x1="171.5" y1="200" x2="171.5" y2="224" stroke="#7a6658" stroke-width="1.7"/>
<path d="M152 205 A 16 16 0 0 1 170 197" stroke="#b8a89a" stroke-width="1.2" opacity=".5" fill="none"/>
<!-- hinges -->
<rect x="108" y="162" width="16" height="36" rx="3" fill="#221c1e" stroke="#0b0809" stroke-width="1.2"/>
<rect x="108" y="346" width="16" height="36" rx="3" fill="#221c1e" stroke="#0b0809" stroke-width="1.2"/>
<rect x="108" y="530" width="16" height="36" rx="3" fill="#221c1e" stroke="#0b0809" stroke-width="1.2"/>
<!-- handle plate and lever -->
<rect x="270" y="436" width="22" height="62" rx="4" fill="url(#gBrass)" stroke="#5c3d15" stroke-width="1.5"/>
<circle cx="281" cy="446" r="2" fill="#6b4a1e"/><circle cx="281" cy="488" r="2" fill="#6b4a1e"/>
<rect x="274" y="452" width="34" height="9" rx="4.5" fill="url(#gBrass)" stroke="#5c3d15" stroke-width="1.4"/>
<circle cx="308" cy="456.5" r="6.5" fill="url(#gBrassRound)" stroke="#5c3d15" stroke-width="1.2"/>
<circle cx="306" cy="454.5" r="1.8" fill="#fff0c8" opacity=".6"/>
<!-- tally scratches left on the door: someone counted nights -->
<g stroke="#d8b894" stroke-width="1.1" opacity=".16" stroke-linecap="round">
<path d="M204 424 l-2 20 M209 423 l-2 20 M214 424 l-2 20 M219 423 l-2 20 M201 432 l20 -5"/>
<path d="M203 450 l-2 18 M208 450 l-2 18 M213 450 l-2 18 M200 457 l17 -5"/>
</g>
<!-- scuffs -->
<path d="M132 494 q 22 -10 40 0 q 18 9 36 0 M198 142 q 14 8 28 2 M126 300 q 16 10 34 4" stroke="#150a09" stroke-width="1.6" fill="none" opacity=".55"/>`;
}

function keypad() {
  const keys = [['1', 244, 373], ['2', 262, 373], ['3', 280, 373], ['4', 244, 383.4], ['5', 262, 383.4], ['6', 280, 383.4], ['7', 244, 393.8], ['8', 262, 393.8], ['9', 280, 393.8], ['C', 244, 404.2], ['0', 262, 404.2], ['✓', 280, 404.2]];
  let keysOut = '';
  for (const [ch, x, y] of keys) {
    keysOut += `<circle cx="${x}" cy="${y}" r="4.7" fill="url(#gBrassRound)" stroke="#5a3a12" stroke-width=".9"/>`;
    keysOut += label(x, y + 2, ch, { size: 5.4, fill: '#2c1a0a' });
  }
  return `
<g class="hot" data-hot="keypad" data-label="Door keypad" tabindex="0" role="button" aria-label="The door keypad">
<ellipse cx="262" cy="368" rx="60" ry="70" fill="url(#gLockGlow)"/>
<rect x="228" y="316" width="68" height="104" rx="7" fill="#140b08" opacity=".6"/>
<rect x="230" y="318" width="64" height="100" rx="6" fill="url(#gBrass)" stroke="#5c3d15" stroke-width="1.8"/>
<rect x="234" y="322" width="56" height="92" rx="4" fill="none" stroke="#fff0c8" stroke-opacity=".35" stroke-width="1"/>
<circle cx="236" cy="324" r="1.8" fill="#6b4a1e"/><circle cx="288" cy="324" r="1.8" fill="#6b4a1e"/>
<circle cx="236" cy="412" r="1.8" fill="#6b4a1e"/><circle cx="288" cy="412" r="1.8" fill="#6b4a1e"/>
${label(262, 332, 'EXIT', { size: 6.4, fill: '#3a2410', spacing: 1.8 })}
<rect x="238" y="337" width="48" height="20" rx="3" fill="#140c09" stroke="#5c3d15" stroke-width="1.2"/>
${[244, 256, 268, 280].map((x, i) => `<text id="room-kp-d${i + 1}" x="${x + 4}" y="352" font-family="'Special Elite', monospace" font-size="15" fill="#f3e2bd" text-anchor="middle" opacity=".28">·</text>`).join('')}
<circle cx="286" cy="361" r="5.4" fill="#ff4a36" opacity=".22"/>
<circle class="kp-room-led" cx="286" cy="361" r="2.4" fill="#e0432f"/>
${keysOut}
${glintFrame(222, 310, 80, 114, 12)}
${glintDot(298, 314)}
</g>`;
}

function doorOpen() {
return `
<g id="door-open" aria-hidden="true">
<rect x="116" y="132" width="182" height="440" fill="url(#gDoorLight)"/>
<path d="M 116 132 L 170 154 L 170 550 L 116 572 Z" fill="#2c1613" stroke="#0d0606" stroke-width="2"/>
<line x1="170" y1="154" x2="170" y2="550" stroke="#ffe2b0" stroke-width="2.4" opacity=".7"/>
<rect x="116" y="132" width="182" height="440" fill="none" stroke="#0d0606" stroke-width="4"/>
<circle cx="250" cy="330" r="60" fill="#fff" opacity=".35" filter="url(#fSoft)"/>
</g>`;
}

function lightRays() {
return `
<g id="door-light-rays" aria-hidden="true">
<polygon points="116,572 298,572 420,720 26,720" fill="url(#gDoorLight)" opacity=".3"/>
<polygon points="150,572 264,572 330,720 104,720" fill="#fff2d8" opacity=".22"/>
</g>`;
}

export function doorScene() {
return `
<g id="doorway">
<rect x="86" y="96" width="246" height="500" rx="7" fill="#22110e" stroke="#0d0606" stroke-width="2.4"/>
<rect x="86" y="96" width="246" height="500" rx="7" fill="url(#pHatchFine)" opacity=".4"/>
<path d="M90 100 h238" stroke="#ffb98f" stroke-width="1.3" opacity=".3"/>
<circle cx="96" cy="106" r="3.4" fill="url(#gBrassRound)"/><circle cx="322" cy="106" r="3.4" fill="url(#gBrassRound)"/>
<circle cx="96" cy="586" r="3.4" fill="url(#gBrassRound)"/><circle cx="322" cy="586" r="3.4" fill="url(#gBrassRound)"/>
<rect x="96" y="106" width="226" height="488" rx="5" fill="url(#gFrameWood)" stroke="#0d0606" stroke-width="2.4"/>
<rect x="102" y="112" width="214" height="476" rx="3" fill="#150a09"/>
<rect x="96" y="106" width="226" height="12" rx="3" fill="#5c3421" opacity=".55"/>
<rect x="96" y="106" width="10" height="488" fill="#4a2a1c" opacity=".3"/>
<rect x="104" y="118" width="210" height="470" fill="none" stroke="#2c1512" stroke-width="2"/>
<rect x="92" y="588" width="234" height="9" rx="2" fill="#22120f"/>
<path d="M 88 597 L 330 597 L 348 616 L 70 616 Z" fill="#0e0707"/>
<path d="M 88 597 L 330 597 L 334 602 L 84 602 Z" fill="#3a211a" opacity=".5"/>
<path d="M96 604 h228 M112 610 h196" stroke="#24130f" stroke-width="1.4" opacity=".8"/>
<g id="door-closed" class="hot" data-hot="door" data-label="Iron door" tabindex="0" role="button" aria-label="The iron door">
${doorLeaf()}
${glintFrame(98, 118, 214, 468, 10)}
${glintDot(130, 140)}
</g>
${keypad()}
${doorOpen()}
${lightRays()}
</g>`;
}