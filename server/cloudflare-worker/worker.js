/**
 * Coco DeepSeek proxy — Cloudflare Worker.
 *
 * Why this exists:
 *   GitHub Pages is static. A DeepSeek API Key placed in front-end code or a
 *   GitHub Pages build is public. This Worker keeps the real DeepSeek key in a
 *   Cloudflare Secret and only exposes a narrow Coco-only chat endpoint.
 *
 * Required secret:
 *   npx wrangler secret put DEEPSEEK_API_KEY
 *
 * Recommended:
 *   ALLOWED_ORIGINS = "https://你的用户名.github.io"   (comma-separated exact origins)
 *   APP_TOKEN       = a long random phrase, also entered in Coco's "API Key / 代理口令"
 *   RATE_LIMIT KV binding + RATE_LIMIT_PER_DAY
 *
 * This is a small personal/family deployment starting point, not a multi-tenant
 * billing or abuse-prevention system. For a public product, add proper auth,
 * durable rate limiting, usage budgets and provider-side moderation.
 */

const COCO_SYSTEM_PREFIX = "You are Coco, a warm, playful girl teacher talking with a three-year-old child.";
const DEFAULT_MODEL = "deepseek-chat";
const DEFAULT_UPSTREAM = "https://api.deepseek.com";
const MAX_BODY_BYTES = 12000;

function allowedOrigins(env) {
  const raw = String(env.ALLOWED_ORIGINS || "*").trim();
  if (raw === "*") return "*";
  return raw.split(",").map((item) => item.trim()).filter(Boolean);
}

function corsHeaders(request, env) {
  const origin = request.headers.get("Origin") || "";
  const allowed = allowedOrigins(env);
  let allowOrigin = "";
  if (allowed === "*") allowOrigin = "*";
  else if (allowed.includes(origin)) allowOrigin = origin;
  return {
    "Access-Control-Allow-Origin": allowOrigin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Max-Age": "600",
    "Vary": "Origin",
  };
}

function json(data, status, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...headers },
  });
}

function validToken(request, env) {
  const expected = String(env.APP_TOKEN || "");
  if (!expected) return true;
  const auth = request.headers.get("Authorization") || "";
  return auth === `Bearer ${expected}`;
}

function validateChatBody(body) {
  if (!body || typeof body !== "object" || !Array.isArray(body.messages)) return "messages 格式不正确";
  if (body.messages.length !== 2) return "这个代理只接受 Coco 故事老师的简短接话请求";
  const [system, user] = body.messages;
  if (!system || system.role !== "system" || typeof system.content !== "string") return "缺少 Coco 的系统提示";
  if (!system.content.startsWith(COCO_SYSTEM_PREFIX)) return "只接受 Coco 故事老师的接话请求";
  if (!user || user.role !== "user" || typeof user.content !== "string" || user.content.length > 4000) return "宝宝话语格式不正确";
  if (system.content.length > 5000) return "系统提示过长";
  return "";
}

async function checkRateLimit(env, request) {
  const limit = Number(env.RATE_LIMIT_PER_DAY ?? 80);
  if (!Number.isFinite(limit) || limit <= 0) return { ok: true };
  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
  const day = new Date().toISOString().slice(0, 10);
  const key = `deepseek:${ip}:${day}`;
  if (env.RATE_LIMIT && typeof env.RATE_LIMIT.get === "function") {
    const used = Number(await env.RATE_LIMIT.get(key)) || 0;
    if (used >= limit) return { ok: false, retryAfter: 3600 };
    await env.RATE_LIMIT.put(key, String(used + 1), { expirationTtl: 172800 });
    return { ok: true };
  }
  // Optional durable limiting is not configured. Continue without pretending it is durable.
  return { ok: true, durableLimit: false };
}

export default {
  async fetch(request, env = {}) {
    const cors = corsHeaders(request, env);
    const origin = request.headers.get("Origin") || "";
    const allowed = allowedOrigins(env);
    if (request.method === "OPTIONS") {
      if (allowed !== "*" && !allowed.includes(origin)) return new Response(null, { status: 403, headers: cors });
      return new Response(null, { status: 204, headers: cors });
    }
    if (allowed !== "*" && !allowed.includes(origin)) {
      return json({ error: { message: "Origin not allowed" } }, 403, cors);
    }
    const path = new URL(request.url).pathname.replace(/\/+$/, "");
    if (request.method !== "POST" || !["/v1/chat/completions", "/chat/completions"].includes(path)) {
      return json({ error: { message: "Not found" } }, 404, cors);
    }
    if (!env.DEEPSEEK_API_KEY) {
      return json({ error: { message: "Proxy is not configured: missing DEEPSEEK_API_KEY secret" } }, 500, cors);
    }
    if (!validToken(request, env)) {
      return json({ error: { message: "Invalid app token" } }, 401, cors);
    }

    const contentLength = Number(request.headers.get("Content-Length") || 0);
    if (contentLength > MAX_BODY_BYTES) return json({ error: { message: "Request is too large" } }, 413, cors);
    let body;
    try {
      body = await request.json();
    } catch {
      return json({ error: { message: "Invalid JSON" } }, 400, cors);
    }
    const validationError = validateChatBody(body);
    if (validationError) return json({ error: { message: validationError } }, 400, cors);

    const limited = await checkRateLimit(env, request);
    if (!limited.ok) return json({ error: { message: "Daily family limit reached. Try again tomorrow." } }, 429, { ...cors, "Retry-After": String(limited.retryAfter || 3600) });

    const base = String(env.DEEPSEEK_BASE_URL || DEFAULT_UPSTREAM).replace(/\/+$/, "").replace(/\/chat\/completions$/, "");
    const payload = {
      model: String(env.DEEPSEEK_MODEL || DEFAULT_MODEL),
      messages: body.messages,
      temperature: Math.max(0.2, Math.min(1, Number(body.temperature) || 0.6)),
      max_tokens: Math.max(30, Math.min(160, Number(body.max_tokens) || 110)),
      stream: false,
    };

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 9000);
    try {
      const upstream = await fetch(`${base}/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${env.DEEPSEEK_API_KEY}`,
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      if (!upstream.ok) {
        return json({ error: { message: "DeepSeek is temporarily unavailable", status: upstream.status } }, 502, cors);
      }
      const data = await upstream.json();
      // Forward only the small shape Coco uses; never return headers or request metadata.
      const content = data?.choices?.[0]?.message?.content;
      if (typeof content !== "string") return json({ error: { message: "DeepSeek returned an unexpected response" } }, 502, cors);
      return json({ choices: [{ message: { role: "assistant", content } }] }, 200, cors);
    } catch {
      return json({ error: { message: "DeepSeek request timed out or failed" } }, 502, cors);
    } finally {
      clearTimeout(timer);
    }
  },
};

export { corsHeaders, validateChatBody, validToken, allowedOrigins };
