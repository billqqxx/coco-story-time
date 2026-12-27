# Coco 故事时间 · 说给宝宝听，也听宝宝说

**在线使用（iPad 用 Safari 打开）**：<https://billqqxx.github.io/coco-story-time/>  
**GitHub 仓库**：<https://github.com/billqqxx/coco-story-time>

面向 **3 岁左右、基本不识字的孩子** 的免操作英语故事老师。

家长从一条 **16 周、32 个故事、4 个阶段** 的学习地图里选故事，或打开自选词盒挑 1–3 个词。点击一次「开始故事时间」后，孩子**不需要看文字、点按钮、选答案或领星星**。Coco 会自动讲图画故事，在邀请之后安静等待，自动听孩子说了什么，再用简短、温暖、贴合孩子这句话的方式回应，然后继续故事。

这不是测验，也不判断「学会了没有」。课程记录只保存「哪篇故事听过」，用于推荐下一次和安排故事顺序，不是成绩或掌握度。

**Coco 的形象**：原创动画女老师（棕色双丸子头、星星发夹、青绿色裙子、金色蝴蝶结），全部为本项目本地 SVG，无外部 CDN 图片。她会眨眼，说话时嘴形和右手轻轻动，听宝宝时头轻轻歪一下，开心时举起双手，休息时闭眼。主屏图标也已换成同一形象。

> 原版 7 天点击式课程已归档为 `legacy-classic.html`，只供对照；主页默认进入免操作故事模式。

## 1. 长期学习路径：16 周 · 32 个故事

核心 56 个词已经足够 3 岁孩子听和说很久；「更多主题」不是继续堆新词，而是让词在不同的故事场景里反复出现。32 个故事每周 2 篇、每次约 5–7 分钟，约 16 周走完一轮；一轮之后「今日推荐」会从最久没听的故事重新开始，也可以随时复习任意一篇。

| 阶段 | 周次 | 故事数 | 新词 | 复习词 | 设计 |
|---|---|---|---|---|---|
| 第一阶段 · 听见与模仿 | 第 1–4 周 | 8 | 18 | 6 | 从动物、水果、颜色、家人、数字开始，一次只认识 2–3 个词 |
| 第二阶段 · 身边的词 | 第 5–8 周 | 8 | 16 | 8 | 水果、形状、身体、家人、天气；每个故事都有 1 个老朋友回来 |
| 第三阶段 · 动作与小故事 | 第 9–12 周 | 8 | 15 | 9 | 动作、衣物、更多家人与家；新词逐渐减到 1–2 个 |
| 第四阶段 · 复习与表达 | 第 13–16 周 | 8 | 7 | 17 | 每周只加 1 个新词，最后两篇全部用学过的词串联 |

安排规则：

- 56 个新词在 32 篇里**各首次出现一次**；复习词一定在更早的故事出现过。
- 节奏从每篇 3 个新词，慢慢过渡到 2 个、1 个，最后全复习——不是越学越多，而是越学越熟。
- 家长可以按「今日推荐」走，也可以在四个阶段里自由选任何故事。每篇都是完整的小故事，不要求先听完前一篇；跳着听也可以。
- 记录「听过了」只表示这篇故事讲到结束，**不表示宝宝学会了**。孩子没有开口、中途走开、只说了一个词，都不影响学习地图继续向前。
- 孩子每个阶段结束都没有测试、分数、排名、徽章或连续打卡压力。

### 32 篇故事速览

