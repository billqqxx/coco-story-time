import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  PICTURE_BOOKS,
  buildPictureBook,
  getNextPictureBook,
  getRecommendedPictureBook,
} from "../src/picture-books.js";
import { PICTURE_SCENE_KEYS, renderPictureScene } from "../src/picture-art.js";
import { classifyResponse, openReaction } from "../src/story-engine.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const css = fs.readFileSync(path.join(root, "story.css"), "utf8");
const app = fs.readFileSync(path.join(root, "src/app.js"), "utf8");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const artSource = fs.readFileSync(path.join(root, "src/picture-art.js"), "utf8");

test("Season One has six distinct hand-written books with complete story arcs", () => {
  assert.equal(PICTURE_BOOKS.length, 6);
  assert.equal(new Set(PICTURE_BOOKS.map((book) => book.id)).size, 6);
  assert.equal(new Set(PICTURE_BOOKS.map((book) => book.titleCn)).size, 6);
  const allScenes = PICTURE_BOOKS.flatMap((book) => book.scenes);
  assert.equal(allScenes.length, 39);
  assert.equal(new Set(allScenes.map((scene) => scene.id)).size, allScenes.length);
  for (const book of PICTURE_BOOKS) {
    assert.ok(book.scenes.length >= 6, `${book.id} should have at least six pages`);
    assert.ok(book.words.length >= 5, `${book.id} has too few story phrases`);
    assert.ok(book.tagline.length > 10);
    assert.equal(book.scenes[0].kind, "picture");
    assert.ok(book.scenes.every((scene) => scene.kind === "picture"), "picture books must not contain flashcard scenes");
    assert.ok(book.scenes.every((scene) => !("wordEn" in scene)), "no isolated word-page fields");
  }
});

test("every listed phrase grows out of the story dialogue and prompts", () => {
  for (const book of PICTURE_BOOKS) {
    const storyText = book.scenes.map((scene) => `${scene.line} ${scene.prompt || ""}`).join(" ").toLowerCase();
    for (const word of book.words) {
      assert.ok(storyText.includes(word.en.toLowerCase()), `${book.id}: ${word.en} is not in the story text`);
    }
  }
});

test("each narration line is short enough to be shown complete on one screen line", () => {
  const lines = PICTURE_BOOKS.flatMap((book) => book.scenes.map((scene) => scene.line));
  assert.ok(lines.length === 39);
  assert.ok(lines.every((line) => !/[\r\n]/.test(line)), "captions must not contain manual line breaks");
  assert.ok(lines.every((line) => line.length <= 78), `longest caption: ${Math.max(...lines.map((line) => line.length))} characters`);
  assert.ok(lines.every((line) => line.length >= 35), "story captions should still carry a complete narrative beat");
});

test("caption tones follow the artwork: night and rainy tops use light text, daylight scenes use dark text", () => {
  for (const book of PICTURE_BOOKS) {
    assert.ok(book.captionTone === "light" || book.captionTone === "dark");
    assert.ok(book.scenes.every((scene) => scene.captionTone === "light" || scene.captionTone === "dark"), `${book.id}: every scene needs a caption tone`);
  }
  const toneOf = (bookId, sceneId) => PICTURE_BOOKS.find((book) => book.id === bookId).scenes.find((scene) => scene.id === sceneId).captionTone;
  assert.equal(toneOf("little-star", "little-star-falling"), "light");
  assert.equal(toneOf("sleepy-seed", "sleepy-seed-yellow"), "dark");
  assert.equal(toneOf("duck-quack", "duck-quack-pond"), "dark");
  assert.equal(toneOf("duck-quack", "duck-quack-bye-bye"), "light");
  assert.equal(toneOf("rainbow-umbrella", "rainbow-umbrella-drip"), "light");
  assert.equal(toneOf("rainbow-umbrella", "rainbow-umbrella-rainbow"), "dark");
  assert.equal(toneOf("fox-mitten", "fox-mitten-snow"), "dark");
  assert.equal(toneOf("fox-mitten", "fox-mitten-friend"), "light");
  const tones = PICTURE_BOOKS.flatMap((book) => book.scenes.map((scene) => scene.captionTone));
  assert.ok(tones.includes("light") && tones.includes("dark"));
});

test("interaction is varied: guided speaking plus an accepting open question in every book", () => {
  const kinds = new Set();
  for (const book of PICTURE_BOOKS) {
    const openPages = book.scenes.filter((scene) => scene.acceptAnySpeech);
    const speakingPages = book.scenes.filter((scene) => !scene.acceptAnySpeech);
    assert.ok(openPages.length >= 1, `${book.id} needs an open idea question`);
    assert.ok(speakingPages.length >= 4, `${book.id} needs guided participation throughout`);
    for (const scene of speakingPages) {
      assert.ok(scene.target && scene.target.accepted.includes(scene.target.word), `${scene.id}: target must accept its own answer`);
      assert.match(scene.prompt, /\?/, `${scene.id}: invitation should ask, not command`);
      assert.ok(scene.praise.length >= 1 && scene.together && scene.retry, `${scene.id}: missing story-specific feedback`);
      assert.ok(!/标准答案|答对了|错误/.test(scene.prompt), "should not feel like a quiz");
      if (/Can you say/.test(scene.prompt)) kinds.add("call-and-response");
      if (/blow|stretch|call|cheer|bounce|jump/.test(scene.prompt)) kinds.add("action-or-cheer");
      if (/What do you think|How do you think|What would you like|What do you see/.test(scene.prompt)) kinds.add("imagination");
    }
    for (const scene of openPages) {
      assert.equal(scene.target, null);
      assert.ok(scene.opens.length >= 2, `${scene.id}: open responses should accept different ideas`);
      assert.ok(scene.together && scene.model, `${scene.id}: open page needs a demonstration path`);
      kinds.add("open-idea");
    }
  }
  for (const kind of ["call-and-response", "action-or-cheer", "imagination", "open-idea"]) {
    assert.ok(kinds.has(kind), `missing interaction type: ${kind}`);
  }
});

