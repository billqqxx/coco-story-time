import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { renderCoco } from "../src/art.js";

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
    "./src/story-engine.js", "./src/story-scripts.js", "./src/lesson-guide.js", "./src/picture-books.js", "./src/picture-art.js",
    "./src/speech.js", "./src/ai-tutor.js", "./manifest.json",
  ]) {
    assert.ok(sw.includes(`"${asset}"`), `Service Worker is missing ${asset}`);
  }
  for (const asset of ["./index.html", "./story.css", "./src/app.js", "./src/story-engine.js", "./src/story-scripts.js", "./src/picture-books.js", "./src/picture-art.js"]) {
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
  assert.match(buildScript, /coco-story-v7/);
  assert.ok(fs.existsSync(path.join(root, "scripts/build-site.mjs")));
});

test("Coco is restored to the original animated owl teacher", () => {
  for (const mood of ["idle", "speaking", "listening", "cheering", "resting"]) {
    const markup = renderCoco(mood, "coco-stage");
    assert.match(markup, new RegExp(`data-mood="${mood}"`));
    assert.match(markup, /Teacher Coco mascot/);
    assert.match(markup, /coco-beak-lower/);
    assert.match(markup, /coco-wing-right/);
    assert.doesNotMatch(markup, /动画女老师|coco-arms-cheer|coco-mouth-talk/);
  }
  const icon = fs.readFileSync(path.join(root, "icons/icon.svg"), "utf8");
  assert.match(icon, /Owl/);
  assert.doesNotMatch(icon, /coco-arms-cheer/);
  const css = fs.readFileSync(path.join(root, "story.css"), "utf8");
  assert.match(css, /data-mood="speaking"][^{]*\.coco-beak-lower/);
  assert.match(css, /data-mood="speaking"][^{]*\.coco-wing-right/);
  assert.doesNotMatch(css, /coco-arms-cheer|coco-mouth-talk/);
  const aiTutor = fs.readFileSync(path.join(root, "src/ai-tutor.js"), "utf8");
  assert.match(aiTutor, /warm, playful owl teacher/);
});

test("the parent corner opens with two consecutive taps, never a long press", () => {
  assert.match(html, /家长 · 连点两次/);
  assert.doesNotMatch(html, /长按/);
  assert.doesNotMatch(app, /holdTimer|holdOpened|pointerdown|长按/);
  assert.match(app, /parentTapCount/);
  assert.match(app, /parentTapCount >= 2/);
  assert.match(app, /is-priming/);
  assert.match(app, /\},\s*1000\)/);
  const css = fs.readFileSync(path.join(root, "story.css"), "utf8");
  const parentRule = css.slice(css.indexOf(".parent-hold {"), css.indexOf(".parent-hold:hover"));
  assert.match(parentRule, /user-select:\s*none/);
  assert.match(parentRule, /touch-action:\s*manipulation/);
  assert.doesNotMatch(css, /\.is-holding/);
});

test("the story stage is full-screen: artwork underneath, one-line caption above, owl floating over the art", () => {
  const layer = html.match(/<div id="sceneLayer"[\s\S]*?<\/div>\s*<div id="speechCloud"/);
  assert.ok(layer, "sceneLayer should wrap art and owl, with speechCloud following it");
  const markup = layer[0];
  const artAt = markup.indexOf('id="sceneArt"');
  const owlAt = markup.indexOf('id="cocoAvatar"');
  assert.ok(artAt > 0 && owlAt > artAt, "owl must come after the artwork so it is layered on top");
  assert.doesNotMatch(html, /class="teacher-side"/, "old side-by-side teacher column should be gone");

  const css = fs.readFileSync(path.join(root, "story.css"), "utf8");
  const start = css.indexOf("/* ---------- Full-screen storybook layout ---------- */");
  const end = css.indexOf("/* ---------- Motion ---------- */", start);
  assert.ok(start > 0 && end > start);
  const layout = css.slice(start, end);
  assert.match(layout, /\.stage\s*\{[^}]*position:\s*absolute;[^}]*inset:\s*0;/s);
  assert.match(layout, /\.scene-card\s*\{[^}]*width:\s*100%;[^}]*height:\s*100%;[^}]*border:\s*0;/s);
  assert.match(layout, /\.scene-layer\s*\{[^}]*width:\s*min\(100vw,\s*150dvh\);[^}]*height:\s*100dvh;/s);
  assert.match(layout, /\.scene-art \.picture-stage\s*\{[^}]*inset:\s*0;[^}]*width:\s*100%;[^}]*height:\s*100%;/s);
  assert.match(layout, /\.scene-layer \.coco-avatar-host\s*\{[^}]*position:\s*absolute;[^}]*z-index:\s*6;/s);
  assert.match(layout, /\.scene-card > \.speech-cloud\s*\{[^}]*position:\s*absolute;[^}]*top:/s);
  assert.match(layout, /\.scene-card \.scene-line\s*\{[^}]*white-space:\s*nowrap;/s);
  assert.match(layout, /@media \(orientation: portrait\)[\s\S]*?\.scene-layer\s*\{[^}]*aspect-ratio:\s*520 \/ 400;/s);
  const captionRule = layout.match(/\.scene-card > \.speech-cloud\s*\{[\s\S]*?\n\}/)?.[0] || "";
  assert.match(captionRule, /left:\s*50%;/, "caption should start at the horizontal center");
  assert.match(captionRule, /transform:\s*translateX\(-50%\);/, "caption should be shifted left by half its own width to be truly centered");
  assert.match(captionRule, /justify-content:\s*center;/, "caption content should be centered even if it is shorter than the bar");
  assert.match(captionRule, /border:\s*0;/, "caption should have no visible frame");
  assert.match(captionRule, /background:\s*transparent;/, "caption must sit directly on the artwork without a white bubble");
  assert.match(captionRule, /box-shadow:\s*none;/);
  assert.match(captionRule, /backdrop-filter:\s*none;/);
  assert.doesNotMatch(captionRule, /background:\s*rgba\(/, "caption must not retain an opaque fill");
  const lineRule = layout.match(/\.scene-card \.scene-line\s*\{[\s\S]*?\n\}/)?.[0] || "";
  assert.match(lineRule, /min-width:\s*0;/, "single-line text must be allowed to shrink inside the flex caption");
  assert.match(lineRule, /max-width:\s*100%;/);
  assert.match(lineRule, /text-align:\s*center;/);
  assert.match(lineRule, /text-shadow:/, "outlined/shadowed text keeps captions legible without a bubble");
  assert.match(layout, /\[data-caption-tone="light"\] \.scene-card \.scene-line\s*\{[^}]*color:\s*#fffdf1;/s);
  assert.match(layout, /\[data-caption-tone="dark"\] \.scene-card \.scene-line\s*\{[^}]*color:\s*#143d34;/s);
  assert.match(css, /@keyframes pictureWordsIn[^\n]*translateX\(-50%\)[^\n]*translateX\(-50%\)/, "caption entrance animation must preserve horizontal centering");

  assert.match(app, /function fitSceneLine\(\)/);
  assert.match(app, /line\.scrollWidth > line\.clientWidth/);
  assert.match(app, /line\.style\.fontSize = `\$\{size\}px`/);
  assert.match(app, /font-size/);
  assert.ok((app.match(/fitSceneLine\(\);/g) || []).length >= 4, "caption should refit on scene, reactions, ending and resize");
  assert.match(app, /addEventListener\("resize", scheduleCaptionFit\)/);
  assert.match(app, /dataset\.captionTone = scene\.captionTone/, "scene tone should be applied when each page is shown");
});
