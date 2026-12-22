// Every sound in LATENT is synthesized live with Web Audio: room tone, brass, enlarger and an original music-box theme.
const midi = (n) => 440 * Math.pow(2, (n - 69) / 12);
export function createAudio() {
  let ctx = null;
  let master = null;
  let musicBus = null;
  let muted = false;
  let tone = null;
  let themeNodes = [];
  let themeTimer = null;
  let noiseCache = {};
  function ensure() {
    if (ctx) return ctx;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = muted ? 0 : 0.85;
      master.connect(ctx.destination);
      musicBus = ctx.createGain();
      musicBus.gain.value = 0.9;
      musicBus.connect(master);
    } catch {
      ctx = null;
    }
    return ctx;
  }
  function noiseBuffer(kind) {
    if (noiseCache[kind]) return noiseCache[kind];
    const len = Math.floor(ctx.sampleRate * 2);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i += 1) {
      const white = Math.random() * 2 - 1;
      if (kind === 'brown') {
        last = (last + 0.02 * white) / 1.02;
        data[i] = last * 3.2;
      } else {
        data[i] = white;
      }
    }
    noiseCache[kind] = buf;
    return buf;
  }
  /** A single shaped oscillator voice. */
  function voice({ freq, type = 'sine', at = 0, dur = 0.2, gain = 0.1, attack = 0.004, release = 0.12, slideTo = null, dest = null }) {
    if (!ensure()) return;
    const t0 = ctx.currentTime + at;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t0 + attack);
    g.gain.setValueAtTime(Math.max(0.0002, gain), t0 + Math.max(attack, dur - release));
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g).connect(dest || master);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }
  /** A shaped burst of filtered noise. */
  function burst({ at = 0, dur = 0.08, gain = 0.1, kind = 'white', filter = 'bandpass', freq = 1400, q = 1.2, sweepTo = null, dest = null }) {
    if (!ensure()) return;
    const t0 = ctx.currentTime + at;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer(kind);
    src.loop = true;
    const f = ctx.createBiquadFilter();
    f.type = filter;
    f.frequency.setValueAtTime(freq, t0);
    f.Q.value = q;
    if (sweepTo) f.frequency.exponentialRampToValueAtTime(Math.max(30, sweepTo), t0 + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t0 + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(f).connect(g).connect(dest || master);
    src.start(t0, Math.random() * 1.5);
    src.stop(t0 + dur + 0.05);
  }
  // ambience: the room tone and the lamp's hum
  function startRoomTone() {
    if (!ensure() || tone) return;
    const nodes = [];
    const hum = ctx.createGain();
    hum.gain.value = 0.0;
    hum.connect(master);
    hum.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 2.2);
    nodes.push(hum);
    // low airy rumble
    const air = ctx.createBufferSource();
    air.buffer = noiseBuffer('brown');
    air.loop = true;
    const airLp = ctx.createBiquadFilter();
    airLp.type = 'lowpass';
    airLp.frequency.value = 320;
    const airGain = ctx.createGain();
    airGain.gain.value = 0.12;
    air.connect(airLp).connect(airGain).connect(hum);
    air.start();
    nodes.push(air);
    // two drifting low sines
    for (const [freq, g] of [[55, 0.05], [55.6, 0.04]]) {
      const o = ctx.createOscillator();
      o.type = 'triangle';
      o.frequency.value = freq;
      const og = ctx.createGain();
      og.gain.value = g;
      o.connect(og).connect(hum);
      o.start();
      nodes.push(o);
    }
    // the safelight's electric hum, wavering very slightly
    const buzz = ctx.createOscillator();
    buzz.type = 'sawtooth';
    buzz.frequency.value = 100;
    const buzzBp = ctx.createBiquadFilter();
    buzzBp.type = 'bandpass';
    buzzBp.frequency.value = 260;
    buzzBp.Q.value = 2.2;
    const buzzGain = ctx.createGain();
    buzzGain.gain.value = 0.012;
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.27;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.006;
    lfo.connect(lfoGain).connect(buzzGain.gain);
    buzz.connect(buzzBp).connect(buzzGain).connect(hum);
    buzz.start();
    lfo.start();
    nodes.push(buzz, lfo);
    tone = { nodes, hum };
  }
  // brass and paper: small interface sounds
  function click() {
    burst({ dur: 0.035, gain: 0.085, freq: 2200, q: 2.5 });
    voice({ freq: 190, type: 'triangle', dur: 0.06, gain: 0.05, slideTo: 120 });
  }
  function hover() {
    burst({ dur: 0.02, gain: 0.03, freq: 3100, q: 3 });
  }
  function pickup() {
    voice({ freq: midi(74), type: 'sine', dur: 0.34, gain: 0.11 });
    voice({ freq: midi(81), type: 'sine', at: 0.085, dur: 0.4, gain: 0.08 });
    burst({ at: 0.02, dur: 0.14, gain: 0.05, freq: 1700, q: 0.8 });
  }
  function ratchet() {
    burst({ dur: 0.03, gain: 0.11, freq: 900, q: 4 });
    voice({ freq: 130, type: 'square', dur: 0.03, gain: 0.03, slideTo: 90 });
  }
  function dialTick() {
    burst({ dur: 0.025, gain: 0.09, freq: 1500, q: 5 });
  }
  function latch() {
    voice({ freq: 120, type: 'triangle', dur: 0.22, gain: 0.3, slideTo: 52 });
    burst({ at: 0.01, dur: 0.11, gain: 0.18, kind: 'brown', filter: 'lowpass', freq: 700 });
    voice({ freq: 420, type: 'square', at: 0.05, dur: 0.05, gain: 0.035 });
  }
  function error() {
    voice({ freq: 116, type: 'sawtooth', dur: 0.26, gain: 0.085, slideTo: 92 });
    voice({ freq: 110, type: 'square', at: 0.02, dur: 0.22, gain: 0.045 });
  }
  function flip() {
    burst({ dur: 0.5, gain: 0.06, freq: 500, sweepTo: 1900, q: 1.4 });
    voice({ freq: 180, type: 'triangle', dur: 0.16, gain: 0.1, slideTo: 90 });
    burst({ at: 0.36, dur: 0.09, gain: 0.14, freq: 850, q: 2.5 });
  }
  function expose() {
    if (!ensure()) return;
    const t0 = ctx.currentTime;
    // relay clack, then the lamp swelling
    voice({ freq: 240, type: 'square', dur: 0.04, gain: 0.08 });
    burst({ at: 0.02, dur: 0.1, gain: 0.14, freq: 900, q: 2 });
    const swell = ctx.createBufferSource();
    swell.buffer = noiseBuffer('white');
    swell.loop = true;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(600, t0 + 0.1);
    bp.frequency.exponentialRampToValueAtTime(2400, t0 + 2.0);
    bp.Q.value = 0.7;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0 + 0.1);
    g.gain.exponentialRampToValueAtTime(0.07, t0 + 1.2);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 2.7);
    swell.connect(bp).connect(g).connect(master);
    swell.start(t0 + 0.1);
    swell.stop(t0 + 2.9);
    voice({ freq: 100, type: 'sawtooth', at: 0.1, dur: 2.5, gain: 0.05, attack: 0.5, release: 0.9, slideTo: 200 });
  }
  function bell() {
    voice({ freq: midi(86), type: 'sine', dur: 1.6, gain: 0.12 });
    voice({ freq: midi(93), type: 'sine', dur: 1.2, gain: 0.05 });
    voice({ freq: midi(98), type: 'sine', dur: 0.6, gain: 0.025 });
  }
  function doorBolt() {
    voice({ freq: 96, type: 'triangle', dur: 0.45, gain: 0.36, slideTo: 40 });
    burst({ dur: 0.22, gain: 0.22, kind: 'brown', filter: 'lowpass', freq: 520 });
    voice({ freq: 300, type: 'square', at: 0.1, dur: 0.05, gain: 0.05 });
    burst({ at: 0.3, dur: 0.08, gain: 0.12, freq: 1200, q: 2 });
  }
  function creak() {
    if (!ensure()) return;
    const t0 = ctx.currentTime;
    const o = ctx.createOscillator();
    o.type = 'sawtooth';
    const g = ctx.createGain();
    const vib = ctx.createOscillator();
    vib.frequency.value = 17;
    const vibG = ctx.createGain();
    vibG.gain.value = 14;
    vib.connect(vibG).connect(o.frequency);
    o.frequency.setValueAtTime(210, t0);
    o.frequency.exponentialRampToValueAtTime(96, t0 + 1.0);
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = 620;
    f.Q.value = 6;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(0.07, t0 + 0.12);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.1);
    o.connect(f).connect(g).connect(master);
    o.start(t0);
    vib.start(t0);
    o.stop(t0 + 1.2);
    vib.stop(t0 + 1.2);
  }
  function drip() {
    voice({ freq: 900, type: 'sine', dur: 0.12, gain: 0.06, slideTo: 2100 });
  }
  // the music-box theme (original, in D minor)
  const THEME = [
    // [midi, beat, velocity, length in beats]
    [74, 0, 0.9, 1], [77, 1, 0.75, 1], [76, 2, 0.8, 1], [74, 3, 0.85, 1],
    [69, 4, 0.8, 2], [72, 6, 0.7, 1], [74, 7, 0.8, 1],
    [77, 8, 0.85, 1], [76, 9, 0.7, 1], [74, 10, 0.9, 3],
    // bass hand
    [50, 0, 0.55, 2], [57, 2, 0.45, 2], [53, 4, 0.5, 2], [50, 6, 0.45, 2],
    [58, 8, 0.5, 2], [57, 10, 0.45, 2], [50, 12, 0.55, 2],
  ];
  function playTheme(kind = 'title') {
    if (!ensure()) return;
    stopTheme();
    const beat = 0.66;
    const notes = kind === 'ending' ? THEME.concat([[77, 15, 0.8, 1], [76, 16, 0.7, 1], [74, 17, 0.85, 3]]) : THEME;
    const start = ctx.currentTime + 0.25;
    for (const [note, beatAt, vel, len] of notes) {
      const t = start + beatAt * beat;
      const f = midi(note);
      const isBass = note < 60;
      const dur = isBass ? 1.7 * beat * len + 0.5 : 1.15 * beat * len + 0.6;
      const gain = (isBass ? 0.075 : 0.105) * vel;
      const mk = (freq, type, g, d, delay) => {
        const o = ctx.createOscillator();
        o.type = type;
        o.frequency.value = freq;
        const gg = ctx.createGain();
        const t0 = t + delay;
        gg.gain.setValueAtTime(0.0001, t0);
        gg.gain.exponentialRampToValueAtTime(Math.max(0.0003, g), t0 + 0.022);
        gg.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
        o.connect(gg).connect(musicBus);
        o.start(t0);
        o.stop(t0 + d + 0.1);
        themeNodes.push(o);
      };
      mk(f, isBass ? 'triangle' : 'sine', gain, dur, 0);
      if (!isBass) mk(f * 2.003, 'sine', gain * 0.22, dur * 0.5, 0.004);
    }
    if (kind === 'title') {
      themeTimer = setTimeout(() => playTheme('loop'), (THEME[THEME.length - 1][1] + 5) * beat * 1000);
    }
  }
  function stopTheme() {
    if (themeTimer) { clearTimeout(themeTimer); themeTimer = null; }
    for (const o of themeNodes) { try { o.stop(); } catch { /* already stopped */ } }
    themeNodes = [];
  }
  return {
    unlock() {
      if (!ensure()) return;
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      startRoomTone();
    },
    setMuted(m) {
      muted = m;
      if (master) master.gain.setTargetAtTime(m ? 0 : 0.85, ctx.currentTime, 0.05);
    },
    isMuted() { return muted; },
    click, hover, pickup, ratchet, dialTick, latch, error, flip, expose, bell, doorBolt, creak, drip,
    playTheme, stopTheme,
  };
}