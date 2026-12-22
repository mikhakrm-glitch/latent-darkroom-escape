// The three locks of the darkroom and the rules that open them.
// Every answer is earned inside the room: the street seen through the obscura, the
// circled exposure on the test strip, and what only the developed plate remembers.
export const CABINET_CODE = '612';
export const EXPOSURE_SECONDS = 13;
export const TIMER_MAX = 20;
export const DOOR_CODE = '7419';
export const DIAL_WHEELS = 3;
/** True when the three brass windows of the plate cabinet show its combination. */
export function checkCabinet(digits) {
  return digits.join('') === CABINET_CODE;
}
/** Judge the enlarger timer against the exposure circled on the test strip. */
export function judgeExposure(seconds) {
  if (seconds < EXPOSURE_SECONDS) return { ok: false, verdict: 'under' };
  if (seconds > EXPOSURE_SECONDS) return { ok: false, verdict: 'over' };
  return { ok: true, verdict: 'perfect' };
}
/** True when the door keypad has been fed the number the developed plate revealed. */
export function checkDoor(entry) {
  return entry === DOOR_CODE;
}
/** Angle in degrees of the timer pointer for a value from 0 to TIMER_MAX (0 sits at 7:30, sweeping clockwise). */
export function timerAngle(seconds) {
  return -135 + (seconds / TIMER_MAX) * 270;
}