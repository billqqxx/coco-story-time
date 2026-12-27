import test from "node:test";
import assert from "node:assert/strict";
import { CURRICULUM } from "../src/curriculum.js";
import { WORD_ART } from "../src/art.js";
import {
  STORY_UNITS,
  STAGES,
  buildStory,
  classifyResponse,
  findMentionedWords,
  getAcceptedAnswers,
  getNextUnit,
  getRecommendedUnit,
  getStages,
  getStoryUnit,
  getUnitsByStage,
  normalizeSpeech,
  openReaction,
  otherReaction,
  resolveCustomWords,
} from "../src/story-engine.js";

test("the long-term path has 4 stages, 32 stories and 2 stories per week", () => {
  assert.equal(STORY_UNITS.length, 32);
  assert.equal(STAGES.length, 4);
  assert.equal(getStages().length, 4);
  for (const stage of STAGES) {
    const units = getUnitsByStage(stage.number);
    assert.equal(units.length, 8);
    assert.ok(units.every((unit) => unit.stage === stage.number));
    assert.ok(stage.title && stage.short && stage.weeks && stage.description);
  }
  assert.equal(Math.min(...STORY_UNITS.map((unit) => unit.week)), 1);
  assert.equal(Math.max(...STORY_UNITS.map((unit) => unit.week)), 16);
  for (let week = 1; week <= 16; week++) {
    assert.equal(STORY_UNITS.filter((unit) => unit.week === week).length, 2);
  }
  assert.deepEqual(STORY_UNITS.map((unit) => unit.order), Array.from({ length: 32 }, (_, index) => index + 1));
});

test("all 56 words are introduced exactly once and never reviewed before they appear", () => {
  const allWords = CURRICULUM.flatMap((day) => day.words.map((word) => word.id));
  const introduced = STORY_UNITS.flatMap((unit) => unit.newIds);
  assert.equal(introduced.length, 56);
  assert.equal(new Set(introduced).size, 56);
  assert.deepEqual([...new Set(introduced)].sort(), [...allWords].sort());

  const seen = new Set();
  for (const unit of STORY_UNITS) {
    assert.equal(unit.focusIds.length, 3);
    for (const id of unit.reviewIds) {
      assert.ok(seen.has(id), `${unit.id}: review word ${id} was not introduced earlier`);
      assert.ok(!unit.newIds.includes(id));
    }
    for (const id of unit.newIds) {
      assert.ok(allWords.includes(id), `${unit.id}: unknown new word ${id}`);
      assert.ok(!seen.has(id), `${unit.id}: ${id} introduced twice`);
      seen.add(id);
    }
  }
});

test("the new-word load eases off while review grows across the four stages", () => {
  const newCounts = [];
  const reviewCounts = [];
  for (const stage of STAGES) {
    const units = getUnitsByStage(stage.number);
    const newTotal = units.reduce((total, unit) => total + unit.newIds.length, 0);
    const reviewTotal = units.reduce((total, unit) => total + unit.reviewIds.length, 0);
    newCounts.push(newTotal);
    reviewCounts.push(reviewTotal);
    assert.equal(newTotal + reviewTotal, 24, "each 8-story stage has 24 word slots");
  }
  assert.deepEqual(newCounts, [18, 16, 15, 7]);
  assert.deepEqual(reviewCounts, [6, 8, 9, 17]);
  for (const unit of STORY_UNITS.filter((item) => item.stage === 4)) {
    assert.ok(unit.newIds.length <= 1);
    assert.ok(unit.reviewIds.length >= 2);
  }
  assert.equal(STORY_UNITS.at(-1).newIds.length, 0);
  assert.equal(STORY_UNITS.at(-1).reviewIds.length, 3);
});

