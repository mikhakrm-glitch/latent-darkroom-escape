// Deterministic poses for the screenshots (?shot=cover|projection|dial|timer|developed|keypad|open).
import { pose } from './state.js';
import { EXPOSURE_SECONDS } from './puzzles.js';

const BASE = () => ({
  started: true,
  startedAt: performance.now() - 431000,
  lastProgressAt: performance.now(),
  hintsUsed: 1,
});

const POCKETED = { pencilTaken: true, noteTaken: true };
const PLATE_POCKET = { ...POCKETED, plateTaken: true, inventory: ['m-note', 'wax-pencil', 'plate-exposed'] };
const PLATE_DONE_POCKET = { ...POCKETED, plateTaken: true, plateDeveloped: true, inventory: ['m-note', 'wax-pencil', 'plate-developed'] };

export function takeShot(name, game) {
  const base = BASE();
  switch (name) {
    case 'cover':
      pose({ ...base, projectionInverted: false, cabinetUnlocked: true, dialDigits: [6, 1, 2], ...PLATE_POCKET });
      game.refresh();
      game.setCaption('The red lamp hums. Outside, the street hangs upside down on the wall.');
      break;
    case 'projection':
      pose({ ...base, projectionInverted: true, cabinetUnlocked: true, dialDigits: [6, 1, 2], ...PLATE_POCKET });
      game.refresh();
      game.setCaption('Right-side up: MERCER & SON, Photographic Chemists — and over the door, No. 612.');
      game.openOverlay('projection', { fill: true });
      break;
    case 'dial':
      pose({ ...base, dialDigits: [6, 1, 2] });
      game.refresh();
      game.setCaption('Three brass windows: six, one, two.');
      game.openOverlay('dial');
      break;
    case 'timer':
      pose({ ...base, projectionInverted: true, cabinetUnlocked: true, dialDigits: [6, 1, 2], plateInTray: true, timerSeconds: EXPOSURE_SECONDS, ...PLATE_POCKET });
      game.refresh();
      game.setCaption('Thirteen seconds — the exposure ringed in red.');
      game.openOverlay('timer');
      break;
    case 'developed':
      pose({ ...base, projectionInverted: true, cabinetUnlocked: true, dialDigits: [6, 1, 2], timerSeconds: EXPOSURE_SECONDS, ...PLATE_DONE_POCKET });
      game.refresh();
      game.setCaption('Only the plate remembers what red ink wrote on the wall.');
      game.openOverlay('developed', { fill: true });
      break;
    case 'keypad':
      pose({ ...base, projectionInverted: true, cabinetUnlocked: true, dialDigits: [6, 1, 2], ...PLATE_DONE_POCKET, keypadEntry: '7419' });
      game.refresh();
      game.setCaption('Seven. Four. One. Nine.');
      game.openOverlay('keypad', { fill: true });
      break;
    case 'pencil':
      pose({ ...base, ...POCKETED, inventory: ['wax-pencil'] });
      game.refresh();
      game.setCaption('Red wax on red light is all but invisible. Only the plate would remember.');
      game.openOverlay('pencil');
      break;
    case 'open':
      pose({ ...base, projectionInverted: true, cabinetUnlocked: true, dialDigits: [6, 1, 2], ...PLATE_DONE_POCKET, keypadSolved: true, ended: true, keypadEntry: '7419' });
      game.refresh();
      document.body.classList.add('door-open');
      game.setCaption('The bolt draws back with a heavy clunk.');
      break;
    default:
      pose(base);
      game.refresh();
  }
}