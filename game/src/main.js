// LATENT — a darkroom escape. Boots the room, mirrors state into the DOM, routes hotspots, runs title and ending.
import { buildRoom } from './room/build-room.js';
import { seedDust, flyPickup, bindHoverTip } from './effects.js';
import { createAudio } from './audio.js';
import { createInventory } from './inventory.js';
import { createHints } from './hints.js';
import { mountOverlays, registerOverlay, isOverlayOpen } from './overlays.js';
import * as S from './state.js';
import { SAY, INTRO, formatClock } from './story.js';
import { timerAngle } from './puzzles.js';
import { projectionView } from './locks/projection-view.js';
import { testStripView } from './locks/teststrip-view.js';
import { dialLockView } from './locks/dial-lock.js';
import { timerLockView } from './locks/timer-lock.js';
import { keypadLockView } from './locks/keypad-lock.js';
import { plateExposedView, developedView, } from './locks/plate-view.js';
import { loadAssets } from './art-assets.js';
import { pencilView } from './locks/pencil-view.js';
import { noteView } from './locks/note-view.js';
import { takeShot } from './shots.js';
const $ = (id) => document.getElementById(id);
const audio = createAudio();
const state = S.state;
let sayTimer = null;
let openOverlayCtrl = null;
let hints = null;

function say(text, { hold = 5600 } = {}) {
  const el = $('caption');
  el.textContent = text;
  el.classList.add('show');
  clearTimeout(sayTimer);
  if (!document.body.classList.contains('shot')) {
    const ms = hold + text.length * 34;
    sayTimer = setTimeout(() => el.classList.remove('show'), ms);
  }
}

function refresh() {
  const room = $('room');
  room.classList.toggle('inverted', state.projectionInverted);
  room.classList.toggle('cabinet-open', state.cabinetUnlocked);
  room.classList.toggle('plate-taken', state.plateTaken);
  room.classList.toggle('plate-in-tray', state.plateInTray);
  room.classList.toggle('plate-developed', state.plateDeveloped);
  room.classList.toggle('pencil-taken', state.pencilTaken);
  room.classList.toggle('note-taken', state.noteTaken);
  room.classList.toggle('door-open', state.keypadSolved);
  const canvas = room.querySelector('#room-canvas .proj-scene');
  if (canvas) canvas.classList.toggle('upside-down', !state.projectionInverted);
  const pointer = room.querySelector('#room-timer-pointer');
  if (pointer) pointer.setAttribute('transform', `rotate(${timerAngle(state.timerSeconds)} 851 407)`);
  for (let i = 0; i < 3; i += 1) {
    const d = room.querySelector(`#room-dial-d${i + 1}`);
    if (d) d.textContent = String(state.dialDigits[i]);
  }
  for (let i = 0; i < 4; i += 1) {
    const c = room.querySelector(`#room-kp-d${i + 1}`);
    if (c) {
      const ch = state.keypadEntry[i];
      c.textContent = ch || '·';
      c.setAttribute('opacity', ch ? '0.95' : '0.28');
    }
  }
  const roomLed = room.querySelector('.kp-room-led');
  if (roomLed) {
    roomLed.classList.toggle('green', state.keypadSolved);
    roomLed.classList.toggle('amber', state.keypadEntry.length === 4 && !state.keypadSolved);
  }
  const obscuraLed = room.querySelector('#obscura-led');
  if (obscuraLed) obscuraLed.classList.toggle('green', state.projectionInverted);
}

function doorOpens() {
  if (document.body.classList.contains('door-open')) return;
  document.body.classList.add('door-open');
  audio.doorBolt();
  setTimeout(() => audio.creak(), 420);
  say(SAY.doorOpens, { hold: 1800 });
  setTimeout(showEnding, 2500);
}

function showEnding() {
  const el = $('ending');
  const elapsed = formatClock(performance.now() - (state.startedAt || performance.now()));
  $('endingStats').textContent = `TIME ${elapsed}  ·  HINTS ${state.hintsUsed}  ·  ONE PLATE DEVELOPED`;
  el.hidden = false;
  audio.stopTheme();
  audio.playTheme('ending');
}

function handleHot(id) {
  switch (id) {
    case 'obscura':
      audio.click();
      game.openOverlay('projection');
      break;
    case 'clock':
      audio.click();
      say(SAY.clock);
      break;
    case 'apron':
      if (!state.pencilTaken && S.takePencil()) {
        audio.pickup();
        say(SAY.pencilTaken);
        flyPickup('Red wax pencil', 1226, 425);
      } else {
        audio.click();
        say(SAY.apronEmpty);
      }
      break;
    case 'prints':
      audio.click();
      say(SAY.prints);
      break;
    case 'bottles':
      audio.click();
      say(SAY.bottles);
      break;
    case 'lamp':
      audio.click();
      say(SAY.lamp);
      break;
    case 'door':
      audio.click();
      say(SAY.door);
      break;
    case 'keypad':
      audio.click();
      game.openOverlay('keypad');
      break;
    case 'note':
      if (!state.noteTaken && S.takeNote()) {
        audio.pickup();
        say(SAY.noteTaken);
        flyPickup("M.'s note", 1007, 518);
      }
      break;
    case 'teststrip':
      audio.click();
      game.openOverlay('teststrip');
      break;
    case 'cabinet':
      audio.click();
      if (state.cabinetUnlocked) say(SAY.cabinetOpen);
      else game.openOverlay('dial');
      break;
    case 'plate':
      if (state.cabinetUnlocked && !state.plateTaken && S.takePlate()) {
        audio.pickup();
        say(SAY.plateTaken);
        flyPickup('Plate IV', 1043, 334);
      }
      break;
    case 'tray':
      if (state.plateDeveloped) {
        audio.click();
        say(SAY.trayDone);
      } else if (!state.plateTaken) {
        audio.click();
        say(SAY.trayEmpty);
      } else if (!state.plateInTray) {
        if (S.putPlateInTray()) {
          audio.click();
          audio.ratchet();
          say(SAY.trayPut);
        }
      } else {
        audio.click();
        say(SAY.trayWaiting);
        game.openOverlay('timer');
      }
      break;
    case 'timer':
      audio.click();
      game.openOverlay('timer');
      break;
    default:
      break;
  }
}

