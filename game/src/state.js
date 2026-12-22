// The single source of truth for the room; every action validates via puzzles.js and emits changes.
import { checkCabinet, judgeExposure, checkDoor, DIAL_WHEELS, TIMER_MAX } from './puzzles.js';

const listeners = new Set();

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
  pencilTaken: false,
  noteTaken: false,
  timerSeconds: 0,
  keypadEntry: '',
  keypadSolved: false,
  inventory: [],
  hintsUsed: 0,
  lastProgressAt: 0,
};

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

export function takePlate() {
  if (!state.cabinetUnlocked || state.plateTaken) return false;
  state.plateTaken = true;
  state.inventory.push('plate-exposed');
  markProgress();
  emit('inventory', { added: 'plate-exposed' });
  return true;
}

export function takePencil() {
  if (state.pencilTaken) return false;
  state.pencilTaken = true;
  state.inventory.push('wax-pencil');
  markProgress();
  emit('inventory', { added: 'wax-pencil' });
  return true;
}

export function takeNote() {
  if (state.noteTaken) return false;
  state.noteTaken = true;
  state.inventory.push('m-note');
  markProgress();
  emit('inventory', { added: 'm-note' });
  return true;
}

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

export function pose(patch) {
  Object.assign(state, patch);
  if (patch.startedAt === undefined && state.started) state.startedAt = performance.now() - 7 * 60 * 1000;
  if (!state.lastProgressAt) state.lastProgressAt = performance.now();
  emit('pose');
}