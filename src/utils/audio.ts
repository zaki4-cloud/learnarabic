/**
 * Audio synthesis and playback helper for Arabic pronunciation
 */

let activeAudioElement: HTMLAudioElement | null = null;
let activeUtterance: SpeechSynthesisUtterance | null = null;
let cachedVoices: SpeechSynthesisVoice[] = [];
let cachedEhAudioUrl: string | null = null;
let cachedDammaAudioUrl: string | null = null;
let cachedFathaAudioUrl: string | null = null;
let cachedKasraAudioUrl: string | null = null;
let sharedAudioContext: AudioContext | null = null;

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  cachedVoices = window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => {
    cachedVoices = window.speechSynthesis.getVoices();
  };
}

/**
 * Returns a shared AudioContext for volume boosting and acoustic synthesis
 */
function getSharedAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  try {
    if (!sharedAudioContext || sharedAudioContext.state === 'closed') {
      sharedAudioContext = new AudioCtx();
    }
    if (sharedAudioContext.state === 'suspended') {
      sharedAudioContext.resume().catch(() => {});
    }
    return sharedAudioContext;
  } catch {
    return null;
  }
}

/**
 * Amplifies an HTMLAudioElement's volume significantly using Web Audio API
 * with a GainNode (2.4x multiplier) and DynamicsCompressorNode to prevent clipping.
 */
function boostAudioElementVolume(audio: HTMLAudioElement, gainMultiplier = 2.4): void {
  audio.volume = 1.0;
  try {
    const ctx = getSharedAudioContext();
    if (!ctx) return;

    if (audio.src && audio.src.startsWith('http')) {
      audio.crossOrigin = 'anonymous';
    }

    const source = ctx.createMediaElementSource(audio);
    const gainNode = ctx.createGain();
    gainNode.gain.setValueAtTime(gainMultiplier, ctx.currentTime);

    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.setValueAtTime(-14, ctx.currentTime);
    compressor.knee.setValueAtTime(25, ctx.currentTime);
    compressor.ratio.setValueAtTime(10, ctx.currentTime);
    compressor.attack.setValueAtTime(0.003, ctx.currentTime);
    compressor.release.setValueAtTime(0.2, ctx.currentTime);

    source.connect(gainNode);
    gainNode.connect(compressor);
    compressor.connect(ctx.destination);
  } catch {
    // If Web Audio routing fails (e.g. cross-origin restrictions),
    // playback safely continues via direct browser audio output at volume 1.0
  }
}

/**
 * Generic acoustic formant vocal synthesis that builds a 16-bit PCM WAV in memory
 */
function createVowelWav(
  duration: number,
  f0Start: number,
  f0Drop: number,
  formants: { f: number; b: number; a: number }[]
): string {
  try {
    const sampleRate = 22050;
    const numSamples = Math.floor(sampleRate * duration);
    const dataSize = numSamples * 2;
    const buffer = new ArrayBuffer(44 + dataSize);
    const view = new DataView(buffer);

    const writeString = (offset: number, str: string) => {
      for (let i = 0; i < str.length; i++) {
        view.setUint8(offset + i, str.charCodeAt(i));
      }
    };

    writeString(0, 'RIFF');
    view.setUint32(4, 36 + dataSize, true);
    writeString(8, 'WAVE');
    writeString(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true); // PCM
    view.setUint16(22, 1, true); // Mono
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeString(36, 'data');
    view.setUint32(40, dataSize, true);

    let phase = 0;
    let tau = 0;
    const rawFloats = new Float32Array(numSamples);
    let peak = 0.001;

    for (let i = 0; i < numSamples; i++) {
      const t = i / sampleRate;
      const f0 = f0Start - (t / duration) * f0Drop;
      phase += f0 / sampleRate;
      tau += 1 / sampleRate;
      if (phase >= 1.0) {
        phase -= 1.0;
        tau = 0;
      }

      let sum = 0;
      for (let k = 0; k < formants.length; k++) {
        const { f, b, a } = formants[k];
        sum += Math.exp(-Math.PI * b * tau) * Math.sin(2 * Math.PI * f * tau) * a;
      }

      let env = 1.0;
      if (t < 0.035) {
        env = Math.sin((Math.PI / 2) * (t / 0.035));
      } else if (t > duration - 0.09) {
        const fade = (duration - t) / 0.09;
        env = Math.sin((Math.PI / 2) * fade);
      }

      const val = sum * env;
      rawFloats[i] = val;
      const abs = Math.abs(val);
      if (abs > peak) peak = abs;
    }

    const boostFactor = 0.98 / peak;
    for (let i = 0; i < numSamples; i++) {
      const sample = Math.max(-32767, Math.min(32767, Math.floor(rawFloats[i] * boostFactor * 32767)));
      view.setInt16(44 + i * 2, sample, true);
    }

    try {
      const blob = new Blob([buffer], { type: 'audio/wav' });
      return URL.createObjectURL(blob);
    } catch {
      let binary = '';
      const bytes = new Uint8Array(buffer);
      for (let i = 0; i < bytes.byteLength; i++) {
        binary += String.fromCharCode(bytes[i]);
      }
      return `data:audio/wav;base64,${btoa(binary)}`;
    }
  } catch {
    return '';
  }
}