const game = {
  state,
  phase: S.phase,
  audio,
  say,
  refresh,
  onChange: S.onChange,
  openOverlay: (name, opts) => openOverlayCtrl.open(name, game, opts),
  doorOpens,
  setCaption: (text) => {
    clearTimeout(sayTimer);
    const el = $('caption');
    el.textContent = text;
    el.classList.add('show');
  },
  flipProjection: S.flipProjection,
  turnWheel: S.turnWheel,
  setWheel: S.setWheel,
  tryCabinet: S.tryCabinet,
  setTimer: S.setTimer,
  expose: S.expose,
  pressKeypad: S.pressKeypad,
  backspaceKeypad: S.backspaceKeypad,
  clearKeypad: S.clearKeypad,
  tryDoor: S.tryDoor,
};

function begin() {
  if (state.started) return;
  document.body.classList.add('playing');
  audio.unlock();
  audio.click();
  audio.playTheme('title');
  const card = $('titlecard');
  card.classList.add('leaving');
  setTimeout(() => { card.hidden = true; }, 950);
  S.begin();
  say(INTRO[0], { hold: 6500 });
  setTimeout(() => {
    if (state.started && !state.ended && !isOverlayOpen()) say(INTRO[1], { hold: 5000 });
  }, 7300);
  refresh();
  hints?.sync();
}

function fit() {
  const scale = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
  document.documentElement.style.setProperty('--scale', String(Math.max(0.3, scale)));
}
await loadAssets();
buildRoom($('room'));
seedDust($('room'));
openOverlayCtrl = mountOverlays($('overlay'));
registerOverlay('projection', projectionView);
registerOverlay('teststrip', testStripView);
registerOverlay('dial', dialLockView);
registerOverlay('timer', timerLockView);
registerOverlay('keypad', keypadLockView);
registerOverlay('plate-exposed', plateExposedView);
registerOverlay('developed', developedView);
registerOverlay('pencil', pencilView);
registerOverlay('note', noteView);
registerOverlay('help', () => ({
  title: 'How to Play',
  sub: 'One room. Three locks. One plate that remembers what the red lamp hides.',
  panelClass: 'panel-help',
  html: `
<ul class="help-list">
<li><span class="key">MOUSE</span><span>Click anything the room lights up — the canvas, the cabinet, the trays, the door. Hover to see what can be touched.</span></li>
<li><span class="key">STUCK?</span><span>The hint lamp at the lower right wakes once the room has stalled for a while. It never spoils anything before then.</span></li>
<li><span class="key">KEYS</span><span>Number keys type into dials and the keypad. Arrow keys turn dials. Esc steps back from a close-up.</span></li>
<li><span class="key">POCKETS</span><span>What you pick up waits along the bottom edge. Click an item there to look at it again.</span></li>
</ul>
<p class="help-note">Plays offline. Saves nothing. Ends when the door does.</p>`,
}));
createInventory(game);
hints = createHints(game);
S.onChange((type) => {
  refresh();
  if (type === 'projection') say(SAY.obscuraUp);
});

const roomEl = $('room');
roomEl.addEventListener('click', (event) => {
  if (!state.started || state.ended || isOverlayOpen()) return;
  const hot = event.target.closest?.('[data-hot]');
  if (hot) handleHot(hot.dataset.hot);
});
roomEl.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' && event.key !== ' ') return;
  const hot = event.target.closest?.('[data-hot]');
  if (!hot) return;
  event.preventDefault();
  if (!state.started || state.ended || isOverlayOpen()) return;
  handleHot(hot.dataset.hot);
});

bindHoverTip(roomEl, () => state.started && !state.ended && !isOverlayOpen());

let lastHover = 0;
roomEl.addEventListener('pointerover', (event) => {
  const hot = event.target.closest?.('[data-hot]');
  if (!hot || !state.started || isOverlayOpen()) return;
  const now = performance.now();
  if (now - lastHover > 110) {
    lastHover = now;
    audio.hover();
  }
});
$('btnBegin').addEventListener('click', begin);
$('btnSound').addEventListener('click', () => {
  audio.unlock();
  const mute = !audio.isMuted();
  audio.setMuted(mute);
  $('btnSound').classList.toggle('off', mute);
  $('btnSound').setAttribute('aria-pressed', String(!mute));
});
$('btnHelp').addEventListener('click', () => {
  if (!state.started) return;
  audio.click();
  game.openOverlay('help');
});
$('btnRestart').addEventListener('click', () => {
  audio.click();
  location.reload();
});
$('btnAgain').addEventListener('click', () => location.reload());
window.addEventListener('resize', fit);
fit();
refresh();

const shot = new URLSearchParams(location.search).get('shot');
if (shot) {
  document.body.classList.add('shot', 'playing');
  const card = $('titlecard');
  card.classList.add('leaving');
  card.hidden = true;
  takeShot(shot, game);
}