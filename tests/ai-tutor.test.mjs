import test from "node:test";
import assert from "node:assert/strict";
import {
  TutorAI,
  chatCompletionsUrl,
  extractTutorReply,
  isUnsafeText,
  parseModelContent,
  validateTutorReply,
} from "../src/ai-tutor.js";
import { buildStory } from "../src/story-engine.js";
import { buildPictureBook } from "../src/picture-books.js";

const story = buildStory({ themeDay: 1 });
const scene = story.scenes[1];

function okResponse(content) {
  return {
    ok: true,
    status: 200,
    async json() {
      return { choices: [{ message: { content } }] };
    },
  };
}

test("Chat Completions URL accepts a base URL or a full endpoint", () => {
  assert.equal(chatCompletionsUrl("https://api.example.com/v1/"), "https://api.example.com/v1/chat/completions");
  assert.equal(chatCompletionsUrl("https://api.example.com/v1/chat/completions"), "https://api.example.com/v1/chat/completions");
  assert.equal(chatCompletionsUrl(""), "");
});

test("model JSON is parsed with or without a code fence", () => {
  assert.deepEqual(parseModelContent("```json\n{\"say\":\"Yay! Dog!\",\"cn\":\"真棒\"}\n```"), { say: "Yay! Dog!", cn: "真棒" });
  assert.deepEqual(parseModelContent("Here it is: {\"say\":\"Hi!\"}"), { say: "Hi!" });
  assert.equal(parseModelContent("not json"), null);
});

test("only a short, warm, non-question English reaction passes validation", () => {
  assert.deepEqual(validateTutorReply({ say: "Ooh, cat! What a lovely voice! Let's say dog!", cn: "宝宝说了 cat。" }), {
    say: "Ooh, cat! What a lovely voice! Let's say dog!",
    cn: "宝宝说了 cat。",
  });
  assert.equal(validateTutorReply({ say: "What did you say?" }), null);
  assert.equal(validateTutorReply({ say: "Let's look at https://example.com" }), null);
  assert.equal(validateTutorReply({ say: "Let's talk about guns and blood!" }), null);
  assert.equal(validateTutorReply({ say: "Please tell me your address." }), null);
  assert.equal(validateTutorReply({ say: "告诉我" }), null);
  assert.equal(validateTutorReply({ say: "One two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty twenty-one twenty-two twenty-three" }), null);
  assert.equal(validateTutorReply({ say: "" }), null);
  assert.equal(extractTutorReply("```json\n{\"say\":\"Yay! A happy voice!\",\"cn\":\"好棒\"}\n```")?.say, "Yay! A happy voice!");
});

test("unsafe transcript fragments are detected before calling a provider", () => {
  assert.equal(isUnsafeText("a scary monster"), true);
  assert.equal(isUnsafeText("I like apples and dogs"), false);
});

test("disabled AI does not make a network request", async () => {
  let called = 0;
  const ai = new TutorAI({
    getConfig: () => ({ aiEnabled: false }),
    fetchImpl: async () => { called++; return okResponse("{}"); },
  });
  const reply = await ai.react({ transcript: "banana", scene, story });
  assert.equal(reply, null);
  assert.equal(called, 0);
});

test("a valid reply is returned with the provider key only in the request header", async () => {
  let captured = null;
  const ai = new TutorAI({
    getConfig: () => ({ aiEnabled: true, aiBaseUrl: "https://example.test/v1/", aiKey: "secret-key", aiModel: "tiny-model" }),
    fetchImpl: async (url, options) => {
      captured = { url, options };
      return okResponse("{\"say\":\"Ooh, banana! Yummy! Let's say dog together!\",\"cn\":\"宝宝说了 banana。\"}");
    },
  });
  const reply = await ai.react({ transcript: "banana", scene, story });
  assert.equal(reply.say, "Ooh, banana! Yummy! Let's say dog together!");
  assert.equal(reply.cn, "宝宝说了 banana。");
  assert.equal(captured.url, "https://example.test/v1/chat/completions");
  assert.equal(captured.options.headers.Authorization, "Bearer secret-key");
  const body = JSON.parse(captured.options.body);
  assert.equal(body.model, "tiny-model");
  assert.ok(body.messages[0].content.includes("three-year-old"));
  assert.equal(JSON.parse(body.messages[1].content).child_said, "banana");
  assert.ok(!captured.options.body.includes("secret-key"));
});

