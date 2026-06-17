let audioContext: AudioContext | null = null;
let lastPlayedAt = 0;
const MIN_INTERVAL_MS = 1500;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') {
    return null;
  }
  const AudioContextCtor =
    window.AudioContext ??
    (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioContextCtor) {
    return null;
  }
  if (!audioContext) {
    audioContext = new AudioContextCtor();
  }
  return audioContext;
}

export function primeNotificationSound(): void {
  const context = getAudioContext();
  if (context && context.state === 'suspended') {
    void context.resume();
  }
}

export function playNotificationSound(): void {
  const now = Date.now();
  if (now - lastPlayedAt < MIN_INTERVAL_MS) {
    return;
  }
  const context = getAudioContext();
  if (!context) {
    return;
  }
  if (context.state === 'suspended') {
    void context.resume();
  }
  lastPlayedAt = now;

  const startedAt = context.currentTime;
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.connect(gain);
  gain.connect(context.destination);

  oscillator.type = 'sine';
  oscillator.frequency.setValueAtTime(880, startedAt);
  oscillator.frequency.exponentialRampToValueAtTime(1320, startedAt + 0.09);

  gain.gain.setValueAtTime(0.0001, startedAt);
  gain.gain.exponentialRampToValueAtTime(0.16, startedAt + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, startedAt + 0.32);

  oscillator.start(startedAt);
  oscillator.stop(startedAt + 0.34);
}
