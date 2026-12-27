import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "_site");
// GitHub Actions sets GITHUB_SHA; Cloudflare Pages sets CF_PAGES_COMMIT_SHA.
// The timestamp fallback keeps manual builds cache-busted too.
const buildTagSource = process.env.GITHUB_SHA || process.env.CF_PAGES_COMMIT_SHA || process.env.BUILD_TAG || Date.now().toString(36);
const buildTag = String(buildTagSource).replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 12) || "local";

function copy(relative) {
  const from = path.join(root, relative);
  const to = path.join(out, relative);
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.cpSync(from, to, { recursive: true });
}

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

for (const file of ["index.html", "story.css", "manifest.json", "sw.js"]) copy(file);
for (const directory of ["src", "icons"]) copy(directory);

// Every deployment gets a distinct cache name. The source sw.js stays at v4 so
// local previews work, while each GitHub Actions deploy installs a fresh cache.
const swPath = path.join(out, "sw.js");
const swSource = fs.readFileSync(swPath, "utf8");
if (!swSource.includes('"coco-story-v4"')) throw new Error("sw.js CACHE_NAME template changed; update scripts/build-site.mjs");
fs.writeFileSync(swPath, swSource.replace('"coco-story-v4"', `"coco-story-${buildTag}"`));

// A harmless build marker makes it easy to check which commit the iPad opened.
const indexPath = path.join(out, "index.html");
const indexSource = fs.readFileSync(indexPath, "utf8");
if (!indexSource.includes("</head>")) throw new Error("index.html is missing </head>");
fs.writeFileSync(indexPath, indexSource.replace("</head>", `  <meta name="coco-build" content="${buildTag}" />\n</head>`));

// Static Pages files must never contain server secrets or a user's DeepSeek key.
const forbidden = /DEEPSEEK_API_KEY|sk-[A-Za-z0-9]{8,}/;
for (const relative of ["index.html", ...fs.readdirSync(path.join(out, "src")).map((name) => `src/${name}`)]) {
  const absolute = path.join(out, relative);
  if (!fs.statSync(absolute).isFile()) continue;
  if (forbidden.test(fs.readFileSync(absolute, "utf8"))) {
    throw new Error(`Refusing to publish a secret-looking value in ${relative}`);
  }
}

console.log(`Built _site (${buildTag}) from the runtime files only.`);