test("a hanging or failed provider yields null and is not retried all session", async () => {
  let calls = 0;
  const ai = new TutorAI({
    getConfig: () => ({ aiEnabled: true, aiBaseUrl: "https://example.test/v1", aiKey: "k", aiModel: "m" }),
    fetchImpl: async () => { calls++; return { ok: false, status: 503, async json() { return {}; } }; },
  });
  assert.equal(await ai.react({ transcript: "banana", scene, story }), null);
  assert.match(ai.lastError, /AI/);
  assert.equal(ai.unavailableForSession, true);
  assert.equal(await ai.react({ transcript: "banana", scene, story }), null);
  assert.equal(calls, 1);
  ai.resetSession();
  assert.equal(ai.unavailableForSession, false);
});

test("an invalid or unsafe model reply is rejected rather than spoken to the child", async () => {
  let ai = new TutorAI({
    getConfig: () => ({ aiEnabled: true, aiBaseUrl: "https://example.test/v1", aiKey: "", aiModel: "m" }),
    fetchImpl: async () => okResponse("{\"say\":\"Let's play with a knife!\"}"),
  });
  assert.equal(await ai.react({ transcript: "banana", scene, story }), null);
  assert.match(ai.lastError, /校验/);

  ai = new TutorAI({
    getConfig: () => ({ aiEnabled: true, aiBaseUrl: "https://example.test/v1", aiKey: "", aiModel: "m" }),
    fetchImpl: async () => okResponse("{\"say\":\"What is your favorite color?\"}"),
  });
  assert.equal(await ai.react({ transcript: "banana", scene, story }), null);
});

test("AI is skipped for an unsafe transcript and no personal name is sent", async () => {
  let called = 0;
  const ai = new TutorAI({
    getConfig: () => ({ aiEnabled: true, aiBaseUrl: "https://example.test/v1", aiKey: "k", aiModel: "m" }),
    fetchImpl: async () => { called++; return okResponse("{\"say\":\"Lovely voice! Dog!\"}"); },
  });
  assert.equal(await ai.react({ transcript: "scary monster", scene, story }), null);
  assert.equal(called, 0);
  const namedStory = buildStory({ themeDay: 1, name: "Milo" });
  await ai.react({ transcript: "banana", scene: namedStory.scenes[1], story: namedStory });
  assert.equal(called, 1);
});

test("open-ended story answers are sent as open ideas, not as a target-word pronunciation test", async () => {
  let sent = null;
  const ai = new TutorAI({
    getConfig: () => ({ aiEnabled: true, aiBaseUrl: "https://example.test/v1", aiKey: "k", aiModel: "m" }),
    fetchImpl: async (url, options) => {
      sent = JSON.parse(options.body);
      return okResponse("{\"say\":\"What a colorful idea! I love your imagination!\",\"cn\":\"宝宝自己想了答案。\"}");
    },
  });
  const open = story.scenes.find((scene) => scene.kind === "open");
  const reply = await ai.react({ transcript: "a rainbow puppy", scene: open, story });
  assert.equal(reply.say, "What a colorful idea! I love your imagination!");
  const content = JSON.parse(sent.messages[1].content);
  assert.equal(content.response_mode, "open_idea");
  assert.equal(content.target_word, null);
  assert.equal(content.child_said, "a rainbow puppy");
  assert.ok(content.invitation.length > 5);
  assert.match(sent.messages[0].content, /picture-book story/);
});

test("picture-book participation is sent as a story invitation, while open wonder stays open_idea", async () => {
  const sent = [];
  const ai = new TutorAI({
    getConfig: () => ({ aiEnabled: true, aiBaseUrl: "https://example.test/v1", aiKey: "k", aiModel: "m" }),
    fetchImpl: async (url, options) => {
      sent.push(JSON.parse(options.body));
      return okResponse("{\"say\":\"I love your brave voice! Let's see what the cloud does.\",\"cn\":\"宝宝在参与故事。\"}");
    },
  });
  const book = buildPictureBook({ bookId: "little-star" });
  const invite = book.scenes.find((scene) => !scene.acceptAnySpeech);
  const wonder = book.scenes.find((scene) => scene.acceptAnySpeech);
  await ai.react({ transcript: "banana", scene: invite, story: book });
  await ai.react({ transcript: "a sleepy moon", scene: wonder, story: book });
  const invited = JSON.parse(sent[0].messages[1].content);
  const wondered = JSON.parse(sent[1].messages[1].content);
  assert.equal(invited.response_mode, "story_invitation");
  assert.equal(invited.target_word, invite.target.word);
  assert.equal(invited.story, "Little Star's Way Home");
  assert.equal(wondered.response_mode, "open_idea");
  assert.equal(wondered.target_word, null);
  assert.match(sent[0].messages[0].content, /make a sound, copy an action, offer an idea/);
  assert.match(sent[0].messages[0].content, /Do not ask a question/);
});
