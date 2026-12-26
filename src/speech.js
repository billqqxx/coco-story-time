/**
 * Small wrappers around the browser's speech synthesis and recognition.
 * Every spoken turn gets a generation token so an old timeout can never stop
 * or advance a newer turn (a bug in the original single-file version).
 */

export function getSpeechCapabilities() {
  if (typeof window === "undefined") {
    return { tts: false, recognition: false, secure: false, media: false };
  }
  return {
    tts: "speechSynthesis" in window && "SpeechSynthesisUtterance" in window,
    recognition: Boolean(window.SpeechRecognition || window.webkitSpeechRecognition),
    secure: window.isSecureContext !== false,
    media: Boolean(navigator.mediaDevices && navigator.mediaDevices.getUserMedia),
  };
}

export function getEnglishVoices() {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return [];
  const voices = window.speechSynthesis.getVoices() || [];
  const english = voices.filter((voice) => /^en([-_]|$)/i.test(voice.lang || ""));
  return (english.length ? english : voices).slice().sort((a, b) => {
    const scoreA = voicePreferenceScore(a);
    const scoreB = voicePreferenceScore(b);
    if (scoreA !== scoreB) return scoreB - scoreA;
    const aUS = /^en[-_]US/i.test(a.lang || "");
    const bUS = /^en[-_]US/i.test(b.lang || "");
    if (aUS !== bUS) return aUS ? -1 : 1;
    return String(a.name).localeCompare(String(b.name));
  });
}

const FEMALE_VOICE_HINT = /\b(Samantha|Ava|Allison|Susan|Zira|Aria|Jenny|Karen|Moira|Tessa|Victoria|Fiona|Serena|Martha|Catherine|Emma|Michelle|Sonia|Libby|Maisie|Scarlett|Natasha|Google US English)\b/i;
const MALE_VOICE_HINT = /\b(Alex|Daniel|Fred|Tom|Aaron|Arthur|David|Guy|Ryan|Mark|George|Oliver|Thomas|Diego|Jorge|Rishi)\b/i;

function voicePreferenceScore(voice) {
  const name = String(voice?.name || "");
  let score = 0;
  if (FEMALE_VOICE_HINT.test(name)) score += 30;
  if (MALE_VOICE_HINT.test(name)) score -= 30;
  if (/Premium|Enhanced/i.test(name)) score += 25;
  else if (/Natural|Neural|Siri/i.test(name)) score += 12;
  if (/^en[-_]US/i.test(voice?.lang || "")) score += 6;
  if (/^en[-_]GB|^en[-_]AU/i.test(voice?.lang || "")) score += 2;
  return score;
}

function pickPreferredVoice(voices, voiceURI) {
  if (voiceURI) {
    const selected = voices.find((voice) => voice.voiceURI === voiceURI);
    if (selected) return selected;
  }
  return (
    voices.find((voice) => FEMALE_VOICE_HINT.test(voice.name) && !MALE_VOICE_HINT.test(voice.name)) ||
    voices.find((voice) => !MALE_VOICE_HINT.test(voice.name)) ||
    voices[0] ||
    null
  );
}

function estimateSpeechMs(text, rate) {
  const words = String(text || "").trim().split(/\s+/).filter(Boolean).length;
  const safeRate = Math.max(0.5, Number(rate) || 0.82);
  return Math.max(3000, Math.round((words * 560) / safeRate + 3000));
}

export class VoicePlayer {
  constructor({ getVoiceURI = () => "", getRate = () => 0.82 } = {}) {
    this.getVoiceURI = getVoiceURI;
    this.getRate = getRate;
    this.generation = 0;
    this.active = null;
    this.supported = typeof window !== "undefined" && "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  }

  unlock() {
    if (!this.supported) return;
    try {
      const warm = new window.SpeechSynthesisUtterance(" ");
      warm.volume = 0;
      window.speechSynthesis.speak(warm);
    } catch {
      // A real speak() call later will report unsupported/error as appropriate.
    }
  }

  /**
   * @returns {Promise<{status: "ended"|"cancelled"|"error"|"unsupported", token: number}>}
   */
  speak(text, { rate = null } = {}) {
    this.cancel();
    if (!this.supported || !String(text || "").trim()) {
      return Promise.resolve({ status: this.supported ? "ended" : "unsupported", token: this.generation });
    }
    const token = ++this.generation;
    const synth = window.speechSynthesis;
    return new Promise((resolve) => {
      let settled = false;
      let fallbackTimer = null;
      const active = {
        token,
        finish: (status, force = false) => {
          if (settled) return;
          if (!force && token !== this.generation) return;
          settled = true;
          clearTimeout(fallbackTimer);
          if (this.active === active) this.active = null;
          resolve({ status, token });
        },
      };
      this.active = active;
      const utterance = new window.SpeechSynthesisUtterance(String(text));
      const voices = getEnglishVoices();
      const voice = pickPreferredVoice(voices, this.getVoiceURI());
      const finalRate = Math.max(0.55, Math.min(1.1, Number(rate ?? this.getRate()) || 0.82));
      utterance.lang = voice?.lang || "en-US";
      utterance.rate = finalRate;
      utterance.pitch = 1.1;
      if (voice) utterance.voice = voice;
      utterance.onend = () => active.finish("ended");
      utterance.onerror = (event) => {
        const code = String(event?.error || "");
        active.finish(code === "canceled" || code === "interrupted" ? "cancelled" : "error");
      };
      try {
        // Some Safari versions stay paused after a cancel from the previous turn.
        if (synth.paused) synth.resume();
        synth.speak(utterance);
        fallbackTimer = setTimeout(() => active.finish("error"), estimateSpeechMs(text, finalRate));
      } catch {
        active.finish("error");
      }
    });
  }

  cancel() {
    const active = this.active;
    if (active) active.finish("cancelled", true);
    this.active = null;
    this.generation++;
    if (this.supported) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore browser cancellation errors.
      }
    }
  }
}

