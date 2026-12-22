// Close-up of the camera obscura: the street scene, upside down until the brass lever turns the lens.
import { streetSceneGroup } from '../room/part-obscura.js';

const NOTE_DOWN = 'The lens keeps the street upside down — rooftops at the bottom, cobbles at the top, and the shop sign folded over itself.';
const NOTE_UP = '<b>MERCER &amp; SON</b>, Photographic Chemists — and over the shop door, No. <b>612</b>.';

export function projectionView(game, opts = {}) {
  const { state } = game;
  let rightSide = state.projectionInverted;
  return {
    title: 'The Obscura',
    sub: 'A pinhole lens in a wooden box, throwing the street outside onto the canvas. Whatever it sees, it turns over.',
    panelClass: 'panel-projection',
    html: `
<div class="projection-view">
<div class="projection-frame">
<svg class="projection-big" id="proj-big" viewBox="${opts.fill ? '0 44 300 136' : '0 0 300 256'}" preserveAspectRatio="${opts.fill ? 'xMidYMid slice' : 'xMidYMid meet'}" role="img" aria-label="The street outside seen through the obscura lens">${streetSceneGroup('big', !rightSide)}</svg>
</div>
<div class="projection-bar">
<p class="projection-note" id="proj-note">${rightSide ? NOTE_UP : NOTE_DOWN}</p>
<button class="btn-brass btn-flip" id="proj-flip" type="button">${rightSide ? 'Look at it upside down' : 'Turn the brass lever'}</button>
</div>
</div>`,
    onMount(body) {
      const big = body.querySelector('#proj-big');
      const scene = big.querySelector('.proj-scene');
      const note = body.querySelector('#proj-note');
      const btn = body.querySelector('#proj-flip');
      btn.addEventListener('click', () => {
        if (!state.projectionInverted) {
          game.flipProjection();
          rightSide = true;
          scene.classList.remove('upside-down');
          game.audio.flip();
          note.innerHTML = NOTE_UP;
          btn.textContent = 'Look at it upside down';
          return;
        }
        rightSide = !rightSide;
        game.audio.flip();
        scene.classList.toggle('upside-down', !rightSide);
        note.innerHTML = rightSide ? NOTE_UP : NOTE_DOWN;
        btn.textContent = rightSide ? 'Look at it upside down' : 'Look at it right-side up';
      });
    },
  };
}