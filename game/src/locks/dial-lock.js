// Lock 1 — the plate cabinet's three-window brass dial. Six, one, two: the number above
// the shop door across the street, once the obscura has turned the street right-side up.
import { SAY } from '../story.js';
export function dialLockView(game) {
  const { state } = game;
  let selected = 0;
  let done = state.cabinetUnlocked;
  let won = false;
  const wheelsHtml = [0, 1, 2].map((i) => `
<div class="wheel ${i === 0 ? 'selected' : ''}" data-wheel="${i}">
<button class="wheel-step up" type="button" data-dir="1" aria-label="Raise digit ${i + 1}">▲</button>
<div class="wheel-window" data-select="${i}"><span class="wheel-digit" id="wheel-digit-${i}">${state.dialDigits[i]}</span></div>
<button class="wheel-step down" type="button" data-dir="-1" aria-label="Lower digit ${i + 1}">▼</button>
</div>`).join('');
  return {
    title: 'The Plate Cabinet',
    sub: 'Three brass windows and a knurled dial. Set the number the street outside gave you.',
    panelClass: 'panel-dial',
    html: `
<div class="dial-lock">
<div class="dial-lock-plate">
<div class="dial-wheels">${wheelsHtml}</div>
</div>
<div class="dial-footer">
<button class="btn-brass dial-try" type="button" id="dial-try">${done ? 'Unlocked' : 'Try the dial'}</button>
</div>
<p class="lock-msg"></p>
</div>`,
    onMount(body, api) {
      const digits = [...body.querySelectorAll('.wheel-digit')];
      const wheels = [...body.querySelectorAll('.wheel')];
      const plate = body.querySelector('.dial-lock-plate');
      const tryBtn = body.querySelector('#dial-try');
      if (done) tryBtn.disabled = true;
      const paint = (animate) => {
        digits.forEach((el, i) => {
          el.textContent = state.dialDigits[i];
          if (animate && i === selected) {
            el.classList.remove('rolling');
            void el.offsetWidth;
            el.classList.add('rolling');
          }
        });
        wheels.forEach((w, i) => w.classList.toggle('selected', i === selected));
      };
      const nudge = (index, delta) => {
        if (done) return;
        selected = index;
        game.turnWheel(index, delta);
        game.audio.dialTick();
        paint(true);
      };
      const setDigit = (index, value) => {
        if (done) return;
        selected = index;
        game.setWheel(index, value);
        game.audio.dialTick();
        paint(true);
      };
      const attempt = () => {
        if (done || won) return;
        if (game.tryCabinet()) {
          won = true;
          done = true;
          game.audio.latch();
          tryBtn.disabled = true;
          tryBtn.textContent = 'Unlocked';
          api.msg('The latch gives.', 'good');
          plate.classList.add('unlocked');
          setTimeout(() => {
            api.close();
            game.say(SAY.cabinetOpen);
          }, 1150);
        } else {
          game.audio.error();
          plate.classList.remove('shake');
          void plate.offsetWidth;
          plate.classList.add('shake');
          api.msg('Nothing gives. The three windows stare back.', 'bad');
        }
      };
      body.addEventListener('click', (event) => {
        const step = event.target.closest('.wheel-step');
        if (step) {
          const index = Number(step.closest('.wheel').dataset.wheel);
          nudge(index, Number(step.dataset.dir));
          return;
        }
        const win = event.target.closest('.wheel-window');
        if (win) {
          selected = Number(win.dataset.select);
          paint(false);
        }
      });
      body.querySelector('#dial-try').addEventListener('click', attempt);
      paint(false);
      return {
        keydown(event) {
          if (event.key >= '0' && event.key <= '9') {
            setDigit(selected, Number(event.key));
            if (selected < 2) {
              selected += 1;
              paint(false);
            }
            return true;
          }
          if (event.key === 'ArrowUp') { nudge(selected, 1); return true; }
          if (event.key === 'ArrowDown') { nudge(selected, -1); return true; }
          if (event.key === 'ArrowLeft') { selected = Math.max(0, selected - 1); paint(false); return true; }
          if (event.key === 'ArrowRight') { selected = Math.min(2, selected + 1); paint(false); return true; }
          if (event.key === 'Enter') { attempt(); return true; }
          return false;
        },
      };
    },
  };
}