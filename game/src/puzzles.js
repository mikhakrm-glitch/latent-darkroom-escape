// The three locks' rules: 612 cabinet dial, 13 s exposure, 7419 door keypad.
export const CABINET_CODE = '612';
export const EXPOSURE_SECONDS = 13;
export const TIMER_MAX = 20;
export const DOOR_CODE = '7419';
export const DIAL_WHEELS = 3;
export function checkCabinet(digits) {
  return digits.join('') === CABINET_CODE;
}
export function judgeExposure(seconds) {
  if (seconds < EXPOSURE_SECONDS) return { ok: false, verdict: 'under' };
  if (seconds > EXPOSURE_SECONDS) return { ok: false, verdict: 'over' };
  return { ok: true, verdict: 'perfect' };
}
export function checkDoor(entry) {
  return entry === DOOR_CODE;
}
export function timerAngle(seconds) {
  return -135 + (seconds / TIMER_MAX) * 270;
}