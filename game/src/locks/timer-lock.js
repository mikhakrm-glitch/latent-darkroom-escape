// Lock 2 — the enlarger's EXPOSE timer dial (13 seconds, then the plate surfaces).
import { TIMER_MAX, timerAngle } from '../puzzles.js';
import { SAY } from '../story.js';
import { developedStageHTML, wireDevelopStage } from './plate-view.js';
import { timerDialSVG } from '../art-assets.js';


export function timerLockView(game) {
  const { state } = game;
  let busy = state.plateDeveloped;
  let dragId = null;
  return {
    title: 'The Enlarger Timer',
    sub: 'Set the exposure in seconds, then pull EXPOSE. Only one exposure will do.',
    panelClass: 'panel-timer',
    html: `
<div class="timer-lock">
${timerDialSVG()}
<div class="timer-controls">
<button class="timer-nudge" type="button" data-step="-1" aria-label="One second less">−</button>
<button class="btn-expose" type="button" id="btn-expose">Expose</button>
<button class="timer-nudge" type="button" data-step="1" aria-label="One second more">+</button>
</div>
<p class="lock-msg"></p>
</div>
<div id="develop-slot" hidden>${developedStageHTML({ keepButton: true })}</div>`,
    onMount(body, api) {
      const svg = body.querySelector('#timer-svg');
      const pointer = body.querySelector('#tl-pointer');
      const num = body.querySelector('#tl-num');
      const lockEl = body.querySelector('.timer-lock');
      const slot = body.querySelector('#develop-slot');
      const still = document.body.classList.contains('shot');
      const paint = () => {
        const v = state.timerSeconds;
        pointer.setAttribute('transform', `rotate(${timerAngle(v)} 210 210)`);
        num.textContent = String(v);
        svg.setAttribute('aria-valuenow', String(v));
      };
      const setValue = (v) => {
        const next = Math.max(0, Math.min(TIMER_MAX, Math.round(v)));
        if (next === state.timerSeconds) return;
        game.setTimer(next);
        game.audio.dialTick();
        paint();
      };
      const valueFromEvent = (evt) => {
        const rect = svg.getBoundingClientRect();
        const dx = evt.clientX - (rect.left + rect.width / 2);
        const dy = evt.clientY - (rect.top + rect.height / 2);
        const ang = (Math.atan2(dx, -dy) * 180) / Math.PI;
        if (ang > 135) return TIMER_MAX;
        if (ang < -135) return 0;
        return Math.round((ang + 135) / 13.5);
      };
      svg.addEventListener('pointerdown', (event) => {
        if (busy) return;
        dragId = event.pointerId;
        try { svg.setPointerCapture(event.pointerId); } catch { /* mouse without capture */ }
        setValue(valueFromEvent(event));
      });
      svg.addEventListener('pointermove', (event) => {
        if (dragId !== event.pointerId || busy) return;
        setValue(valueFromEvent(event));
      });
      const endDrag = (event) => { if (dragId === event.pointerId) dragId = null; };
      svg.addEventListener('pointerup', endDrag);
      svg.addEventListener('pointercancel', endDrag);
      body.querySelectorAll('.timer-nudge').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (busy) return;
          setValue(state.timerSeconds + Number(btn.dataset.step));
        });
      });
      const showDeveloped = (animate) => {
        lockEl.hidden = true;
        slot.hidden = false;
        const frame = slot.querySelector('.develop-frame');
        const caption = slot.querySelector('.develop-caption');
        if (!animate || still) {
          caption.classList.add('show');
          return;
        }
        frame.classList.add('developing');
        setTimeout(() => {
          frame.classList.remove('developing');
          game.audio.bell();
          caption.classList.add('show');
        }, 2500);
      };
      const attempt = () => {
        if (busy) return;
        const res = game.expose();
        if (res.ok) {
          busy = true;
          api.msg('');
          game.audio.expose();
          showDeveloped(true);
          return;
        }
        game.audio.error();
        const text = res.verdict === 'no-plate'
          ? SAY.timerNoPlate
          : res.verdict === 'under'
            ? SAY.timerUnder
            : res.verdict === 'over'
              ? SAY.timerOver
              : 'The plate has already given up its ghost.';
        api.msg(text, 'bad');
        svg.classList.remove('shake');
        void svg.getBoundingClientRect();
        svg.classList.add('shake');
      };
      body.querySelector('#btn-expose').addEventListener('click', attempt);
      wireDevelopStage(body, api, game);
      paint();
      if (state.plateDeveloped) showDeveloped(false);
      return {
        keydown(event) {
          if (busy) return false;
          if (event.key === 'ArrowRight' || event.key === 'ArrowUp') { setValue(state.timerSeconds + 1); return true; }
          if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') { setValue(state.timerSeconds - 1); return true; }
          if (event.key === 'Enter') { attempt(); return true; }
          return false;
        },
      };
    },
  };
}