function uniqueStrings(items) {
  return [...new Set(items.map((item) => String(item || "").trim()).filter(Boolean))];
}

/**
 * Automatic "your turn" listener. It never starts itself; the story session
 * calls listen() only after Coco has finished a prompt and a tiny settle delay.
 */
export class SpeechListener {
  constructor() {
    this.Recognition = typeof window !== "undefined"
      ? window.SpeechRecognition || window.webkitSpeechRecognition || null
      : null;
    this.generation = 0;
    this.active = null;
  }

  get supported() {
    return Boolean(this.Recognition);
  }

  listen({ timeoutMs = 6200, lang = "en-US", onInterim = null } = {}) {
    this.cancel();
    if (!this.Recognition) {
      return Promise.resolve({ status: "unsupported", transcript: "", alternatives: [], error: "" });
    }
    const token = ++this.generation;
    return new Promise((resolve) => {
      let settled = false;
      let interim = "";
      let finalText = "";
      let alternatives = [];
      let timer = null;
      let rec = null;

      const finish = (result, { force = false, abort = false } = {}) => {
        if (settled) return;
        if (!force && token !== this.generation) return;
        settled = true;
        if (timer) clearTimeout(timer);
        if (this.active?.rec === rec) this.active = null;
        if (rec) {
          rec.onresult = null;
          rec.onerror = null;
          rec.onend = null;
          try {
            if (abort) rec.abort();
            else rec.stop();
          } catch {
            // Recognition may already have ended.
          }
        }
        resolve(result);
      };

      try {
        rec = new this.Recognition();
      } catch {
        resolve({ status: "error", transcript: "", alternatives: [], error: "start-failed" });
        return;
      }
      this.active = { rec, finish };
      rec.lang = lang;
      rec.continuous = false;
      rec.interimResults = true;
      rec.maxAlternatives = 3;

      rec.onresult = (event) => {
        if (token !== this.generation) return;
        let nextInterim = "";
        let nextFinal = "";
        const nextAlts = [];
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const result = event.results[i];
          const text = String(result?.[0]?.transcript || "").trim();
          if (!text) continue;
          if (result.isFinal) {
            nextFinal = `${nextFinal} ${text}`.trim();
            for (let j = 0; j < result.length; j++) nextAlts.push(String(result[j]?.transcript || "").trim());
          } else {
            nextInterim = `${nextInterim} ${text}`.trim();
          }
        }
        if (nextInterim) {
          interim = nextInterim;
          if (typeof onInterim === "function") onInterim(interim);
        }
        if (nextFinal) {
          finalText = `${finalText} ${nextFinal}`.trim();
          alternatives = uniqueStrings([...alternatives, ...nextAlts, ...nextFinal.split(/\s*[,;]\s*/)]);
          finish({
            status: "result",
            transcript: finalText,
            alternatives: uniqueStrings([finalText, ...alternatives]),
            error: "",
          });
        }
      };

      rec.onerror = (event) => {
        if (token !== this.generation) return;
        const code = String(event?.error || "error");
        if (code === "no-speech") {
          finish({ status: "timeout", transcript: interim, alternatives: uniqueStrings([interim]), error: code });
        } else {
          finish({ status: "error", transcript: interim, alternatives: uniqueStrings([interim]), error: code });
        }
      };

      rec.onend = () => {
        if (token !== this.generation || settled) return;
        const heard = finalText || interim;
        finish({
          status: heard ? "result" : "timeout",
          transcript: heard,
          alternatives: uniqueStrings([heard, ...alternatives]),
          error: "",
        });
      };

      timer = setTimeout(() => {
        const heard = finalText || interim;
        finish({
          status: heard ? "result" : "timeout",
          transcript: heard,
          alternatives: uniqueStrings([heard, ...alternatives]),
          error: "listen-timeout",
        });
      }, Math.max(2500, Number(timeoutMs) || 6200));

      try {
        rec.start();
      } catch (error) {
        finish({
          status: "error",
          transcript: "",
          alternatives: [],
          error: error?.name === "NotAllowedError" ? "not-allowed" : "start-failed",
        });
      }
    });
  }

  cancel() {
    if (this.active) this.active.finish({ status: "cancelled", transcript: "", alternatives: [], error: "" }, { force: true, abort: true });
    this.active = null;
    this.generation++;
  }
}

/** Optional tiny soft chime for an accepted spoken turn. No background music. */
export class SoundCues {
  constructor() {
    this.context = null;
  }

  unlock() {
    if (typeof window === "undefined") return;
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return;
    try {
      if (!this.context) this.context = new AudioCtor();
      if (this.context.state === "suspended") this.context.resume().catch(() => {});
    } catch {
      this.context = null;
    }
  }

  sparkle() {
    if (!this.context) return;
    try {
      const ctx = this.context;
      [659, 880].forEach((frequency, index) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const at = ctx.currentTime + index * 0.09;
        osc.type = "sine";
        osc.frequency.setValueAtTime(frequency, at);
        gain.gain.setValueAtTime(0.0001, at);
        gain.gain.exponentialRampToValueAtTime(0.05, at + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.28);
        osc.connect(gain).connect(ctx.destination);
        osc.start(at);
        osc.stop(at + 0.3);
      });
    } catch {
      // Sound effects are only a nicety.
    }
  }
}
