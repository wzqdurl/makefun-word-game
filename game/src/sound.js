// WORDMASH — tiny synthesised sounds, no audio files.
//
// Every sound is a short WebAudio oscillator blip, built at play time, so
// the game ships no audio assets and never fetches anything. The mute flag
// lives here and the M key (or the speaker button) flips it.

let audioContext = null;
let muted = false;

/** True while the game's sounds are muted. */
export function isMuted() {
  return muted;
}

/** Flip the mute flag and return the new state. */
export function toggleMute() {
  muted = !muted;
  return muted;
}

function getAudioContext() {
  try {
    if (audioContext === null) {
      const AudioContextClass = window.AudioContext ?? window.webkitAudioContext;
      if (!AudioContextClass) return null;
      audioContext = new AudioContextClass();
    }
    if (audioContext.state === 'suspended') audioContext.resume();
    return audioContext;
  } catch {
    // No audio device, or the browser refused an AudioContext: the game
    // plays on silently. Sound must never break a round.
    return null;
  }
}

/** Play one short tone: `frequency` in Hz, `durationMs` long, `type` of wave. */
function blip(frequency, durationMs, type = 'sine', volume = 0.12) {
  if (muted) return;
  try {
    const context = getAudioContext();
    if (context === null) return;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = type;
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(volume, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + durationMs / 1000);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + durationMs / 1000);
  } catch {
    // A sound that cannot play is skipped, never thrown.
  }
}

/** Two rising notes: the player mashed the real word. */
export function playExactSound() {
  blip(523.25, 120, 'triangle');
  window.setTimeout(() => blip(783.99, 180, 'triangle'), 110);
}

/** One warm note: a clever blend that is not the real word. */
export function playCleverSound() {
  blip(440, 140, 'sine');
}

/** A low buzz: a miss, or the clock running out. */
export function playMissSound() {
  blip(160, 220, 'sawtooth', 0.08);
}

/** A soft click: buttons and starting a round. */
export function playClickSound() {
  blip(660, 60, 'sine', 0.06);
}

/** A short tick for the last three seconds of the clock. */
export function playTickSound() {
  blip(880, 40, 'square', 0.04);
}
