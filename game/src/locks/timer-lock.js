// Lock 2 — the enlarger's EXPOSE timer dial. Thirteen seconds, as the circled test strip
// says; any other exposure gives a grey nothing or a drowned black, and the plate stays put.
import { TIMER_MAX, timerAngle } from '../puzzles.js';
import { SAY } from '../story.js';
import { developedStageHTML, wireDevelopStage } from './plate-view.js';
function dialMarkup() {
  let marks = '';
  for (let v = 0; v <= TIMER_MAX; v += 1) {
    const a = (timerAngle(v) * Math.PI) / 180;
    const major = v % 5 === 0;
    const r1 = major ? 130 : 141;
    const r2 = 156;
    marks += `<line x1="${(210 + Math.sin(a) * r1).toFixed(1)}" y1="${(210 - Math.cos(a) * r1).toFixed(1)}" x2="${(210 + Math.sin(a) * r2).toFixed(1)}" y2="${(210 - Math.cos(a) * r2).toFixed(1)}" stroke="#3a2412" stroke-width="${major ? 3 : 1.4}"/>`;
    if (major) {
      const rx = 210 + Math.sin(a) * 110;
      const ry = 210 - Math.cos(a) * 110 + 8.5;
      marks += `<text x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" font-family="'Special Elite', monospace" font-size="25" fill="#3a2412" text-anchor="middle">${v}</text>`;
    }
  }
  return marks;
}
export function timerLockView(game, opts = {}) {
  const { state } = game;
  let busy = state.plateDeveloped;
  let dragId = null;
  const start = state.timerSeconds;
  return {
    title: 'The Enlarger Timer',
    sub: 'Set the exposure in seconds, then pull EXPOSE. Only one exposure will do.',
    panelClass: 'panel-timer',
    html: `
<div class="timer-lock">
<svg class="timer-svg" id="timer-svg" viewBox="0 0 420 420" role="slider" tabindex="0" aria-valuemin="0" aria-valuemax="${TIMER_MAX}" aria-valuenow="${start}" aria-label="Exposure timer dial in seconds">
<defs>
<radialGradient id="tl-brass" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#ffeab8"/><stop offset=".45" stop-color="#d8a551"/><stop offset=".8" stop-color="#8a6028"/><stop offset="1" stop-color="#6b4a1e"/></radialGradient>
<radialGradient id="tl-face" cx=".5" cy=".42" r=".75"><stop offset="0" stop-color="#f8eed6"/><stop offset=".8" stop-color="#e6d2a8"/><stop offset="1" stop-color="#c4ab7c"/></radialGradient>
<radialGradient id="tl-knob" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff3d0"/><stop offset=".5" stop-color="#d9a650"/><stop offset="1" stop-color="#7c5423"/></radialGradient>
</defs>
<circle cx="210" cy="210" r="198" fill="#120909" opacity=".55"/>
<circle cx="210" cy="210" r="186" fill="url(#tl-brass)" stroke="#4a2e0e" stroke-width="3"/>
<circle cx="210" cy="210" r="166" fill="url(#tl-face)" stroke="#7a5a2a" stroke-width="2.5"/>
<path d="M 74 118 A 160 160 0 0 1 176 52" stroke="#fff" stroke-opacity=".3" stroke-width="7" fill="none" stroke-linecap="round"/>
${dialMarkup()}
<circle cx="210" cy="210" r="70" fill="#efe0c0" stroke="#7a5a2a" stroke-width="2.5"/>
<text id="tl-num" x="210" y="216" font-family="'Special Elite', monospace" font-size="58" fill="#2a170c" text-anchor="middle">${start}</text>
<text x="210" y="244" font-family="'Special Elite', monospace" font-size="12.5" fill="#6b4a26" text-anchor="middle" letter-spacing="2.5">SECONDS</text>
<g id="tl-pointer" transform="rotate(${timerAngle(start)} 210 210)">
<line x1="210" y1="64" x2="210" y2="136" stroke="#c22a1f" stroke-width="7" stroke-linecap="round"/>
<polygon points="210,153 200.5,136 219.5,136" fill="#c22a1f"/>
<circle cx="210" cy="66" r="19" fill="url(#tl-knob)" stroke="#5c3d15" stroke-width="2.5"/>
<circle cx="204" cy="60" r="5" fill="#fff0c8" opacity=".55"/>
</g>
<circle cx="210" cy="210" r="10" fill="url(#tl-knob)" stroke="#5c3d15" stroke-width="1.6"/>
</svg>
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
        if (!animate || still || opts.instant) {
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