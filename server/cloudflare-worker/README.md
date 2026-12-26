# Coco DeepSeek 安全代理（Cloudflare Worker）

GitHub Pages 只能托管静态文件，**不能安全保存 API Key**。这个 Worker 把 DeepSeek Key 放在 Cloudflare 的 Secret 中，前端只拿到 Worker 地址（以及可选的代理口令），因此 Key 不需要进入 GitHub、浏览器源码或 iPad 的 localStorage。

## 一次性部署

前提：有 Cloudflare 账号、Node.js，并在电脑终端登录 Wrangler。

```powershell
cd teacher-coco-ipad/server/cloudflare-worker
npx wrangler login
npx wrangler secret put DEEPSEEK_API_KEY
# 粘贴 DeepSeek 控制台里的 Key。不要把 Key 写进 wrangler.toml 或 GitHub。

# 强烈建议：再设置一个较长的随机口令，稍后填到 Coco 的「API Key / 代理口令」
npx wrangler secret put APP_TOKEN

# 先把 ALLOWED_ORIGINS 改成你的 Pages 源（如 https://your-name.github.io），并创建 KV 后绑定 RATE_LIMIT
npx wrangler deploy
```

部署成功后会得到一个 `https://coco-deepseek-proxy.<你的子域>.workers.dev` 地址。把 Coco 设置里的「大模型接口地址」填成：

```text
https://coco-deepseek-proxy.<你的子域>.workers.dev/v1
```

模型名保持 `deepseek-chat`。如果设置了 `APP_TOKEN`，把同一个口令填在 Coco 的「API Key / 代理口令」里；真正的 DeepSeek Key 只放在 Worker Secret 中，不填在网页里。

## `wrangler.toml` 里的推荐收紧

- `ALLOWED_ORIGINS`：默认 `*` 是为了首次跑通。上线后改成精确的站点源，不含路径和末尾斜杠，如 `https://your-name.github.io`；本地调试可写成逗号分隔的 `https://your-name.github.io,http://localhost:8080`。注意 CORS 不是身份认证，真正防滥用还靠 `APP_TOKEN` 和限流。
- `DEEPSEEK_MODEL`：默认 `deepseek-chat`，适合 3 岁对话的低延迟短回复。代理不信任客户端传来的模型名。
- `DEEPSEEK_BASE_URL`：默认 `https://api.deepseek.com`。如果 DeepSeek 官方更新地址，在这里调整。
- `RATE_LIMIT_PER_DAY`：每个 IP 每天默认最多 80 次。要让它跨 Worker 实例生效，创建一个 Cloudflare KV namespace，绑定名为 `RATE_LIMIT`，并取消 `wrangler.toml` 中相应注释。没有 KV 时不会限流，请至少启用 `APP_TOKEN`。

## 这个代理刻意做的事

- 只开放 `POST /v1/chat/completions` 与 `/chat/completions`，并只接受 Coco 故事老师的 `[system, user]` 两段式请求；不是通用大模型网关。
- 强制使用 Worker 配置里的 DeepSeek 模型，限制 `max_tokens` 最多 160、`temperature` 在 0.2–1；不支持流式返回。
- `DEEPSEEK_API_KEY` 只从 Worker 环境读取，只放到对 DeepSeek 的上游请求头中，不作为响应内容返回。
- 上游错误只返回概括状态，不泄露上游响应体、请求头或 Key。
- 可选 `APP_TOKEN` 作为轻量入口口令；前端把口令放在 `Authorization` 头里。它不等价于正式用户系统，页面使用者可以在浏览器里看到自己填的口令。
- 可选 KV 每日按 IP 计数；IP 取自 Cloudflare 的 `CF-Connecting-IP`。

## 仍需注意的边界

- 将 Key 放 Worker Secret + 不提交 `.dev.vars`/`.env`，比把 Key 放进静态前端安全得多，但任何公开代理都可能被刷额度。家庭自用至少设置 `APP_TOKEN`、收紧来源、绑定 KV 限流，并在 DeepSeek 控制台设置用量上限/余额提醒。
- 如果要公开给很多家庭使用，不要把同一个 `APP_TOKEN` 发给所有人；应增加真正的登录、每用户配额、服务端审计和供应商内容审核。本 Worker 是个人/家庭起步模板，不是多租户生产方案。
- Cloudflare/DeepSeek 的可用性和价格政策以各自官方为准。本应用在请求失败或超时时自动回退到内置回应，孩子不会被卡在加载中。
- 不要把 `.dev.vars`、`.env`、`wrangler` 登录凭据或包含 Key 的截图提交到 Git。仓库没有需要保存到本地的密钥文件。

## 自测

本目录的测试不调用真实 DeepSeek、不花费额度：

```powershell
cd teacher-coco-ipad
node tests/worker.test.mjs
```

它用模拟上游检查 CORS、口令、模型固定、输入校验、限流和失败降级。