/**
 * Synthesizes a dedicated, natural acoustic vocal vowel "-e" (Hebrew Segol / אֶ / [ɛ])
 */
function getEhAudioUrl(): string {
  if (cachedEhAudioUrl) return cachedEhAudioUrl;
  cachedEhAudioUrl = createVowelWav(0.35, 165, 13, [
    { f: 530, b: 75, a: 1.0 },
    { f: 1840, b: 110, a: 0.55 },
    { f: 2500, b: 140, a: 0.28 },
    { f: 3500, b: 200, a: 0.12 },
  ]);
  return cachedEhAudioUrl || '';
}

/**
 * Synthesizes a dedicated, natural acoustic vocal vowel [u] (Hebrew Kubutz / אוּ / Arabic Damma ضمة)
 */
function getDammaAudioUrl(): string {
  if (cachedDammaAudioUrl) return cachedDammaAudioUrl;
  cachedDammaAudioUrl = createVowelWav(0.42, 155, 12, [
    { f: 330, b: 65, a: 1.0 },
    { f: 820, b: 85, a: 0.65 },
    { f: 2250, b: 120, a: 0.22 },
    { f: 3300, b: 180, a: 0.08 },
  ]);
  return cachedDammaAudioUrl || '';
}

/**
 * Synthesizes a dedicated, natural acoustic vocal vowel [a] (Hebrew Patach / אַ / Arabic Fatha فتحة)
 */
function getFathaAudioUrl(): string {
  if (cachedFathaAudioUrl) return cachedFathaAudioUrl;
  cachedFathaAudioUrl = createVowelWav(0.38, 165, 14, [
    { f: 780, b: 90, a: 1.0 },
    { f: 1280, b: 100, a: 0.6 },
    { f: 2550, b: 140, a: 0.25 },
    { f: 3550, b: 200, a: 0.1 },
  ]);
  return cachedFathaAudioUrl || '';
}

/**
 * Synthesizes a dedicated, natural acoustic vocal vowel [i] (Hebrew Chiriq / אִי / Arabic Kasra كسرة)
 */
function getKasraAudioUrl(): string {
  if (cachedKasraAudioUrl) return cachedKasraAudioUrl;
  cachedKasraAudioUrl = createVowelWav(0.38, 165, 12, [
    { f: 290, b: 65, a: 1.0 },
    { f: 2280, b: 120, a: 0.65 },
    { f: 2950, b: 160, a: 0.25 },
    { f: 3600, b: 220, a: 0.1 },
  ]);
  return cachedKasraAudioUrl || '';
}

/**
 * Checks if the given text represents a Sukun mark or the "-e" (/ɛ/) phoneme.
 */
