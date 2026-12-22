// Plate IV before and after the developer: the dark glass plate in its sleeve, and the developed photograph — this darkroom in white light, with the red wax-pencil scrawl only the plate remembers.
import { SAY } from '../story.js';
/** The exposed plate in its paper sleeve (320x240). */
export function exposedPlateSVG() {
  return `
<svg viewBox="0 0 320 240" width="440" role="img" aria-label="Plate IV, an exposed glass plate lying in its paper sleeve">
<rect x="6" y="6" width="308" height="228" rx="4" fill="#e7d4ad" stroke="#6b4a26" stroke-width="1.5"/>
<rect x="12" y="12" width="296" height="216" rx="2" fill="none" stroke="#8a6a42" stroke-width="1" opacity=".5" stroke-dasharray="5 4"/>
<g transform="rotate(-2.4 160 118)">
<rect x="46" y="28" width="230" height="172" rx="6" fill="#0c0f14" opacity=".4"/>
<rect x="44" y="24" width="230" height="172" rx="6" fill="url(#gGlassDark)" stroke="#6c7a86" stroke-width="2"/>
<polygon points="70,24 124,24 62,132 44,132 44,84" fill="#9fc0d8" opacity=".16"/>
<polygon points="152,24 168,24 94,196 80,196" fill="#9fc0d8" opacity=".09"/>
<path d="M 78 58 q 40 -8 74 -6" stroke="#ff6a55" stroke-width="2" opacity=".28" fill="none"/>
<path d="M 62 150 q 26 8 52 2" stroke="#ff6a55" stroke-width="1.4" opacity=".18" fill="none"/>
<rect x="230" y="164" width="36" height="22" rx="2" fill="#ecd9b3" stroke="#5a3e20" stroke-width="1"/>
<text x="248" y="180" font-family="'Special Elite', monospace" font-size="14" fill="#2c1c13" text-anchor="middle">IV</text>
</g>
<text x="22" y="34" font-family="'Special Elite', monospace" font-size="12" fill="#5a3c20" letter-spacing="1">DO NOT EXPOSE TO LIGHT</text>
<text x="22" y="222" font-family="'Special Elite', monospace" font-size="11" fill="#6b4a26" letter-spacing=".6">The Obscura Darkroom · plate sleeve no. 4</text>
</svg>`;
}
/** The developed photograph (500x400): the darkroom as white light saw it. */
export function developedPhotoSVG() {
  const boards = '<path d="M 60 286 L -30 360 M 150 286 L 96 360 M 250 286 L 252 360 M 350 286 L 408 360 M 440 286 L 520 360 M 14 322 L 486 322" stroke="#8a7458" stroke-width="1.6" opacity=".7" fill="none"/>';
  return `
<svg viewBox="0 0 500 400" role="img" aria-label="The developed photograph: the darkroom in white light, with a scrawl in red wax pencil reading OPEN THE DOOR, 7419">
<defs>
<linearGradient id="phPaper" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6ead0"/><stop offset="1" stop-color="#d6bf97"/></linearGradient>
<linearGradient id="phWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#decdab"/><stop offset="1" stop-color="#c2ad86"/></linearGradient>
<linearGradient id="phFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b29c78"/><stop offset="1" stop-color="#8f7a5a"/></linearGradient>
<linearGradient id="phDoor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2e2520"/><stop offset="1" stop-color="#0d0a08"/></linearGradient>
<radialGradient id="phVig" cx=".5" cy=".46" r=".74"><stop offset="0" stop-color="#2a1c10" stop-opacity="0"/><stop offset=".7" stop-color="#2a1c10" stop-opacity=".05"/><stop offset="1" stop-color="#1e140c" stop-opacity=".5"/></radialGradient>
</defs>
<rect width="500" height="400" fill="url(#phPaper)"/>
<rect x="14" y="14" width="472" height="346" fill="url(#phWall)"/>
<rect x="14" y="286" width="472" height="74" fill="url(#phFloor)"/>
${boards}
<line x1="14" y1="286" x2="486" y2="286" stroke="#8a7458" stroke-width="2.4"/>
<rect x="14" y="14" width="472" height="346" fill="url(#pHatchFine)" opacity=".16"/>
<!-- the door, open -->
<rect x="46" y="60" width="108" height="260" fill="#8c7a60" stroke="#5a4a38" stroke-width="3"/>
<rect x="56" y="70" width="88" height="250" fill="url(#phDoor)"/>
<polygon points="56,70 74,79 74,311 56,320" fill="#6a5a48"/>
<!-- the tall shape in the doorway -->
<ellipse cx="114" cy="152" rx="13" ry="15" fill="#0b090a"/>
<path d="M 86 320 L 91 242 C 93 200 103 180 114 173 C 125 180 135 200 137 242 L 142 320 Z" fill="#0b090a"/>
<circle cx="109" cy="151" r="2.1" fill="#e8dcc2" opacity=".85"/>
<circle cx="119.5" cy="151" r="2.1" fill="#e8dcc2" opacity=".85"/>
<!-- keypad beside the door -->
<rect x="164" y="194" width="25" height="38" rx="3" fill="#c9a25a" stroke="#5a4630" stroke-width="1.6"/>
<circle cx="172" cy="203" r="1.8" fill="#3a2a1a"/><circle cx="181" cy="203" r="1.8" fill="#3a2a1a"/>
<circle cx="172" cy="212" r="1.8" fill="#3a2a1a"/><circle cx="181" cy="212" r="1.8" fill="#3a2a1a"/>
<circle cx="184.5" cy="226" r="2.2" fill="#d3261c"/>
<!-- stopped clock -->
<circle cx="200" cy="78" r="15" fill="#d3c19d" stroke="#6a5a48" stroke-width="2.2"/>
<line x1="200" y1="78" x2="200" y2="69" stroke="#3a2c1e" stroke-width="2"/>
<line x1="200" y1="78" x2="209" y2="82" stroke="#3a2c1e" stroke-width="1.6"/>
<!-- bench, trays, enlarger -->
<rect x="204" y="238" width="192" height="10" fill="#8a7458"/>
<rect x="212" y="248" width="9" height="54" fill="#6a5a48"/>
<rect x="380" y="248" width="9" height="54" fill="#6a5a48"/>
<ellipse cx="236" cy="235" rx="14" ry="3.8" fill="#6a5a48"/>
<ellipse cx="268" cy="235" rx="14" ry="3.8" fill="#6a5a48"/>
<ellipse cx="300" cy="235" rx="14" ry="3.8" fill="#6a5a48"/>
<rect x="356" y="120" width="9" height="118" fill="#6a5a48"/>
<rect x="326" y="104" width="58" height="24" rx="3" fill="#7a6650"/>
<polygon points="340,128 370,128 364,148 348,148" fill="#5a4a38"/>
<circle cx="356" cy="153" r="7" fill="#4a3c2e"/>
<rect x="336" y="106" width="48" height="4" fill="#c9a25a" opacity=".8"/>
<!-- safelight, unlit -->
<line x1="296" y1="14" x2="296" y2="34" stroke="#5a4a38" stroke-width="2.4"/>
<path d="M 282 52 C 282 36 310 36 310 52 L 313 58 L 279 58 Z" fill="#6a5a48"/>
<circle cx="296" cy="60" r="5" fill="#cfc2a8"/>
<!-- plate cabinet -->
<rect x="428" y="92" width="50" height="196" fill="#7a6650" stroke="#5a4a38" stroke-width="1.6"/>
<rect x="433" y="98" width="40" height="66" fill="#b9a988" opacity=".6" stroke="#5a4a38"/>
<line x1="428" y1="170" x2="478" y2="170" stroke="#5a4a38" stroke-width="2"/>
<line x1="428" y1="216" x2="478" y2="216" stroke="#5a4a38" stroke-width="2"/>
<line x1="453" y1="170" x2="453" y2="216" stroke="#5a4a38" stroke-width="1.4"/>
<!-- the scrawl in red wax pencil -->
<g transform="rotate(-3.5 318 140)">
<g fill="#c9231f" font-family="'Special Elite', monospace">
<text x="318" y="98" font-size="24" text-anchor="middle" letter-spacing="1.4">OPEN THE DOOR</text>
<text x="318" y="196" font-size="82" text-anchor="middle" letter-spacing="6">7419</text>
</g>
<path d="M 206 109 Q 270 115 330 110 T 428 105" stroke="#c9231f" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M 206 214 Q 250 222 286 222" stroke="#c9231f" stroke-width="5" fill="none" stroke-linecap="round"/>
<path d="M 258 230 Q 318 236 378 232 T 428 224" stroke="#c9231f" stroke-width="4" fill="none" stroke-linecap="round" opacity=".88"/>
<path d="M 208 184 Q 192 190 190 208" stroke="#c9231f" stroke-width="3.4" fill="none" stroke-linecap="round"/>
<path d="M 190 208 l 2.5 -10 M 190 208 l 10 -3" stroke="#c9231f" stroke-width="3.4" fill="none" stroke-linecap="round"/>
</g>
<rect x="14" y="14" width="472" height="346" fill="url(#phVig)"/>
<rect x="14" y="14" width="472" height="346" fill="none" stroke="#4a3626" stroke-opacity=".4" stroke-width="1.5"/>
<text x="22" y="386" font-family="'Special Elite', monospace" font-size="13.5" fill="#4a3626" letter-spacing=".5">PLATE IV · “The Watcher” · developed 13 sec</text>
<text x="478" y="386" font-family="'Special Elite', monospace" font-size="13.5" fill="#4a3626" text-anchor="end">— M.</text>
</svg>`;
}
/** The reveal block shared by the timer's expose sequence and the developed-plate close-up. */
export function developedStageHTML({ keepButton = true } = {}) {
  return `
<div class="develop-stage">
<div class="develop-frame">${developedPhotoSVG()}</div>
<p class="develop-caption">Red ink vanishes under a red lamp — but the plate remembers everything. On the wall, in a hand not yours: <b>OPEN THE DOOR — 7 4 1 9</b>.<span class="ghost-note">The door in the photograph is open. You do not remember it being open.</span></p>
${keepButton ? '<button class="btn-brass btn-keep" type="button">Keep the plate</button>' : ''}
</div>`;
}
/** Wire the "Keep the plate" button of a develop stage to close its overlay. */
export function wireDevelopStage(body, api, game) {
  const keep = body.querySelector('.btn-keep');
  if (keep) {
    keep.addEventListener('click', () => {
      game.audio.pickup();
      api.close();
      game.say(SAY.developed);
    });
  }
}
/** Overlay builder: inspect the exposed plate from the pocket. */
export function plateExposedView(game) {
  return {
    title: 'Plate IV',
    sub: 'An exposed glass plate in its paper sleeve. The warning is underlined twice.',
    panelClass: 'panel-plate',
    html: `
<div class="plate-view">
<div class="plate-art">${exposedPlateSVG()}</div>
<p class="plate-caption">Something pale sleeps under the glass. It will stay asleep until the enlarger wakes it — <b>in the developer, at the right exposure</b>.</p>
</div>`,
  };
}
/** Overlay builder: look again at what the developed plate remembers. */
export function developedView(game) {
  return {
    title: 'Plate IV — Developed',
    sub: 'What the plate remembers.',
    panelClass: 'panel-plate',
    html: developedStageHTML({ keepButton: false }),
    onMount(body) {
      body.querySelector('.develop-caption')?.classList.add('show');
    },
  };
}