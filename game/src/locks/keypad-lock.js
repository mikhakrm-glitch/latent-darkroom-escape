// Lock 3 — the brass keypad on the iron door. Four digits: the number the developed
// plate remembered from the wall, 7-4-1-9. A wrong entry wipes the display.
import { SAY } from '../story.js';
const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', 'OK'];
export function keypadLockView(game) {
  const { state } = game;
  let solved = state.keypadSolved;
  let checking = false;
  return {
    title: 'The Door Keypad',
    sub: 'Four digits, and the little red light will decide.',
    panelClass: 'panel-keypad',
    html: `
<div class="keypad-lock">
<div class="keypad-plate">
<div class="keypad-head">
<span class="keypad-brand">OBSCURA LOCK CO. · No. 6</span>
<span class="kp-led" id="kp-led"></span>
</div>
<div class="keypad-display" id="kp-display">
${[0, 1, 2, 3].map((i) => `<div class="kp-cell" data-cell="${i}"></div>`).join('')}
          </div>
          <div class="keypad-grid">
            ${KEYS.map((k) => `<button class="keypad-key ${k === 'C' ? 'aux' : ''} ${k === 'OK' ? 'ok aux' : ''}" type="button" data-key="${k}">${k}</button>`).join('')}
          </div>
          <div class="keypad-foot">FOUR DIGITS · THE LATCH HEARS THEM</div>
        </div>
        <p class="lock-msg"></p>
      </div>`,
onMount(body, api) {
const cells = [...body.querySelectorAll('.kp-cell')];
const led = body.querySelector('#kp-led');
const display = body.querySelector('#kp-display');
const keys = [...body.querySelectorAll('.keypad-key')];
const paint = () => {
const entry = state.keypadEntry;
cells.forEach((cell, i) => {
const ch = entry[i] || '';
if (cell.textContent !== ch) {
cell.textContent = ch;
cell.classList.remove('filled');
if (ch) {
void cell.offsetWidth;
cell.classList.add('filled');
}
}
});
};
const attempt = () => {
if (solved || checking) return;
if (state.keypadEntry.length < 4) {
api.msg('Four digits. The light is waiting for all of them.', 'bad');
game.audio.click();
return;
}
if (game.tryDoor()) {
solved = true;
game.audio.latch();
led.classList.add('green');
keys.forEach((k) => { k.disabled = true; });
api.msg('The bolt draws back.', 'good');
setTimeout(() => {
api.close();
game.doorOpens();
}, 1050);
} else {
game.audio.error();
led.classList.remove('green');
led.classList.add('red');
display.classList.remove('shake');
void display.offsetWidth;
display.classList.add('shake');
api.msg(SAY.keypadWrong, 'bad');
paint();
setTimeout(() => {
led.classList.remove('red');
paint();
}, 520);
}
};
const press = (key) => {
if (solved || checking) return;
if (key === 'C') {
game.clearKeypad();
game.audio.click();
api.msg('');
paint();
return;
}
if (key === 'OK') {
attempt();
return;
}
const len = game.pressKeypad(key);
game.audio.dialTick();
api.msg('');
paint();
if (len >= 4) {
checking = true;
setTimeout(() => {
checking = false;
attempt();
}, 320);
}
};
body.addEventListener('click', (event) => {
const key = event.target.closest('.keypad-key');
if (key) press(key.dataset.key);
});
paint();
if (solved) {
led.classList.add('green');
keys.forEach((k) => { k.disabled = true; });
}
return {
keydown(event) {
if (event.key >= '0' && event.key <= '9') { press(event.key); return true; }
if (event.key === 'Backspace' || event.key === 'Delete') {
if (!solved) { game.backspaceKeypad(); paint(); }
return true;
}
if (event.key === 'Enter') { attempt(); return true; }
return false;
},
};
},
};
}