test("each of the 39 pages has its own scene illustration with motion classes styled in CSS", () => {
  const wanted = PICTURE_BOOKS.flatMap((book) => book.scenes.map((scene) => scene.pictureKey));
  assert.deepEqual([...PICTURE_SCENE_KEYS].sort(), [...wanted].sort());
  const seen = new Set();
  for (const book of PICTURE_BOOKS) {
    for (const scene of book.scenes) {
      const markup = renderPictureScene(scene.pictureKey);
      assert.match(markup, /^<div class="picture-stage"/, scene.pictureKey);
      assert.match(markup, /<svg[\s\S]*<\/svg>/, scene.pictureKey);
      assert.match(markup, /preserveAspectRatio="xMidYMid slice"/, `${scene.pictureKey}: should cover the full-screen stage`);
      assert.match(markup, /class="p-[a-z-]+/, `${scene.pictureKey}: no motion classes`);
      assert.doesNotMatch(markup, /<image\b|href="https?:|src="https?:/, "no external images");
      for (const match of markup.matchAll(/class="([^"]+)"/g)) {
        for (const className of match[1].split(/\s+/)) {
          if (className.startsWith("p-")) {
            seen.add(className);
            assert.ok(css.includes(`.${className}`), `${className} used in ${scene.pictureKey} has no CSS`);
          }
        }
      }
    }
  }
  assert.ok(seen.size >= 50, "scenes should use a rich set of motions");
  assert.doesNotMatch(artSource, /https?:\/\/(?!www\.w3\.org\/2000\/svg)/, "no stock or remote art");
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /\.picture-stage\s*\{/);
});

test("picture-book builder returns the story shape used by the player", () => {
  const story = buildPictureBook({ bookId: "duck-quack", name: "Momo" });
  assert.equal(story.bookId, "duck-quack");
  assert.equal(story.unitId, null);
  assert.equal(story.titleCn, "小鸭子找嘎嘎");
  assert.equal(story.name, "Momo");
  assert.equal(story.scenes.length, 7);
  assert.ok(story.focusWords.some((word) => word.en === "quack"));
  assert.ok(story.scenes.every((scene) => scene.interactive === true && scene.pictureKey && scene.line));
});

test("story answers with natural phrasing are accepted, off-topic words are never treated as wrong, and open pages always have a fallback", () => {
  const star = buildPictureBook({ bookId: "little-star" });
  const home = star.scenes.find((scene) => scene.target?.word === "home");
  assert.equal(classifyResponse("I want to go home!", [], home.target), "target");
  const thanks = star.scenes.find((scene) => scene.target?.word === "thank you");
  assert.equal(classifyResponse("Thank you, Coco!", [], thanks.target), "target");
  const hello = star.scenes.find((scene) => scene.target?.word === "hello");
  assert.equal(classifyResponse("banana", [], hello.target), "other");
  assert.equal(hello.praise.length, 2);
  for (const book of PICTURE_BOOKS) {
    for (const scene of book.scenes.filter((item) => item.acceptAnySpeech)) {
      assert.match(openReaction(scene, null, 0), /[.!]/);
      assert.match(openReaction(scene, null, 1), /[.!]/);
    }
  }
});

test("picture-book recommendation reads unseen books first and cycles without losing history", () => {
  assert.equal(getRecommendedPictureBook([]).id, "little-star");
  assert.equal(getRecommendedPictureBook([{ bookId: "little-star", lastAt: 10, times: 1 }]).id, "duck-quack");
  const history = PICTURE_BOOKS.map((book, index) => ({ bookId: book.id, lastAt: 100 + index, times: 1 }));
  assert.equal(getRecommendedPictureBook(history).id, "little-star");
  assert.equal(getNextPictureBook("little-star").id, "duck-quack");
  assert.notEqual(getRecommendedPictureBook(history).id, getRecommendedPictureBook([...history, { bookId: "little-star", lastAt: 999, times: 2 }]).id);
});

test("the app defaults to the animated picture-book theater and keeps the vocabulary route optional", () => {
  assert.match(html, /id="trackToggle"/);
  assert.match(html, /原创动画绘本/);
  assert.match(app, /track:\s*"theater"/);
  assert.match(app, /bookId:\s*"little-star"/);
  assert.match(app, /source\.track === "words" \? "words" : "theater"/);
  assert.match(app, /buildPictureBook\(\{ bookId: selectedBookId/);
  assert.match(app, /renderPictureScene\(scene\.pictureKey\)/);
  assert.match(app, /recordBookRead\(currentStory\.bookId\)/);
  assert.match(app, /getRecommendedPictureBook\(bookHistory\)/);
  assert.match(app, /data-track="words"[^>]*>📚 32 篇词汇复习/);
  assert.match(app, /selectedTrack === "theater"[\s\S]{0,80}buildPictureBook/);
});
