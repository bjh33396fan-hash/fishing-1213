// ROLE: synthesized sound for GLASSLAKE — cast whoosh, splash, bite
// plink, reel clicks and the landed-fish chime, all WebAudio, no files.
let ctx = null;
let muted = false;

function ensure() {
  if (!ctx) {
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { ctx = null; }
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, dur, type = 'sine', gain = 0.12, slideTo = null, delay = 0) {
  if (muted) return;
  const ac = ensure();
  if (!ac) return;
  const t0 = ac.currentTime + delay;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  g.gain.setValueAtTime(gain, t0);
  g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(t0); osc.stop(t0 + dur + 0.02);
}

export function setMuted(m) { muted = m; }
export function isMuted() { return muted; }

export function playEvent(name) {
  if (name === 'cast') tone(700, 0.28, 'sine', 0.07, 180);
  else if (name === 'splash') { tone(320, 0.18, 'triangle', 0.1, 90); tone(520, 0.12, 'sine', 0.05, 160, 0.05); }
  else if (name === 'bite') { tone(1180, 0.12, 'square', 0.06); tone(1180, 0.12, 'square', 0.06, null, 0.16); }
  else if (name === 'hook') tone(440, 0.16, 'triangle', 0.12, 880);
  else if (name === 'reel') tone(1500, 0.04, 'square', 0.025);
  else if (name === 'landed') [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.22, 'triangle', 0.11, null, i * 0.09));
  else if (name === 'snapped') tone(900, 0.3, 'sawtooth', 0.08, 120);
  else if (name === 'missed') tone(300, 0.25, 'sine', 0.08, 170);
  else if (name === 'coin') { tone(1320, 0.1, 'square', 0.05); tone(1760, 0.16, 'square', 0.05, null, 0.08); }
  else if (name === 'click') tone(800, 0.06, 'sine', 0.05);
}