export function isEhPhoneme(text: string): boolean {
  if (!text) return false;
  const clean = text.replace(/[—_\s]/g, '');
  const stripped = clean.replace(/\u0640/g, ''); // strip Arabic tatweel / kashida
  return (
    stripped === 'ْ' ||
    stripped === 'ـْ' ||
    stripped === 'أْ' ||
    stripped === 'إْ' ||
    stripped.toLowerCase() === 'e' ||
    stripped.toLowerCase() === '-e' ||
    stripped.toLowerCase() === 'eh' ||
    stripped.toLowerCase() === '-eh' ||
    stripped === 'אֶ' ||
    stripped === 'סוּכּוּן' ||
    stripped === 'סוכון' ||
    stripped === 'سكون' ||
    stripped === 'סֻכּוּן'
  );
}

/**
 * Checks if the given text represents a Damma mark or the [u] phoneme.
 */
export function isDammaPhoneme(text: string): boolean {
  if (!text) return false;
  const clean = text.replace(/[—_\s]/g, '');
  const stripped = clean.replace(/\u0640/g, ''); // strip Arabic tatweel / kashida
  return (
    stripped === 'ُ' ||
    stripped === 'ـُ' ||
    stripped === 'أُ' ||
    stripped.includes('ضمة') ||
    stripped.includes('דמה') ||
    stripped.includes('דַֿמָּה') ||
    stripped.toLowerCase() === 'damma' ||
    stripped.toLowerCase() === 'u' ||
    stripped === 'אוּ'
  );
}

/**
 * Checks if the given text represents a Fatha mark or the [a] phoneme.
 */
export function isFathaPhoneme(text: string): boolean {
  if (!text) return false;
  const clean = text.replace(/[—_\s]/g, '');
  const stripped = clean.replace(/\u0640/g, '');
  return (
    stripped === 'َ' ||
    stripped === 'ـَ' ||
    stripped === 'أَ' ||
    stripped.includes('פתחה') ||
    stripped.includes('פַתְחָה') ||
    stripped.includes('فتحة') ||
    stripped.toLowerCase() === 'fatha' ||
    stripped.toLowerCase() === 'a'
  );
}

/**
 * Checks if the given text represents a Kasra mark or the [i] phoneme.
 */
export function isKasraPhoneme(text: string): boolean {
  if (!text) return false;
  const clean = text.replace(/[—_\s]/g, '');
  const stripped = clean.replace(/\u0640/g, '');
  return (
    stripped === 'ِ' ||
    stripped === 'ـِ' ||
    stripped === 'إِ' ||
    stripped.includes('כסרה') ||
    stripped.includes('כַּסְרָה') ||
    stripped.includes('קסרה') ||
    stripped.includes('كسرة') ||
    stripped.toLowerCase() === 'kasra' ||
    stripped.toLowerCase() === 'i'
  );
}

/**
 * Strips final vowels (I'rab case endings) from Arabic words
 * so words are pronounced in pause (Waqf) without final -un/-u/-a/-i,
 * and handles vocalization of isolated vowel marks.
 */
