// Plate IV in its sleeve and the developed photograph (assets/developed-photo.svg, preloaded at boot).
import { SAY } from '../story.js';

function exposedPlateSVG() {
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

// The developed photograph lives in assets/developed-photo.svg; fetch it once at boot so
// every close-up that shows it can build its markup synchronously.

let photoSvg = '<svg viewBox="0 0 500 400"></svg>';

export async function loadPlateArt() {
  try {
    const res = await fetch('./assets/developed-photo.svg');
    if (res.ok) photoSvg = await res.text();
  } catch {
    // Keep the empty frame: the sleeve still shows, the plate keeps its secret.
  }
}

function developedPhotoSVG() {
  return photoSvg;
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

/** Wire the "Keep the plate" button of a develop stage to pocket the print and step back. */

export function wireDevelopStage(body, api, game) {
  const keep = body.querySelector('.btn-keep');
  if (!keep) return;
  keep.addEventListener('click', () => {
    game.audio.pickup();
    api.close();
    game.say(SAY.developed);
  });
}

/** Overlay builder: inspect the exposed plate from the pocket. */

export function plateExposedView() {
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

export function developedView() {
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
