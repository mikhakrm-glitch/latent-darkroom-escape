// Static SVG artwork from game/assets, preloaded once at boot and injected inline.
const FILES = {
  room: 'room-defs.svg',
  developed: 'developed-photo.svg',
  exposed: 'exposed-plate.svg',
  timer: 'timer-dial.svg',
  note: 'note.svg',
  pencil: 'pencil.svg',
};
const strings = {};

export async function loadAssets() {
  await Promise.all(Object.entries(FILES).map(async ([key, name]) => {
    try {
      const res = await fetch('./assets/' + name);
      if (res.ok) strings[key] = await res.text();
    } catch {
      // A missing asset never stops play; callers handle empty strings.
    }
  }));
}

export const roomDefs = () => strings.room || '';
export const developedPhotoSVG = () => strings.developed || '';
export const exposedPlateSVG = () => strings.exposed || '';
export const timerDialSVG = () => strings.timer || '';
export const noteSVG = () => strings.note || '';
export const pencilSVG = () => strings.pencil || '';
