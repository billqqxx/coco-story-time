import test from "node:test";
import assert from "node:assert/strict";
import { SpeechListener, VoicePlayer, getSpeechCapabilities } from "../src/speech.js";

class FakeUtterance {
  constructor(text) {
    this.text = text;
    this.onend = null;
    this.onerror = null;
  }
}

const synth = {
  paused: false,
  getVoices: () => [{ voiceURI: "samantha", name: "Samantha", lang: "en-US" }],
  cancel() {},
  resume() {},
  speak(utterance) { spoken.push(utterance); },
};
const spoken = [];
globalThis.window = {
  isSecureContext: true,
  SpeechSynthesisUtterance: FakeUtterance,
  speechSynthesis: synth,
};

test("capabilities report TTS without claiming recognition support", () => {
  const caps = getSpeechCapabilities();
  assert.equal(caps.tts, true);
  assert.equal(caps.recognition, false);
  assert.equal(caps.secure, true);
});

test("a cancelled utterance's late onend/onerror cannot finish the new utterance", async () => {
  const player = new VoicePlayer({ getVoiceURI: () => "samantha", getRate: () => 0.84 });
  const first = player.speak("This is the first line.");
  const firstUtterance = spoken.at(-1);
  assert.equal(firstUtterance.text, "This is the first line.");
  const second = player.speak("This is the new line.");
  const secondUtterance = spoken.at(-1);
  assert.deepEqual(await first, { status: "cancelled", token: 2 });

  let secondSettled = false;
  second.then(() => { secondSettled = true; });
  // The old native callback arrives late. It must be ignored.
  firstUtterance.onend();
  firstUtterance.onerror({ error: "interrupted" });
  await Promise.resolve();
  assert.equal(secondSettled, false);

  secondUtterance.onend();
  const secondResult = await second;
  assert.equal(secondResult.status, "ended");
  assert.ok(secondResult.token > 2);
});

test("calling speak again cancels the previous turn cleanly", async () => {
  const player = new VoicePlayer();
  const first = player.speak("First.");
  const second = player.speak("Second.");
  assert.equal((await first).status, "cancelled");
  player.cancel();
  assert.equal((await second).status, "cancelled");
});

test("recognition returns final text and alternatives, and reports permission errors", async () => {
  const instances = [];
  class FakeRecognition {
    start() { instances.push(this); }
    stop() { this.stopped = true; }
    abort() { this.aborted = true; }
  }
  globalThis.window.SpeechRecognition = FakeRecognition;
  const listener = new SpeechListener();
  assert.equal(listener.supported, true);

  const good = listener.listen({ timeoutMs: 5000 });
  const rec = instances.at(-1);
  const result = [{ transcript: "doggy" }];
  result.isFinal = true;
  rec.onresult({ resultIndex: 0, results: [result] });
  const goodResult = await good;
  assert.equal(goodResult.status, "result");
  assert.equal(goodResult.transcript, "doggy");
  assert.deepEqual(goodResult.alternatives, ["doggy"]);
  assert.equal(rec.stopped, true);

  const denied = listener.listen({ timeoutMs: 5000 });
  instances.at(-1).onerror({ error: "not-allowed" });
  assert.equal((await denied).status, "error");
  assert.equal((await denied).error, "not-allowed");

  const cancelled = listener.listen({ timeoutMs: 5000 });
  listener.cancel();
  const cancelledResult = await cancelled;
  assert.equal(cancelledResult.status, "cancelled");
});

