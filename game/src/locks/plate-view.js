// Plate IV in its sleeve and the developed photograph (assets/developed-photo.svg, preloaded at boot).
import { SAY } from '../story.js';
import { exposedPlateSVG, developedPhotoSVG } from '../art-assets.js';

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