export function prepareArabicSpeechText(text: string, isWord = false): string {
  let clean = text.replace(/[—_]/g, '').trim();
  if (!clean) return '';

  // Isolated vowel marks: pronounce the phonetic vowel sound cleanly
  if (
    clean === 'ـَ' ||
    clean === 'َ' ||
    clean === 'פתחה' ||
    clean === 'פַתְחָה' ||
    clean === 'فتحة' ||
    clean.toLowerCase() === 'fatha'
  ) {
    return 'أَ';
  }
  if (
    clean === 'ـِ' ||
    clean === 'ِ' ||
    clean === 'כסרה' ||
    clean === 'כַּסְרָה' ||
    clean === 'קסרה' ||
    clean === 'كسرة' ||
    clean.toLowerCase() === 'kasra'
  ) {
    return 'إِ';
  }
  if (
    clean === 'ـُ' ||
    clean === 'ُ' ||
    clean === 'דמה' ||
    clean === 'דַֿמָּה' ||
    clean === 'דמא' ||
    clean === 'דַמָה' ||
    clean === 'ضمة' ||
    clean.toLowerCase() === 'damma'
  ) {
    return 'أُ';
  }
  if (
    clean === 'ـّ' ||
    clean === 'ّ' ||
    clean.toLowerCase() === 'shadda' ||
    clean === 'שַׁדָּה' ||
    clean === 'שדה'
  ) {
    return 'شَدَّة';
  }

  if (isWord) {
    // 1. Strip trailing Tanwin (ً, ٌ, ٍ) and trailing short vowels (َ, ُ, ِ, ْ)
    clean = clean.replace(/[\u064B\u064C\u064D\u064E\u064F\u0650\u0652]+$/, '');

    // 2. If ending in tanwin fath with alif (e.g. شُكْرًا or كِتَاباً), strip both tanwin and alif
    clean = clean.replace(/[\u064B]?ا$/, '');

    // 3. If word ends with Shadda + vowel (e.g. َّ, ُّ, ِّ), keep only the Shadda
    clean = clean.replace(/\u0651[\u064E\u064F\u0650]$/, '\u0651');

    // 4. Strip any remaining trailing short vowels
    clean = clean.replace(/[\u064B\u064C\u064D\u064E\u064F\u0650]+$/, '');

    // 5. Add Sukun to the final consonant for absolute Waqf (pause)
    const lastChar = clean[clean.length - 1];
    const isDiacritic = /[\u064B-\u0652]/.test(lastChar);
    if (!isDiacritic && !/[\s]/.test(lastChar)) {
      clean += '\u0652'; // Sukun (\u0652)
    }
  }

  return clean;
}