test("every curated story generates complete picture scenes with valid artwork", () => {
  for (const unit of STORY_UNITS) {
    const story = buildStory({ unitId: unit.id, name: "Milo" });
    assert.equal(story.unitId, unit.id);
    assert.equal(story.custom, false);
    assert.equal(story.title, unit.title);
    assert.equal(story.order, unit.order);
    assert.equal(story.focusWords.length, 3);
    assert.deepEqual(story.focusWords.map((word) => word.id), unit.focusIds);
    assert.deepEqual(story.scenes.map((scene) => scene.kind), [
      "welcome", "story", "word", "story", "word", "open", "movement", "word", "closing",
    ]);
    assert.deepEqual(
      story.scenes.filter((scene) => scene.kind === "word").map((scene) => scene.wordId).sort(),
      [...unit.focusIds].sort(),
      `${unit.id}: every planned word must get a story page`
    );
    for (const scene of story.scenes) {
      assert.ok(scene.id && scene.line.length > 5);
      assert.ok(scene.artIds.length >= 1);
      for (const id of scene.artIds) assert.ok(WORD_ART[id], `${unit.id}: missing artwork ${id}`);
      if (scene.kind === "story") {
        assert.equal(scene.interactive, false);
        assert.ok(scene.line.split(/\s+/).length >= 10, `${unit.id}: story narration is too thin`);
        assert.equal(scene.prompt, undefined);
        continue;
      }
      assert.ok(scene.prompt.length > 5);
      assert.ok(scene.retry.length > 5);
      assert.ok(scene.together.length > 5);
      assert.ok(scene.model.length > 5);
      assert.ok(scene.other.length > 5);
      if (scene.kind === "open") {
        assert.equal(scene.acceptAnySpeech, true);
        assert.equal(scene.target, null);
        assert.ok(scene.opens.length >= 2);
        assert.doesNotMatch(scene.prompt, /^Can you say\b/i);
      } else {
        assert.ok(scene.target.word && scene.target.accepted.length >= 1);
        assert.ok(scene.praise.length >= 2);
      }
    }
    assert.match(story.scenes[0].line, /Milo/);
    assert.match(story.scenes[0].line, new RegExp(unit.opening.slice(0, 18).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  }
});

test("each picture-book story has narrated pages, varied interactions and an open question", () => {
  for (const unit of STORY_UNITS) {
    const story = buildStory({ unitId: unit.id });
    const narrated = story.scenes.filter((scene) => scene.kind === "story");
    const opens = story.scenes.filter((scene) => scene.kind === "open");
    assert.equal(narrated.length, 2, `${unit.id}: two narrated story beats before the final page`);
    assert.equal(opens.length, 1, `${unit.id}: one open imagination question`);
    assert.ok(story.scenes.filter((scene) => scene.interactive !== false).length >= 7);
    const prompts = new Set();
    for (const scene of story.scenes.filter((item) => item.kind === "word")) {
      assert.ok(scene.prompt.length > 12);
      assert.ok(scene.line.length > scene.wordEn.length + 15, `${unit.id}/${scene.id}: word page needs narrative context`);
      prompts.add(scene.prompt);
    }
    assert.equal(prompts.size, 3, `${unit.id}: word invitations should not all be identical`);
    assert.match(opens[0].prompt, /anything|think|what|who|how|where/i);
    assert.ok(narrated[1].line.split(/\s+/).length >= 10);
  }
});

test("recommendation is listening history, never a mastery label", () => {
  assert.equal(getRecommendedUnit([]).id, "farm-hello");
  assert.equal(getRecommendedUnit(["farm-hello"]).id, "fruit-picnic");
  assert.equal(getNextUnit("farm-hello").id, "fruit-picnic");
  assert.equal(getNextUnit("toy-party").id, "farm-hello");
  const allHeard = STORY_UNITS.map((unit, index) => ({ unitId: unit.id, lastAt: 100 + index, times: 1 }));
  assert.equal(getRecommendedUnit(allHeard).id, "farm-hello", "the least recently heard story comes back");
  allHeard[0].lastAt = 9999;
  assert.equal(getRecommendedUnit(allHeard).id, "fruit-picnic");
  assert.equal(getRecommendedUnit([{ unitId: "not-a-real-unit", lastAt: 4 }]).id, "farm-hello");
});

test("a parent can open a free word-box story with one, two or three words", () => {
  const one = buildStory({ focusIds: ["duck"], customDomainDay: 1, name: "Milo" });
  assert.equal(one.custom, true);
  assert.equal(one.unitId, null);
  assert.deepEqual(one.focusWords.map((word) => word.id), ["duck"]);
  assert.deepEqual(one.scenes.map((scene) => scene.kind), ["welcome", "word", "movement", "closing"]);

  const two = buildStory({ focusIds: ["fish", "dog"], customDomainDay: 1 });
  assert.deepEqual(two.focusWords.map((word) => word.id), ["fish", "dog"]);
  assert.deepEqual(two.scenes.map((scene) => scene.kind), ["welcome", "word", "word", "movement", "closing"]);

  const invalid = buildStory({ focusIds: ["fish", "dog", "cow"], customDomainDay: 1 });
  assert.deepEqual(invalid.focusWords.map((word) => word.id), ["fish", "dog", "cow"]);
  assert.deepEqual(buildStory({ focusIds: ["duck", "dog"], customDomainDay: 2 }).focusWords.map((word) => word.id), ["apple", "banana", "orange"]);
  assert.equal(resolveCustomWords(1, ["dog", "dog", "nope"])[0].id, "dog");
  assert.equal(resolveCustomWords(1, ["dog", "dog", "nope"]).length, 1);
});

test("legacy theme-only calls map onto the first story in that domain", () => {
  assert.equal(buildStory({ themeDay: 1 }).unitId, "farm-hello");
  assert.equal(buildStory({ themeDay: 3 }).unitId, "colorful-farm");
  assert.equal(buildStory({ themeDay: 7 }).unitId, "count-fruit");
  assert.equal(buildStory({ unitId: "does-not-exist" }).unitId, "farm-hello");
  assert.equal(getStoryUnit("custom"), STORY_UNITS[0]);
});

test("names are bounded and markup is stripped from spoken story text", () => {
  const story = buildStory({ unitId: "colors-garden", name: "  <Milo>\n  " });
  assert.equal(story.name, "Milo");
  assert.ok(story.scenes[0].line.includes(", Milo!"));
  assert.ok(!story.scenes[0].line.includes("<"));
  assert.equal(buildStory({ unitId: "colors-garden", name: "a".repeat(80) }).name.length, 20);
});

test("speech classification is gentle and accepts toddler variants", () => {
  const story = buildStory({ unitId: "farm-hello" });
  const dogScene = story.scenes.find((scene) => scene.kind === "word" && scene.wordId === "dog");
  const catScene = story.scenes.find((scene) => scene.kind === "word" && scene.wordId === "cat");
  assert.ok(dogScene && catScene);
  const dog = dogScene.target;
  assert.equal(normalizeSpeech("  Doggy!! "), "doggy");
  assert.equal(classifyResponse("doggy", [], dog), "target");
  assert.equal(classifyResponse("woof woof", [], dog), "target");
  assert.equal(classifyResponse("I see a dog!", [], dog), "target");
  assert.equal(classifyResponse("banana", [], dog), "other");
  assert.equal(classifyResponse("", [], dog), "none");
  assert.equal(classifyResponse("", ["cat"], catScene.target), "target");
  assert.ok(getAcceptedAnswers({ word: "feet" }).includes("foot"));
  assert.ok(getAcceptedAnswers({ word: "cat" }).includes("meow"));
  assert.ok(getAcceptedAnswers({ word: "mom" }).includes("mama"));
  assert.ok(getAcceptedAnswers({ word: "banana" }).includes("nana"));
});

test("the story recognizes other words without calling a child wrong", () => {
  const mentioned = findMentionedWords("I said cat and dog!");
  assert.deepEqual(mentioned.map((word) => word.en), ["Dog", "Cat"]);
  assert.deepEqual(findMentionedWords("hello"), []);
  const story = buildStory({ unitId: "farm-hello" });
  const dogScene = story.scenes.find((scene) => scene.kind === "word" && scene.wordId === "dog");
  const reply = otherReaction(dogScene, mentioned[1], 1);
  assert.match(reply, /Cat/);
  assert.doesNotMatch(reply, /\b(wrong|mistake|failed|bad|score)\b/i);
});

test("local reactions across all 32 stories never shame a child", () => {
  const banned = /\b(wrong|mistake|failed|failure|bad|stupid|score|test|mastered|try harder)\b/i;
  for (const unit of STORY_UNITS) {
    const story = buildStory({ unitId: unit.id });
    for (const scene of story.scenes) {
      if (scene.interactive === false) continue;
      const phrases = [scene.retry, scene.together, scene.model, scene.other];
      if (scene.kind === "open") phrases.push(...scene.opens);
      else if (Array.isArray(scene.praise)) phrases.push(...scene.praise);
      for (const phrase of phrases) {
        assert.ok(phrase.length > 0);
        assert.doesNotMatch(phrase, banned, `${unit.id}/${scene.id}: ${phrase}`);
      }
    }
  }
});

test("open story questions welcome any idea and can pick up a mentioned word", () => {
  const story = buildStory({ unitId: "farm-hello" });
  const open = story.scenes.find((scene) => scene.kind === "open");
  assert.equal(open.acceptAnySpeech, true);
  assert.equal(openReaction(open, null, 0), open.opens[0]);
  assert.match(openReaction(open, { en: "Duck" }, 1), /^Duck! /);
  assert.match(openReaction(open, null, 1), /Coco/);
});
