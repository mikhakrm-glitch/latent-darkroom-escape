// Captions, inspections and the hint ladder: the voice of the room.

export const INTRO = [
  'The door clicks shut behind you. The red lamp is burning. On the wall, the street outside hangs upside down.',
  'You do not remember applying for this job.',
];

export const SAY = {
  obscuraUp: 'Right-side up: MERCER & SON, Photographic Chemists — and over the shop door, No. 612.',
  apron: 'A darkroom apron, stiff with fixer. A stub of red wax pencil sits in its pocket. Red on red — you would never see it under this lamp.',
  pencilTaken: 'Red wax pencil, worn to a stub. Red on red — whoever wrote in the dark used a pencil like this.',
  apronEmpty: 'The apron hangs heavy on its hook. Its pocket is empty now, dusted with red wax shavings.',
  clock: 'Stopped at 3:33. Its key is missing — or it simply stopped to listen.',
  prints: 'Three prints of this room. One with the lamp lit. One with the door open. The third you leave alone.',
  bottles: 'D-76 developer, stop bath, hypo fixer. The fixer wears a hand-lettered label: DO NOT DRINK. — M.',
  lamp: 'The red lamp. It hums like something asleep.',
  door: 'Iron, riveted, light-trapped. The brass keypad beside it stays dead until it is fed four digits.',
  cabinetOpen: 'The cabinet hangs open. On the middle shelf, one plate — black as a closed eye.',
  plateTaken: 'PLATE IV. Cold, heavy, and dark as a closed eye. It goes into your pocket.',
  trayEmpty: 'Three trays: DEVELOP, STOP, FIX. The developer waits. You would need a plate first.',
  trayPut: 'You slide Plate IV into the developer. It sinks like a dropped coin. The image will not come until the enlarger has spoken.',
  trayWaiting: 'The plate rests in the developer, patient as a held breath. The enlarger’s timer is cold.',
  trayDone: 'The developer has gone cloudy. Whatever it held is already out and rinsed.',
  timerNoPlate: 'The enlarger warms, then thinks better of it. There is no plate in the developer.',
  timerUnder: 'Under-exposed: a grey nothing surfaces, then sinks again. The plate is still in the developer.',
  timerOver: 'Over-exposed: the image drowns in black. The plate is still in the developer, waiting for another try.',
  developed: 'Red ink vanishes under a red lamp — but the plate remembers everything. On the wall, in a hand not yours: OPEN THE DOOR. 7 4 1 9.',
  keypadWrong: 'Nothing. The little red light blinks once, slowly, like an eye.',
  doorOpens: 'The bolt draws back with a heavy clunk.',
  hintWait: 'Not yet. Even the dark needs a moment to settle.',
};

export const HINTS = {
  'find-number': [
    'The wall is showing you the street — only upside down. Find the little brass lever on the box that points at the canvas.',
    'Turn the lens until Mercer & Son reads right-side up. Then read the number over their shop door.',
    'Six, one, two. The cabinet’s three brass windows want 612.',
  ],
  'open-cabinet': [
    'MERCER & SON hangs right-side up now. Above the shop door: 612. Feed it to the cabinet’s three-window dial.',
  ],
  'take-plate': [
    'The cabinet is open. Something dark rests on the middle shelf — click it to pocket it.',
  ],
  'develop': [
    'The test strip above the trays has one exposure ringed in red: thirteen seconds.',
    'Click the DEVELOP tray with the plate, set the enlarger’s timer dial to 13, then pull EXPOSE.',
  ],
  'door': [
    'Only the plate remembers what red ink wrote on the wall: OPEN THE DOOR — 7 4 1 9. Type it into the brass keypad.',
  ],
};

export function formatClock(ms) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}
