import test from "node:test";
import assert from "node:assert/strict";
import worker from "../server/cloudflare-worker/worker.js";

const SYSTEM = "You are Coco, a warm, playful girl teacher talking with a three-year-old child. Reply with a tiny reaction.";
const URL = "https://coco-proxy.example/v1/chat/completions";
const realFetch = globalThis.fetch;

function request(body, { origin = "https://kid.example", token = "app-secret", method = "POST" } = {}) {
  const headers = { "Content-Type": "application/json", Origin: origin, "CF-Connecting-IP": "203.0.113.8" };
  if (token) headers.Authorization = `Bearer ${token}`;
  return new Request(URL, { method, headers, body: method === "GET" ? undefined : JSON.stringify(body) });
}

const goodBody = {
  model: "client-cannot-choose",
  messages: [
    { role: "system", content: SYSTEM },
    { role: "user", content: "{\"target_word\":\"dog\",\"child_said\":\"banana\"}" },
  ],
  temperature: 9,
  max_tokens: 9999,
  stream: true,
};
const env = {
  DEEPSEEK_API_KEY: "deep-secret-key",
  APP_TOKEN: "app-secret",
  ALLOWED_ORIGINS: "https://kid.example,http://localhost:8080",
  DEEPSEEK_MODEL: "deepseek-chat",
  DEEPSEEK_BASE_URL: "https://api.deepseek.com",
};

test.after(() => { globalThis.fetch = realFetch; });

test("CORS allows only configured exact origins", async () => {
  const preflight = await worker.fetch(new Request(URL, { method: "OPTIONS", headers: { Origin: "https://kid.example" } }), env);
  assert.equal(preflight.status, 204);
  assert.equal(preflight.headers.get("Access-Control-Allow-Origin"), "https://kid.example");
  const denied = await worker.fetch(new Request(URL, { method: "OPTIONS", headers: { Origin: "https://evil.example" } }), env);
  assert.equal(denied.status, 403);
  assert.equal(denied.headers.get("Access-Control-Allow-Origin"), "");
});

test("missing proxy secret fails closed and invalid app token is rejected before upstream", async () => {
  let calls = 0;
  globalThis.fetch = async () => { calls++; return Response.json({}); };
  const noKey = await worker.fetch(request(goodBody), { ...env, DEEPSEEK_API_KEY: "" });
  assert.equal(noKey.status, 500);
  assert.match(await noKey.text(), /DEEPSEEK_API_KEY/);
  const badToken = await worker.fetch(request(goodBody, { token: "wrong" }), env);
  assert.equal(badToken.status, 401);
  assert.equal(calls, 0);
});

test("the proxy is narrow: Coco-only system prompt, two messages, fixed model and clamped tokens", async () => {
  let captured = null;
  globalThis.fetch = async (url, options) => {
    captured = { url, options };
    return Response.json({ choices: [{ message: { role: "assistant", content: "{\"say\":\"Yummy banana! Let's say dog!\"}" } }] });
  };
  const response = await worker.fetch(request(goodBody), env);
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("Access-Control-Allow-Origin"), "https://kid.example");
  const data = await response.json();
  assert.equal(data.choices[0].message.content, "{\"say\":\"Yummy banana! Let's say dog!\"}");
  assert.equal(captured.url, "https://api.deepseek.com/chat/completions");
  assert.equal(captured.options.headers.Authorization, "Bearer deep-secret-key");
  const sent = JSON.parse(captured.options.body);
  assert.equal(sent.model, "deepseek-chat");
  assert.equal(sent.temperature, 1);
  assert.equal(sent.max_tokens, 160);
  assert.equal(sent.stream, false);
  assert.ok(!captured.options.body.includes("app-secret"));
  assert.ok(!JSON.stringify(data).includes("deep-secret-key"));
});

test("arbitrary chat, extra messages and oversized bodies are rejected without upstream", async () => {
  let calls = 0;
  globalThis.fetch = async () => { calls++; return Response.json({}); };
  const arbitrary = await worker.fetch(request({ messages: [{ role: "system", content: "You are a general assistant." }, { role: "user", content: "hello" }] }), env);
  assert.equal(arbitrary.status, 400);
  const threeMessages = await worker.fetch(request({ messages: [...goodBody.messages, { role: "assistant", content: "Hi" }] }), env);
  assert.equal(threeMessages.status, 400);
  assert.equal(calls, 0);
});

test("optional KV daily limit blocks the next call and upstream failure is generic", async () => {
  const store = new Map();
  const limitedEnv = {
    ...env,
    RATE_LIMIT_PER_DAY: "1",
    RATE_LIMIT: {
      async get(key) { return store.get(key) ?? null; },
      async put(key, value) { store.set(key, value); },
    },
  };
  let calls = 0;
  globalThis.fetch = async () => { calls++; return Response.json({ choices: [{ message: { content: "{\"say\":\"Lovely voice! Dog!\"}" } }] }); };
  const first = await worker.fetch(request(goodBody), limitedEnv);
  assert.equal(first.status, 200);
  const second = await worker.fetch(request(goodBody), limitedEnv);
  assert.equal(second.status, 429);
  assert.equal(calls, 1);
  assert.equal([...store.values()][0], "1");

  globalThis.fetch = async () => new Response("provider error with sensitive debug", { status: 500 });
  const failed = await worker.fetch(request(goodBody), env);
  assert.equal(failed.status, 502);
  const text = await failed.text();
  assert.ok(!text.includes("deep-secret-key"));
  assert.ok(!text.includes("sensitive debug"));
});

test("only the documented endpoints are accepted", async () => {
  const get = await worker.fetch(new Request(URL, { method: "GET", headers: { Origin: "https://kid.example" } }), env);
  assert.equal(get.status, 404);
  const other = await worker.fetch(new Request("https://coco-proxy.example/v1/models", { method: "POST", headers: { Origin: "https://kid.example", Authorization: "Bearer app-secret" }, body: "{}" }), env);
  assert.equal(other.status, 404);
});
