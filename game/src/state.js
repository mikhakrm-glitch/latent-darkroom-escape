// The single source of truth for the room: what has been found, what is open, what is still dark.
// Every action here validates against puzzles.js and announces itself through onChange listeners.
import { checkCabinet, judgeExposure, checkDoor, DIAL_WHEELS, TIMER_MAX } from './puzzles.js';
const listeners = new Set();
/** Subscribe to state changes. Returns an unsubscribe function. */
export function onChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
function emit(type, detail) {
  for (const fn of [...listeners]) fn(type, detail);
}
export const state = {
  started: false,
  ended: false,
  startedAt: 0,
  projectionInverted: false,
  cabinetUnlocked: false,
  dialDigits: new Array(DIAL_WHEELS).fill(0),
  plateTaken: false,
  plateInTray: false,
  plateDeveloped: false,
  timerSeconds: 0,
  keypadEntry: '',
  keypadSolved: false,
  inventory: [],
  hintsUsed: 0,
  lastProgressAt: 0,
};
/** The chapter of the puzzle the player is standing in, used for hints. */
export function phase() {
  if (state.ended) return 'ended';
  if (state.plateDeveloped) return 'door';
  if (state.plateTaken) return 'develop';
  if (state.cabinetUnlocked) return 'take-plate';
  if (state.projectionInverted) return 'open-cabinet';
  return 'find-number';
}
function markProgress() {
  state.lastProgressAt = performance.now();
  emit('progress');
}
export function begin() {
  state.started = true;
  state.startedAt = performance.now();
  state.lastProgressAt = performance.now();
  emit('begin');
}
/** Turn the obscura's lens; the street flips right-side up. */
export function flipProjection() {
  if (state.projectionInverted) return false;
  state.projectionInverted = true;
  markProgress();
  emit('projection');
  return true;
}
export function turnWheel(index, delta) {
  state.dialDigits[index] = (state.dialDigits[index] + delta + 10) % 10;
  emit('dial');
}
export function setWheel(index, value) {
  state.dialDigits[index] = ((value % 10) + 10) % 10;
  emit('dial');
}
/** Try the plate cabinet's three-window dial. */
export function tryCabinet() {
  if (state.cabinetUnlocked) return true;
  if (!checkCabinet(state.dialDigits)) {
    emit('dial-fail');
    return false;
  }
  state.cabinetUnlocked = true;
  markProgress();
  emit('cabinet');
  return true;
}
/** Pocket Plate IV from the open cabinet. */
export function takePlate() {
  if (!state.cabinetUnlocked || state.plateTaken) return false;
  state.plateTaken = true;
  state.inventory.push('plate-exposed');
  markProgress();
  emit('inventory', { added: 'plate-exposed' });
  return true;
}
export function hasItem(id) {
  return state.inventory.includes(id);
}
/** Slide the plate into the developer. */
export function putPlateInTray() {
  if (!state.plateTaken || state.plateInTray || state.plateDeveloped) return false;
  state.plateInTray = true;
  markProgress();
  emit('tray');
  return true;
}
export function setTimer(seconds) {
  state.timerSeconds = Math.max(0, Math.min(TIMER_MAX, Math.round(seconds)));
  emit('timer');
}
/** Fire the enlarger. Only the circled exposure develops the image. */
export function expose() {
  if (state.plateDeveloped) return { ok: false, verdict: 'done' };
  if (!state.plateInTray) {
    emit('expose-fail', { verdict: 'no-plate' });
    return { ok: false, verdict: 'no-plate' };
  }
  const result = judgeExposure(state.timerSeconds);
  if (!result.ok) {
    emit('expose-fail', result);
    return result;
  }
  state.plateDeveloped = true;
  state.plateInTray = false;
  const at = state.inventory.indexOf('plate-exposed');
  if (at >= 0) state.inventory[at] = 'plate-developed';
  markProgress();
  emit('inventory', { swapped: 'plate-developed' });
  emit('developed');
  return result;
}
/** Append one digit to the door keypad. Returns 'full' once four digits stand entered. */
export function pressKeypad(digit) {
  if (state.keypadSolved || state.keypadEntry.length >= 4) return state.keypadEntry.length;
  state.keypadEntry += digit;
  emit('keypad');
  return state.keypadEntry.length;
}
export function backspaceKeypad() {
  if (state.keypadSolved) return;
  state.keypadEntry = state.keypadEntry.slice(0, -1);
  emit('keypad');
}
export function clearKeypad() {
  if (state.keypadSolved) return;
  state.keypadEntry = '';
  emit('keypad');
}
/** Test the four digits against the door. A wrong answer wipes the display. */
export function tryDoor() {
  if (state.keypadSolved) return true;
  if (!checkDoor(state.keypadEntry)) {
    state.keypadEntry = '';
    emit('keypad-fail');
    return false;
  }
  state.keypadSolved = true;
  state.ended = true;
  markProgress();
  emit('door');
  return true;
}
/** Used by the deterministic screenshot scenes to pose the room without playing it. */
export function pose(patch) {
  Object.assign(state, patch);
  if (patch.startedAt === undefined && state.started) state.startedAt = performance.now() - 7 * 60 * 1000;
  if (!state.lastProgressAt) state.lastProgressAt = performance.now();
  emit('pose');
}