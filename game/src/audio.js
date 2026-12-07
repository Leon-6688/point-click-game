// The Last Light of Gull Rock — every sound, made by the browser itself.
// No audio files: a WebAudio graph synthesises wind, clicks, chimes and the
// win arpeggio, so the game loads nothing over the network.
let ctx = null;
let windGain = null;
let muted = false;

function ensure() {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  // Wind: looped noise through a low filter, breathing slowly.
  const len = ctx.sampleRate * 2;
  const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  const noise = ctx.createBufferSource();
  noise.buffer = buffer;
  noise.loop = true;
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 420;
  windGain = ctx.createGain();
  windGain.gain.value = 0.05;
  noise.connect(filter).connect(windGain).connect(ctx.destination);
  noise.start();
  const lfo = ctx.createOscillator();
  lfo.frequency.value = 0.07;
  const lfoGain = ctx.createGain();
  lfoGain.gain.value = 0.025;
  lfo.connect(lfoGain).connect(windGain.gain);
  lfo.start();
  return ctx;
}

// A short tone: frequency, seconds, kind of wave, how loud.
function tone(freq, seconds, type = 'sine', volume = 0.12, when = 0) {
  if (!ctx || muted) return;
  const t = ctx.currentTime + when;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(volume, t + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + seconds);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + seconds + 0.05);
}

export const audio = {
  // Call on the first click: browsers only let sound start after a gesture.
  unlock() {
    const c = ensure();
    if (c && c.state === 'suspended') c.resume();
  },
  setMuted(value) {
    muted = value;
    if (windGain) windGain.gain.value = value ? 0 : 0.05;
  },
  isMuted() {
    return muted;
  },
  play(name) {
    ensure();
    if (!ctx || muted) return;
    switch (name) {
      case 'click': tone(660, 0.06, 'triangle', 0.06); break;
      case 'pickup': tone(523, 0.12, 'sine', 0.12); tone(784, 0.18, 'sine', 0.12, 0.09); break;
      case 'talk': tone(392, 0.1, 'triangle', 0.08); tone(494, 0.12, 'triangle', 0.08, 0.08); break;
      case 'door': tone(180, 0.35, 'sawtooth', 0.05); tone(120, 0.4, 'sawtooth', 0.05, 0.12); break;
      case 'creak': tone(90, 0.5, 'sawtooth', 0.07); tone(140, 0.4, 'sawtooth', 0.05, 0.15); break;
      case 'unlock': tone(330, 0.08, 'square', 0.06); tone(494, 0.08, 'square', 0.06, 0.08); tone(659, 0.16, 'square', 0.07, 0.16); break;
      case 'pour': tone(220, 0.5, 'sine', 0.05); tone(180, 0.5, 'sine', 0.04, 0.2); break;
      case 'win':
        [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.5, 'sine', 0.12, i * 0.13));
        break;
      case 'lose': tone(392, 0.6, 'sine', 0.1); tone(311, 0.9, 'sine', 0.1, 0.4); break;
      default: break;
    }
  },
};