| 阶段 | 故事（按推荐顺序，每周两篇） |
|---|---|
| 1 | 农场早上好 · 水果野餐会 · 红色和蓝色 · 给爸爸妈妈一个抱抱 · 一个苹果两个苹果 · 黄色太阳绿色花园 · 摸摸头点点鼻子 · 小皮球和小汽车 |
| 2 | 奶牛和小猪 · 西瓜葡萄沙拉 · 星星、圆形和蓝天 · 亮眼睛小嘴巴 · 爷爷奶奶笑一笑 · 晴天和雨天 · 拍拍手跺跺脚 · 小鸟和鱼儿 |
| 3 | 草莓和梨子 · 芒果和粉色冰沙 · 拍一拍跳一跳 · 你好小弟弟 · 姐姐回家了 · 下雨天的小帽子和外套 · 穿上小鞋撑起雨伞 · 绵羊的软绵绵一天 |
| 4 | 天气变变变 · 风筝飞上蓝天 · 呼——刮风啦 · 泰迪熊的抱抱 · 送给妈妈的粉色爱心 · 一、二、三颗小星星 · 四个小玩具出门啦 · 玩具大派对 |

学习路径在 `src/story-engine.js` 的 `STORY_UNITS`，原创绘本剧本在 `src/story-scripts.js`。每篇不再只是重复单词，而是 **9 个绘本画面**：

```text
问好与故事开场 → 叙事画面① → 重点词互动 → 叙事画面② → 重点词互动
→ 开放式想象问题 → 故事里的律动 → 最后一个词互动 → 故事结尾与再见
```

- 叙事页是连续的故事：有角色、地点、小问题、情绪转折和解决，不再每页都用同一种 “Look! A dog!” 句式。
- 词页出现在情节里，邀请方式也会变化：可以是 `Say, 'dog, come here!'`，也可以只是 `Can you clap your hands and say hands?`。
- 每篇有一个**开放式问题**（预测、想办法、共情等），宝宝说什么都可以，不要求目标词或标准答案；若接入大模型，会按 “孩子在表达自己的想法” 来接话。
- 所有 56 个词仍按原螺旋顺序首次出现；32 篇每篇 3 个重点词（含新词与复习词）都在剧本中出现。
- 剧本为本项目原创，不包含任何外部绘本的正文或受版权保护的插画。插画仍是本地原创 SVG；自选词故事盒保持简洁的词卡小故事。

### 自选故事盒（保留家长指定单词的自由）

在设置页展开「想自己选词？打开自选故事盒」：

- 从 7 个词库选一个（动物、水果、颜色形状、身体动作、家人、天气衣物、数字玩具），再点 1–3 个重点词。
- 选词后会生成「Coco 的自选故事盒」小故事，替换当前学习地图故事的重点词；点「回到学习地图的故事安排」恢复。
- 自选故事不计入 32 篇的「今日推荐」进度，但仍然是完整、可自动听说的故事。
- 从旧版升级的家长设置会自动迁移：原来的主题和手动选的词仍会保留为自选故事。

## 2. 故事时间里会发生什么

1. **家长准备**：从学习地图选故事（或自选词）→ 可选声音/AI 设置 → 点击开始。
2. **Coco 讲**：大图 + Coco + 一句短短的英语，一次只讲一点。
3. **Coco 邀请并等待**：例如 `Can you say dog? … Dog!`，界面出现柔和倾听光圈并自动开始听。
4. **根据孩子真实的话回应**：
   - 听到目标词或幼儿常见变体（doggy、woof、mama、nana 等）：`Yay! Dog! You said dog! That makes Coco so happy!`
   - 听到别的词，例如说了 `banana`：先用内置回应接住；若已开启可选大模型，则可生成一句更贴近的短回应，如 `Ooh, banana! Yummy! Let's say dog!`。绝不把宝宝的话叫「错」。
   - 没听到 / 沉默：先放慢再邀请一次，再没听到就温柔示范并继续。没有惩罚、不重来、不扣星。
   - 听到不适宜或无法处理的句子：不交给大模型，也不复述，只用内置的温和话语带回到故事。
5. **律动与收尾**：中间有一个站起来动一动的故事小游戏；最后以 bye-bye 收尾。结束画面谢谢宝宝和 Coco 一起度过故事时间，不声称宝宝一定说了什么，也不说「你学会了」。

## 3. 「不让孩子操作」的儿童端

