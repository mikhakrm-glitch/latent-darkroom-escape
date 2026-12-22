// Deterministic poses for the four submission screenshots (?shot=cover|projection|dial|
// timer|developed|keypad|open). Each one puts the real state, room and overlays into the
// exact frame the camera wants — nothing is drawn or edited afterwards.
import { pose } from './state.js';
import { EXPOSURE_SECONDS } from './puzzles.js';
const BASE = () => ({
  started: true,
  startedAt: performance.now() - 431000,
  lastProgressAt: performance.now(),
  hintsUsed: 1,
});
export function takeShot(name, game) {
  const base = BASE();
  switch (name) {
    case 'cover':
      pose({ ...base, projectionInverted: false, cabinetUnlocked: true, dialDigits: [6, 1, 2], plateTaken: true, inventory: ['plate-exposed'] });
      game.refresh();
      game.setCaption('The red lamp hums. Outside, the street hangs upside down on the wall.');
      break;
    case 'projection':
      pose({ ...base, projectionInverted: true, cabinetUnlocked: true, dialDigits: [6, 1, 2], plateTaken: true, inventory: ['plate-exposed'] });
      game.refresh();
      game.setCaption('Right-side up: MERCER & SON, Photographic Chemists — and over the door, No. 612.');
      game.openOverlay('projection');
      break;
    case 'dial':
      pose({ ...base, dialDigits: [6, 1, 2] });
      game.refresh();
      game.setCaption('Three brass windows: six, one, two.');
      game.openOverlay('dial');
      break;
    case 'timer':
      pose({ ...base, projectionInverted: true, cabinetUnlocked: true, dialDigits: [6, 1, 2], plateTaken: true, plateInTray: true, timerSeconds: EXPOSURE_SECONDS, inventory: ['plate-exposed'] });
      game.refresh();
      game.setCaption('Thirteen seconds — the exposure ringed in red.');
      game.openOverlay('timer');
      break;
    case 'developed':
      pose({ ...base, projectionInverted: true, cabinetUnlocked: true, dialDigits: [6, 1, 2], plateTaken: true, plateDeveloped: true, timerSeconds: EXPOSURE_SECONDS, inventory: ['plate-developed'] });
      game.refresh();
      game.setCaption('Only the plate remembers what red ink wrote on the wall.');
      game.openOverlay('developed');
      break;
    case 'keypad':
      pose({ ...base, projectionInverted: true, cabinetUnlocked: true, dialDigits: [6, 1, 2], plateTaken: true, plateDeveloped: true, inventory: ['plate-developed'], keypadEntry: '7419' });
      game.refresh();
      game.setCaption('Seven. Four. One. Nine.');
      game.openOverlay('keypad');
      break;
    case 'open':
      pose({ ...base, projectionInverted: true, cabinetUnlocked: true, dialDigits: [6, 1, 2], plateTaken: true, plateDeveloped: true, inventory: ['plate-developed'], keypadSolved: true, ended: true, keypadEntry: '7419' });
      game.refresh();
      document.body.classList.add('door-open');
      game.setCaption('The bolt draws back with a heavy clunk.');
      break;
    default:
      pose(base);
      game.refresh();
  }
}