export const playArabicAudio = (
  text: string,
  customUrl?: string,
  onStart?: () => void,
  onEnd?: () => void,
  isWord = false
): (() => void) => {
  // Stop any currently playing audio element
  if (activeAudioElement) {
    activeAudioElement.pause();
    activeAudioElement.currentTime = 0;
    activeAudioElement = null;
  }

  // Stop any ongoing speech synthesis
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    }
  }

  // Pure vowel sound for Sukun / "-e": Play authentic acoustic vocal sound
  if (!isWord && isEhPhoneme(text)) {
    try {
      const ehUrl = getEhAudioUrl();
      if (ehUrl) {
        const audio = new Audio(ehUrl);
        boostAudioElementVolume(audio, 2.4);
        activeAudioElement = audio;

        if (onStart) onStart();

        audio.onended = () => {
          activeAudioElement = null;
          if (onEnd) onEnd();
        };

        audio.onerror = () => {
          activeAudioElement = null;
          if (onEnd) onEnd();
        };

        audio.play().catch(() => {
          activeAudioElement = null;
          if (onEnd) onEnd();
        });

        return () => {
          audio.pause();
          audio.currentTime = 0;
          activeAudioElement = null;
          if (onEnd) onEnd();
        };
      }
    } catch {
      // Fall through if Audio creation fails
    }
  }

  // Pure vowel sound for Damma / [u] ("אוּ"): Play authentic acoustic vocal sound
  if (!isWord && isDammaPhoneme(text)) {
    try {
      const dammaUrl = getDammaAudioUrl();
      if (dammaUrl) {
        const audio = new Audio(dammaUrl);
        boostAudioElementVolume(audio, 2.4);
        activeAudioElement = audio;

        if (onStart) onStart();

        audio.onended = () => {
          activeAudioElement = null;
          if (onEnd) onEnd();
        };

        audio.onerror = () => {
          activeAudioElement = null;
          if (onEnd) onEnd();
        };

        audio.play().catch(() => {
          activeAudioElement = null;
          if (onEnd) onEnd();
        });

        return () => {
          audio.pause();
          audio.currentTime = 0;
          activeAudioElement = null;
          if (onEnd) onEnd();
        };
      }
    } catch {
      // Fall through if Audio creation fails
    }
  }

  // Pure vowel sound for Fatha / [a] ("אַ"): Play authentic acoustic vocal sound
  if (!isWord && isFathaPhoneme(text)) {
    try {
      const fathaUrl = getFathaAudioUrl();
      if (fathaUrl) {
        const audio = new Audio(fathaUrl);
        boostAudioElementVolume(audio, 2.4);
        activeAudioElement = audio;

        if (onStart) onStart();

        audio.onended = () => {
          activeAudioElement = null;
          if (onEnd) onEnd();
        };

        audio.onerror = () => {
          activeAudioElement = null;
          if (onEnd) onEnd();
        };

        audio.play().catch(() => {
          activeAudioElement = null;
          if (onEnd) onEnd();
        });

        return () => {
          audio.pause();
          audio.currentTime = 0;
          activeAudioElement = null;
          if (onEnd) onEnd();
        };
      }
    } catch {
      // Fall through
    }
  }

  // Pure vowel sound for Kasra / [i] ("אִי"): Play authentic acoustic vocal sound
  if (!isWord && isKasraPhoneme(text)) {
    try {
      const kasraUrl = getKasraAudioUrl();
      if (kasraUrl) {
        const audio = new Audio(kasraUrl);
        boostAudioElementVolume(audio, 2.4);
        activeAudioElement = audio;

        if (onStart) onStart();

        audio.onended = () => {
          activeAudioElement = null;
          if (onEnd) onEnd();
        };

        audio.onerror = () => {
          activeAudioElement = null;
          if (onEnd) onEnd();
        };

        audio.play().catch(() => {
          activeAudioElement = null;
          if (onEnd) onEnd();
        });

        return () => {
          audio.pause();
          audio.currentTime = 0;
          activeAudioElement = null;
          if (onEnd) onEnd();
        };
      }
    } catch {
      // Fall through
    }
  }

  const processedText = prepareArabicSpeechText(text, isWord);

  // If a valid custom audio URL is provided, try playing it first with amplified volume
  if (customUrl && customUrl.trim() !== '' && !customUrl.startsWith('—')) {
    try {
      const audio = new Audio(customUrl);
      boostAudioElementVolume(audio, 2.4);
      activeAudioElement = audio;

      if (onStart) onStart();

      audio.onended = () => {
        activeAudioElement = null;
        if (onEnd) onEnd();
      };

      audio.onerror = () => {
        activeAudioElement = null;
        // Fallback to Web Speech API
        speakWithWebSpeech(processedText, onStart, onEnd);
      };

      audio.play().catch(() => {
        // Fallback to Web Speech API if play() fails (e.g. CORS or file missing)
        speakWithWebSpeech(processedText, onStart, onEnd);
      });

      return () => {
        audio.pause();
        audio.currentTime = 0;
        activeAudioElement = null;
        if (onEnd) onEnd();
      };
    } catch {
      speakWithWebSpeech(processedText, onStart, onEnd);
    }
  } else {
    // Speak with Web Speech API
    speakWithWebSpeech(processedText, onStart, onEnd);
  }

  return () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (onEnd) onEnd();
  };
};

function speakWithWebSpeech(
  text: string,
  onStart?: () => void,
  onEnd?: () => void
) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    if (onEnd) onEnd();
    return;
  }

  if (!text) {
    if (onEnd) onEnd();
    return;
  }

  const utterance = new SpeechSynthesisUtterance(text);
  activeUtterance = utterance; // Prevent garbage collection in Chromium

  utterance.lang = 'ar-SA';
  utterance.volume = 1.0;
  utterance.rate = 0.82; // Clear pacing for students
  utterance.pitch = 1.0;

  // Retrieve voices and pick Arabic voice
  const allVoices = window.speechSynthesis.getVoices();
  const voices = allVoices.length > 0 ? allVoices : cachedVoices;
  const arabicVoice = voices.find(
    (v) => v.lang.startsWith('ar') || v.name.toLowerCase().includes('arabic')
  );
  if (arabicVoice) {
    utterance.voice = arabicVoice;
  }

  utterance.onstart = () => {
    if (onStart) onStart();
  };

  utterance.onend = () => {
    activeUtterance = null;
    if (onEnd) onEnd();
  };

  utterance.onerror = () => {
    activeUtterance = null;
    if (onEnd) onEnd();
  };

  window.speechSynthesis.speak(utterance);
}
