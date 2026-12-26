import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const app = fs.readFileSync(path.join(root, "src/app.js"), "utf8");

test("every element requested by the app exists once in the page", () => {
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
  const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
  assert.deepEqual(duplicates, []);
  const used = [...app.matchAll(/\$\("([^"]+)"\)/g)].map((match) => match[1]);
  const missing = [...new Set(used)].filter((id) => !ids.includes(id));
  assert.deepEqual(missing, []);
});

test("the child-facing stage has no task buttons, options, stars or scores", () => {
  const start = html.indexOf('<section id="storyView"');
  const end = html.indexOf("<!-- Parent-only sheet", start);
  assert.ok(start > 0 && end > start);
  const childStage = html.slice(start, end);
  const buttonIds = [...childStage.matchAll(/<button\b[^>]*\sid="([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(buttonIds, ["parentHold"]);
  assert.equal((childStage.match(/<button\b/g) || []).length, 1);
  assert.doesNotMatch(childStage, /type="(?:text|number|range|checkbox)"/);
  assert.doesNotMatch(childStage, /data-action|data-word-id|data-theme/);
  assert.doesNotMatch(childStage, /已掌握|跟读得分|星星|选择答案/);
});

test("the new app does not retain the old mastery, star or timer machinery", () => {
  const code = app.replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, "");
  assert.doesNotMatch(code, /awardStars|practicedWords|sessionStars|mastery|totalMinutes|streak/);
  assert.doesNotMatch(app, /已掌握|跟读单词|奖励星星|连续打卡/);
  assert.doesNotMatch(code, /setInterval\s*\(/);
});

test("the offline precache lists every local script imported by the new app", () => {
  const sw = fs.readFileSync(path.join(root, "sw.js"), "utf8");
  for (const asset of [
    "./index.html", "./story.css", "./src/app.js", "./src/art.js", "./src/curriculum.js",
    "./src/story-engine.js", "./src/speech.js", "./src/ai-tutor.js", "./manifest.json",
  ]) {
    assert.ok(sw.includes(`"${asset}"`), `Service Worker is missing ${asset}`);
  }
  for (const asset of ["./index.html", "./story.css", "./src/app.js", "./src/story-engine.js"]) {
    assert.ok(fs.existsSync(path.join(root, asset)), `missing ${asset}`);
  }
});

test("the app actually registers the Service Worker and defers update reloads during a story", () => {
  assert.match(app, /serviceWorker\.register\("\.\/sw\.js"/);
  assert.match(app, /controllerchange/);
  assert.match(app, /Never interrupt Coco mid-story/);
  assert.match(app, /pendingUpdateReload/);
});

test("GitHub Pages deploy uses the tested runtime-only build script and no secrets", () => {
  const workflow = fs.readFileSync(path.join(root, ".github/workflows/deploy-pages.yml"), "utf8");
  const buildScript = fs.readFileSync(path.join(root, "scripts/build-site.mjs"), "utf8");
  assert.match(workflow, /node scripts\/build-site\.mjs/);
  assert.match(workflow, /actions\/deploy-pages@v4/);
  assert.doesNotMatch(workflow, /DEEPSEEK_API_KEY\s*[:=]\s*["']?[A-Za-z0-9]/);
  assert.match(buildScript, /DEEPSEEK_API_KEY/);
  assert.match(buildScript, /coco-story-v3/);
  assert.ok(fs.existsSync(path.join(root, "scripts/build-site.mjs")));
});
