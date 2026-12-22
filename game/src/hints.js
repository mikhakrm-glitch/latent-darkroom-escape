// The hint lamp: it only wakes once the room has stalled (no progress for 45 seconds),
// then offers the current chapter's hints one nudge at a time.
import { HINTS, SAY } from './story.js';
const STALL_MS = 45000;
export function createHints(game) {
  const btn = document.getElementById('hintBtn');
  const toast = document.getElementById('hintToast');
  const label = btn.querySelector('.hint-label');
  let ready = false;
  let phaseSeen = null;
  let step = 0;
  let toastTimer = null;
  function hideToast() {
    toast.hidden = true;
    clearTimeout(toastTimer);
  }
  function sync() {
    const { state } = game;
    if (!state.started || state.ended) {
      btn.hidden = true;
      hideToast();
      return;
    }
    btn.hidden = false;
    const current = game.phase();
    if (current !== phaseSeen) {
      phaseSeen = current;
      step = 0;
      ready = false;
      hideToast();
    }
    if (!ready && performance.now() - state.lastProgressAt >= STALL_MS) {
      ready = true;
    }
    btn.classList.toggle('ready', ready);
    label.textContent = ready ? 'Ask the lamp' : 'Hint';
    btn.title = ready ? 'A hint is ready' : 'The lamp whispers once the room has stalled a while';
  }
  btn.addEventListener('click', () => {
    if (!ready) {
      game.say(SAY.hintWait);
      return;
    }
    const list = HINTS[game.phase()] || [];
    if (list.length === 0) return;
    const text = list[Math.min(step, list.length - 1)];
    step = Math.min(step + 1, list.length);
    game.state.hintsUsed += 1;
    game.state.lastProgressAt = performance.now();
    ready = false;
    game.audio.pickup();
    toast.innerHTML = `<span class="toast-kicker">A THOUGHT, SURFACING · HINT ${game.state.hintsUsed}</span>${text}`;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(hideToast, 16000);
    sync();
  });
  game.onChange((type) => {
    if (type === 'progress' || type === 'pose') hideToast();
    sync();
  });
  setInterval(sync, 500);
  sync();
  return { sync };
}