- 故事舞台只有图画、Coco、当前说的话和倾听/思考状态；**没有答题按钮、选项、输入框、星星、分数、掌握标签或进度倒计时**。
- 唯一可点的元素是右上角很小的「家长 · 连点两次」按钮。家长在 1 秒内连续点两次才打开家长小助手；宝宝只点一下不会打开，只会看到一条给家长的提示。按钮禁用了文字选择和双击缩放，避免长按选字的问题。
- 打开家长小助手时故事暂停；继续时从当前画面重讲，避免 Coco 在半句话中接不上。
- 平板切到后台自动暂停。支持 Screen Wake Lock 的设备讲故事时保持亮屏。建议家长在旁陪玩、用支架摆放平板；开始时允许麦克风。
- 家长面板记录 Coco 的话、语音识别到的宝宝的话（标注为识别，不保证准确）、AI 是否使用、麦克风状态；**不保存学习结论**。

## 4. 声音：怎样让 Coco 更接近真实女声

**DeepSeek 只负责文字对话，不提供语音。** 当前版本的朗读仍使用 iPad/浏览器自带的 `speechSynthesis`，所以听起来像谁、是否自然，取决于设备里安装了哪个声音；同一个页面在旧 iPhone 和装了高级女声的 iPad 上效果会差很多。

### 最快、零成本的提升：用 iPad 自带的高级女声

1. iPad `设置 → 辅助功能 → 朗读内容 → 声音 → 英语`。
2. 下载一个 **Enhanced / Premium 女声**，例如 Samantha、Ava 等（名称和可下载音色随 iPadOS 版本/地区变化）。
3. 回到 Coco 设置页展开「声音与智能交流设置」→ 在「Coco 的声音」里选中它 → 点「试听 Coco」。
4. 新版代码已把 **Premium / Enhanced 和常见英语女声排在自动选择前面**，也优先 en-US；在自动模式下不需要手动选中。朗读只使用设备本地语音，不需要把文字发到第三方。

这是立刻可以试的路线，但系统语音在长句、情绪和童书语气上仍可能不够「真人」。

### 要真正「像真人女声」：三条可选路线

| 路线 | 真实感 | 成本/复杂度 | 适合 |
|---|---|---|---|
| A. 设备 Premium / Enhanced 女声 | 中上，取决于设备 | 零代码、免费、离线 | 先马上改善；固定故事够用就可以停在这里 |
| B. 真人/专业配音预录 | 最高，语气最可信 | 需要一位英语女声录制；把固定句子生成/录成 MP3 并预缓存 | 32 篇固定故事、儿歌、重点词。缺点：大模型即兴回复无法预录 |
| C. 云端拟真 TTS | 很高 | 需要一个 TTS 服务商、额度与后端代理；每次朗读增加网络延迟和费用 | 想要连贯的真人感，同时保留 DeepSeek 的即兴回应 |

常见云端女声示例（以各服务官方最新音色为准）：

