import test from "node:test";
import assert from "node:assert/strict";
import { PICTURE_BOOKS, buildPictureBook } from "../src/picture-books.js";
import { STORY_UNITS, buildStory } from "../src/story-engine.js";
import { getLessonGuide, getPhonicsCue } from "../src/lesson-guide.js";

test("every picture book has a complete ESL teacher lesson guide", () => {
  for (const book of PICTURE_BOOKS) {
    const story = buildPictureBook({ bookId: book.id, name: "Milo" });
    const guide = getLessonGuide(story);
    assert.ok(guide, `${book.id} missing guide`);
    assert.ok(guide.cefr.includes("Pre-A1"));
    assert.ok(guide.objective.length > 10);
    assert.ok(Array.isArray(guide.frames) && guide.frames.length >= 3);
    assert.ok(guide.phonics && guide.phonics.sound && guide.phonics.letters && guide.phonics.examples.length >= 2);
    assert.ok(guide.tpr.length > 10);
    assert.ok(guide.warmup.length > 10);
    assert.ok(guide.extension.length > 10);
  }
});

test("every one of the 32 curriculum stories and custom word boxes generates a complete teacher guide", () => {
  for (const unit of STORY_UNITS) {
    const story = buildStory({ unitId: unit.id });
    const guide = getLessonGuide(story);
    assert.ok(guide, `${unit.id} missing guide`);
    assert.ok(guide.cefr.includes(`Stage ${unit.stage}`));
    assert.ok(guide.frames.length >= 2);
    assert.ok(guide.phonics.letters.length >= 1);
    assert.ok(guide.tpr.length > 10);
    assert.ok(guide.extension.length > 10);
  }

  const custom = buildStory({ focusIds: ["apple", "banana"], customDomainDay: 2 });
  const customGuide = getLessonGuide(custom);
  assert.ok(customGuide.objective.includes("Apple"));
  assert.ok(customGuide.frames.length >= 2);
});

test("phonics cue generates gentle initial sound scaffolding", () => {
  assert.equal(getPhonicsCue("Dog"), "/d/, /d/, Dog!");
  assert.equal(getPhonicsCue("Sheep"), "/ʃ/, /ʃ/, Sheep!");
  assert.equal(getPhonicsCue("Quack"), "/kw/, /kw/, Quack!");
  assert.equal(getPhonicsCue(""), "");
});