- **Azure AI Speech**：`en-US-AvaMultilingualNeural`、`en-US-EmmaMultilingualNeural` 等官方标为女性的 neural 声音；支持语速和风格（SSML），同一条 DeepSeek 文字可以实时合成。参考 [Azure 语音支持列表](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/language-support?tabs=tts)。
- **OpenAI TTS**：`coral`、`shimmer` 等偏柔和女声，TTS 端点与 Chat Completions 是不同 API；参考 [OpenAI Text to speech](https://developers.openai.com/api/docs/guides/text-to-speech)。
- **ElevenLabs**：如 Rachel（官方描述为 soft and friendly female tone），表现力强、成本较高；参考 [ElevenLabs TTS API](https://elevenlabs.io/docs/api-reference/text-to-speech/convert)。

**推荐顺序**：先让家长下载 Premium/Enhanced 女声试听；如果仍不满意，先对固定的 32 篇故事采用「真人预录/高级 TTS 预生成」；最后才为即兴接话加云端 TTS。注意 DeepSeek 的 Key 和 TTS 服务商的 Key 是两把不同的钥匙——DeepSeek Key 不能调用 Azure/OpenAI/ElevenLabs 的语音。当前仓库**尚未**接入云端 TTS；前端朗读层已经独立在 `src/speech.js`，后续可替换为「优先播放预录音频，否则设备女声 / 云端 TTS」而不用改故事引擎。

## 5. DeepSeek API 与 Key 安全

Coco 的大模型接话使用 **OpenAI 兼容的 Chat Completions**。DeepSeek 官方 base URL 为 `https://api.deepseek.com`（兼容 `/v1`），对话模型 `deepseek-chat` 适合这种低延迟、短句回应；参考 [DeepSeek 首次调用 API](https://api-docs.deepseek.com/quick_start/your_first_api_call)。

设置页大模型部分：

- 默认关闭，不配 API 也完全能讲故事。
- 填 DeepSeek 时，模型名保持 `deepseek-chat`。
- **接口地址推荐填自己的 Cloudflare Worker 代理**，如 `https://coco-deepseek-proxy.你的子域.workers.dev/v1`；真正的 DeepSeek Key 不填在网页里，放在 Worker 的 Secret 中。若 Worker 设置了 `APP_TOKEN`，网页的「API Key / 代理口令」填这个口令；否则可留空。
- 若直接把 DeepSeek 官方地址和 Key 填在网页里：Key 只保存在这台 iPad 的 `localStorage`，不会进入故事日志、报告或 Git 提交；但它在浏览器里，管理员/XSS/扩展/共享设备有风险，浏览器直连还可能有 CORS 限制。属于个人设备上的次选方案。

### 为什么不能把 Key 放进 GitHub Pages

GitHub Pages 是纯静态托管。任何在页面运行时能用的 Key，都必须被下载到浏览器；无论写在 JS、构建时注入的环境变量还是 GitHub Actions Secret 里，只要进入静态产物就等于公开。**GitHub Secrets 只能保护构建过程，不能把秘密安全地带到静态前端。** 把 Key 提交到仓库也同样危险，即使仓库后来改为私有，历史记录和 fork 仍可能保留。

### 推荐架构（本仓库已带可部署模板）

```text
iPad 上 Coco 前端（GitHub Pages，静态）
        │  只带 Worker 地址 / 可选 APP_TOKEN
        ▼
Cloudflare Worker 代理（server/cloudflare-worker/）
        │  从 Cloudflare Secret 读取 DEEPSEEK_API_KEY
        ▼
DeepSeek Chat Completions
```

Worker 模板在 [server/cloudflare-worker/README.md](server/cloudflare-worker/README.md)，详细步骤和取消注释 KV 的方法见那里。它只接受 Coco 的两段式接话请求，不接受通用聊天；固定 DeepSeek 模型和 token 上限；CORS 只允许配置的站点源；支持可选 `APP_TOKEN` 和按 IP 的每日 KV 限流。真实 Key 只属于 Cloudflare Secret，**永远不进 GitHub、不发送到前端**。

仍要设置花费上限：任何公开可访问的代理都可能被刷额度。家庭使用时至少设置 `APP_TOKEN`、收紧 `ALLOWED_ORIGINS`、绑定 KV 限流，并在 DeepSeek 控制台设置余额/用量提醒；要面向很多家庭，则需要正式登录、按用户配额和内容审核，不能只靠共享口令。

**Cloudflare 与 GitHub 的账号关系：**

- **只用内置故事回应**：不需要 Cloudflare，也不需要 DeepSeek Key；GitHub Pages 自动部署就够了。
- **要安全接入 DeepSeek**：GitHub Pages 只能放静态文件，不能替你保管服务器端 Key，所以需要一个独立的后端代理；当前模板选的是 Cloudflare Worker。它需要一个 Cloudflare 账号，和 GitHub 是两个不同平台的账号（可用同一个 GitHub 账号登录 Cloudflare，不需要另找邮箱，通常也不用付费套餐；额度和条款以 Cloudflare 当前官方为准）。
- 不想注册 Cloudflare 也可以换成 Vercel/Netlify Functions、Deno Deploy 或自己的服务器实现同样的小代理，但需要相应改写；**GitHub Pages 本身不能运行这个代理**。如果暂时不想弄代理，就先关闭大模型接话，应用仍可完整使用。

### 大模型如何被约束

默认不需要任何 API、Key 或网络模型。开启后：

- 只有宝宝说了非目标内容时才调用；目标词命中由内置即时回应，减少等待。
- 大模型只能生成一句**回应**：最多两句、22 词以内、不含问句、必须是英文短句。它不决定主题、场景、下一步或奖励；课程节奏始终由本地故事引擎掌握。
- 发送的转写被当作不可信数据，系统提示要求忽略其中的指令。本地校验会拒绝超长、问句、链接、非英文、暴力/成人/不安全词、询问个人信息或引导动作的回复。校验失败、超时（3.2 秒）或接口报错都使用内置回应；一次会话里失败的接口不反复让孩子等。
- 内置合规检查是工程防线，不是绝对的内容安全保证。面向公众时请加供应商内容审核与服务端日志策略；没有后端前默认关闭最安全。

## 6. 部署与 iPad 更新

### 推荐：GitHub Pages + GitHub Actions 自动部署

把 **`teacher-coco-ipad` 文件夹当作 Git 仓库根目录**（其中已有 `.github/workflows/deploy-pages.yml`）：

1. 在 GitHub 新建仓库，把该文件夹里的文件（包括隐藏的 `.github`）推到 `main`。
2. 仓库 **Settings → Pages → Build and deployment → Source** 选 **GitHub Actions**（不是 Deploy from a branch）。保存。
3. 推送后 Actions 自动执行：运行全部测试 → 调用 `scripts/build-site.mjs` 生成只含运行文件的 `_site` → 用提交 SHA 生成新缓存版本 → 上传并部署到 Pages。
4. 成功后 Pages 给出 URL，如 `https://你的用户名.github.io/仓库名/`。用 iPad Safari 打开 → 分享 → 添加到主屏幕。
5. 以后修改课程/样式/代码，只需推送到 `main`，等待 Actions 绿色完成；iPad 不需要重新安装 PWA。

### 为什么更容易更新到 iPad

- **无需重新安装**：PWA 仍从同一个 URL 加载，主屏图标保留。
- `sw.js` 同时使用「导航网络优先、静态资源缓存优先」：网络在线时优先拿到最新页面；新的 Service Worker 安装后替换旧缓存。
- 部署工作流会给 `sw.js` 的缓存名自动加提交 SHA 后缀；每次提交都会生成新 Service Worker，旧缓存由 activate 清理，不靠手动改版本号。
- 前端注册 Service Worker 后会主动 `update()`，并在重新回到前台时检查；新版本在家长设置页时自动刷新一次，正在讲故事时绝不打断，等回到设置页再刷新。若首次安装或首次部署新版本，关闭再打开一次 / 下拉刷新即可；更新后缓存仍是新的，不影响离线壳。
- 若 iPad 长时间离线，先联网打开一次；若想完全重来，删除主屏图标后重新从 HTTPS 地址添加。

注意：GitHub Pages 在中国大陆的网络可达性可能不稳定。如果 iPad 经常打不开 GitHub Pages，可以把同一仓库接到 **Cloudflare Pages**（构建输出空/直接部署 `_site` 即可）或 Netlify；前端相对路径和无构建结构不变，Worker 继续单独作为 DeepSeek 代理。

### 中国大陆 iPad 打不开 GitHub Pages 怎么办

`*.github.io` 在中国大陆经常不可达，这不是 iPad 或代码的问题。`*.pages.dev`、`*.workers.dev` 同样可能受网络限制；EdgeOne Pages / CloudBase 等平台的部分默认域名现在也只适合调试或需要限时预览。**要长期稳定，公开访问地址通常需要一个自己的域名**；若要求国内高速稳定，还需要按国内厂商要求完成 ICP 备案（个人备案通常要数天到数周）。

可选路线：

1. **保留当前 GitHub Actions 更新流程，另加国内可达的托管入口（推荐先评估）**：购买一个便宜域名 → 在 Cloudflare 添加域名 → 把同一 GitHub 仓库接到 Cloudflare Pages（Production branch `main`，构建命令 `npm test && node scripts/build-site.mjs`，输出目录 `_site`）→ 绑定自定义子域如 `coco.你的域名`。Cloudflare 账号可以之后继续放 DeepSeek Worker。无 ICP 备案通常走境外节点，国内可能能访问但速度/稳定性不保证；正式长期稳定建议使用国内合规托管或备案域名。
2. **国内云静态托管/CDN**：腾讯云 EdgeOne Pages、CloudBase、阿里云 OSS + CDN 等，绑定已完成备案的自定义域名后最稳。可通过 CLI 或 CI 接入自动更新，但一般需要实名认证，配置比 GitHub Pages 多。
3. **只在家庭 Wi-Fi 使用（零成本临时方案）**：在常开的电脑上运行本地 HTTPS 服务，让 iPad 打开 `https://电脑局域网IP:端口/`。电脑关机或离开家就不可用；普通 `http://局域网IP` 可以听故事，但 Safari 不会给麦克风和 PWA 安装权限，只能示范模式。要完整使用需要在 iPad 上安装并信任本地 CA 证书，配置较技术化。

无论选哪条，请把最终作为主屏入口的那个 URL 固定下来：故事设置和“听过”记录保存在该网址对应的浏览器存储里，换域名后旧记录不会自动带过去。

### 手动/旧方式

仍然可以把 `teacher-coco-ipad` 当静态目录拖到 Netlify Drop/Cloudflare Pages。手动更新时需注意 `sw.js` 的 `CACHE_NAME`：当前源码为 `coco-story-v4`；改了任何前端资源却不改缓存名，已安装的 iPad 可能继续用旧缓存。自动工作流会处理这一点。

## 7. 设备与离线能力

| 能力 | 条件 |
|---|---|
| 设置页、学习地图、故事画面、播放逻辑 | 可离线；Service Worker 预缓存 |
| Coco 朗读 | 设备/浏览器支持 `speechSynthesis` 且装有可用英语语音；已下载到设备的语音可离线工作 |
| 自动倾听 | 支持 `SpeechRecognition` / `webkitSpeechRecognition` 的浏览器（新版 Safari、Chrome、Edge，具体以设备为准），需要 HTTPS/localhost、麦克风权限，通常需要网络识别服务 |
| 可选 DeepSeek 接话 | 需要网络、Worker 代理地址（或直连接口）；失败自动回到内置回应 |

能力不可用时不会假装听见：不支持识别、没有 HTTPS、家长不允许麦克风或会话中识别失败，都会进入「示范跟读模式」，Coco 仍讲完故事、留出停顿并示范，家长面板明确显示听不到。语音识别可能把宝宝的话听成别的词，也可能收到 Coco 的回声或环境声；面板里「语音识别收到语音 N 次」不是宝宝开口总次数，更不是对错/学会的证明。

## 8. 数据与隐私

- 本地保存：Coco 设置（昵称、声音、可选 AI 配置）和「听过哪些故事」的 `coco_story_history_v1` 列表（`unitId`、最后时间、次数）。清除站点数据会一起清除。
- 不保存：分数、星星、掌握度、排名、逐词正确率、原始录音。对话文字只存在当前页面内存，换故事/刷新即清除。
- 语音朗读由设备/浏览器处理；语音识别可能使用浏览器/操作系统的云端服务，具体取决于设备和浏览器。
- 可选 DeepSeek 仅发送故事名、故事邀请、目标词（开放问题没有目标词）与识别到的英文转写，不发送真实姓名和原始音频。开启代理后 Key 保存在 Cloudflare Secret，不进入前端；直连时 Key 只在本机 `localStorage`。
- 详细代理安全和限制见 [Worker 说明](server/cloudflare-worker/README.md)。

## 9. 文件结构

```text
teacher-coco-ipad/                      # 作为 Git 仓库根目录
├─ index.html                           # 主入口：家长设置 + 无操作故事舞台
├─ story.css                            # 故事书视觉、Coco 动画、响应式、减少动态效果
├─ src/
│  ├─ app.js                            # 学习地图、故事流程、暂停/继续、家长面板、SW 更新
│  ├─ story-engine.js                   # 32 篇 × 4 阶段课程、自选词盒、回应规则
│  ├─ story-scripts.js                  # 32 篇原创绘本剧本：叙事页、词页、开放问题、律动与收尾
│  ├─ speech.js                         # 女声优先的 TTS、自动倾听、代际 token 隔离
│  ├─ ai-tutor.js                       # 可选 DeepSeek/兼容接口接话与本地校验降级
│  ├─ art.js / curriculum.js            # 本地 56 张插画、Coco 角色、词库
├─ server/cloudflare-worker/            # DeepSeek 安全代理 Worker + 部署说明
├─ scripts/build-site.mjs               # 部署构建：只复制运行文件、生成逐提交缓存版本、扫描敏感值
├─ tests/                               # 无依赖 Node 测试（课程、AI、语音、Worker、静态约束）
├─ .github/workflows/deploy-pages.yml   # 推送到 main 自动测试并部署 Pages
├─ manifest.json / sw.js / icons/       # PWA
├─ package.json                         # npm test 脚本，无运行时依赖
├─ legacy-classic.html / styles.css     # 旧版归档，不参与新部署
└─ README.md
```

## 10. 本地运行与测试

无需安装依赖或构建：

```powershell
cd teacher-coco-ipad
python -m http.server 8080 --bind 127.0.0.1
```

电脑打开 `http://127.0.0.1:8080/`。localhost 是安全上下文。iPad 访问局域网 HTTP 通常不能用麦克风，会进入示范模式；真实录音体验要用 HTTPS。

测试（Node.js 20+，无需 `npm install`）：

```powershell
cd teacher-coco-ipad
npm test
```

测试包括：

- 16 周 32 篇数据完整；56 个新词各出现且只首次出现一次；复习词不早于新词；四阶段新词/复习数量 18/6、16/8、15/9、17/7；
- 全部 32 篇绘本的 9 页结构、叙事页、3 个词页的完整覆盖、开放问题、自选词、推荐顺序、幼儿变体识别和温和回应；
- 大模型回复校验与降级；旧朗读回调不打断新朗读；语音识别结果/权限错误/取消；
- Cloudflare Worker CORS、口令、模型固定、输入校验、KV 限流与上游失败降级（模拟上游，不消耗真实 DeepSeek 额度）；
- 儿童舞台只有一个家长按钮，需连续点击两次（1 秒内）；没有长按、答题/星星/掌握/计时器；Coco 动画女生的多种表情标记、图标、文案和无猫头鹰残留；脚本引用元素存在；离线预缓存清单完整。

语音朗读、麦克风权限、iPad 后台行为、GitHub Pages 实际可达性和真实儿童语音识别仍需在目标 iPad/Safari 上验收；自动化测试不能替代真机试用。

## 11. 设计边界

- Coco 是给 3 岁孩子的陪伴式英语故事老师，不是医学、发育评估或言语治疗工具；不宣称「科学证明提分」。
- 「听过」不是「掌握」；不保存学习结论、分数或排名。
- 家长在场、共同注意和现实互动比屏幕时长更重要。孩子不想继续说时，Coco 会示范并继续，不施压。
- DeepSeek 只负责少量文字接话，不负责发音/语音；真人女声需要设备高级语音或另行接入 TTS，见第 4 节。
