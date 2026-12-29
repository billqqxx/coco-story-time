import { WORD_ART, renderCoco } from "./art.js";
import {
  buildStory,
  classifyResponse,
  findMentionedWords,
  getRecommendedUnit,
  getStages,
  getStoryUnit,
  getUnitsByStage,
  getTheme,
  getThemeList,
  openReaction,
  otherReaction,
} from "./story-engine.js";
import {
  SoundCues,
  SpeechListener,
  VoicePlayer,
  getEnglishVoices,
  getSpeechCapabilities,
} from "./speech.js";
import { TutorAI, isUnsafeText } from "./ai-tutor.js";
import { PICTURE_BOOKS, buildPictureBook, getPictureBook, getRecommendedPictureBook } from "./picture-books.js";
import { renderPictureScene } from "./picture-art.js";

const $ = (id) => document.getElementById(id);
const dom = {
  setupView: $("setupView"),
  storyView: $("storyView"),
  heroCoco: $("heroCoco"),
  capabilityChips: $("capabilityChips"),
  childName: $("childName"),
  trackToggle: $("trackToggle"),
  pathLegendTitle: $("pathLegendTitle"),
  pathLegendHint: $("pathLegendHint"),
  recommendedBtn: $("recommendedBtn"),
  stageTabs: $("stageTabs"),
  stageNote: $("stageNote"),
  storyPicker: $("storyPicker"),
  customWordsDetails: $("customWordsDetails"),
  customDomainSelect: $("customDomainSelect"),
  wordPicker: $("wordPicker"),
  focusSummary: $("focusSummary"),
  clearCustomWords: $("clearCustomWords"),
  storyPreview: $("storyPreview"),
  voiceSelect: $("voiceSelect"),
  voiceRate: $("voiceRate"),
  rateLabel: $("rateLabel"),
  voiceTest: $("voiceTest"),
  aiEnabled: $("aiEnabled"),
  aiFields: $("aiFields"),
  aiBaseUrl: $("aiBaseUrl"),
  aiKey: $("aiKey"),
  aiModel: $("aiModel"),
  setupError: $("setupError"),
  startStoryBtn: $("startStoryBtn"),
  storyTitleLabel: $("storyTitleLabel"),
  storyProgress: $("storyProgress"),
  parentHold: $("parentHold"),
  sceneCard: $("sceneCard"),
  speechCloud: $("speechCloud"),
  sceneArt: $("sceneArt"),
  sceneLine: $("sceneLine"),
  cocoAvatar: $("cocoAvatar"),
  turnIndicator: $("turnIndicator"),
  turnText: $("turnText"),
  finishRibbon: $("finishRibbon"),
  parentSheet: $("parentSheet"),
  sheetCloseBtn: $("sheetCloseBtn"),
  parentStatus: $("parentStatus"),
  storyLog: $("storyLog"),
  resumeStoryBtn: $("resumeStoryBtn"),
  restartStoryBtn: $("restartStoryBtn"),
  changeStoryBtn: $("changeStoryBtn"),
  toast: $("toast"),
};

const CONFIG_KEY = "coco_story_config_v1";
const LEGACY_KEY = "teacher_coco_state_v1";
const HISTORY_KEY = "coco_story_history_v1";
const BOOK_HISTORY_KEY = "coco_picture_books_v1";
const LEGACY_THEME_UNITS = {
  1: "farm-hello",
  2: "fruit-picnic",
  3: "colorful-farm",
  4: "my-face",
  5: "love-family",
  6: "weather-sun-rain",
  7: "count-fruit",
};
const DEFAULT_CONFIG = {
  name: "",
  track: "theater",
  bookId: "little-star",
  unitId: "farm-hello",
  customDomainDay: 1,
  focusIds: [],
  voiceURI: "",
  voiceRate: 0.84,
  waitPace: "standard",
  aiEnabled: false,
  aiBaseUrl: "",
  aiKey: "",
  aiModel: "deepseek-chat",
};

const WAIT_PACE_MS = {
  gentle: { first: 7500, retry: 6800, demo: 3000 },
  standard: { first: 6000, retry: 5600, demo: 2500 },
  lively: { first: 4500, retry: 4200, demo: 2000 },
};

const TURN_TEXT = {
  speaking: "Coco 正在讲故事…",
  listening: "Coco 在认真听宝宝说…",
  thinking: "Coco 在想怎么回应…",
  demo: "跟着 Coco 说一说 · 示范模式",
  quiet: "Coco 在等宝宝…",
  paused: "故事暂停休息一下",
  finished: "故事讲完啦",
};

function clampRate(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return DEFAULT_CONFIG.voiceRate;
  return Math.max(0.65, Math.min(1, Math.round(number * 100) / 100));
}

function normalizeConfig(raw = {}) {
  const source = raw && typeof raw === "object" ? raw : {};
  const mappedUnit = source.unitId || LEGACY_THEME_UNITS[Number(source.themeDay)] || DEFAULT_CONFIG.unitId;
  const unit = getStoryUnit(mappedUnit);
  const requestedCustomDay = Number(source.customDomainDay || source.themeDay);
  const customTheme = getTheme(requestedCustomDay >= 1 && requestedCustomDay <= 7 ? requestedCustomDay : unit.domainDay);
  const customDomainDay = customTheme.day;
  const validIds = new Set(customTheme.words.map((word) => word.id));
  const focusIds = Array.isArray(source.focusIds)
    ? source.focusIds.filter((id, index, all) => validIds.has(id) && all.indexOf(id) === index).slice(0, 3)
    : [];
  const book = PICTURE_BOOKS.find((item) => item.id === source.bookId) || PICTURE_BOOKS[0];
  const waitPace = WAIT_PACE_MS[source.waitPace] ? source.waitPace : DEFAULT_CONFIG.waitPace;
  return {
    name: String(source.name || "").replace(/[\u0000-\u001f<>]/g, "").trim().slice(0, 20),
    track: source.track === "words" ? "words" : "theater",
    bookId: book.id,
    unitId: unit.id,
    customDomainDay,
    focusIds,
    voiceURI: String(source.voiceURI || ""),
    voiceRate: clampRate(source.voiceRate),
    waitPace,
    aiEnabled: Boolean(source.aiEnabled),
    aiBaseUrl: String(source.aiBaseUrl ?? DEFAULT_CONFIG.aiBaseUrl).trim(),
    aiKey: String(source.aiKey || ""),
    aiModel: String(source.aiModel || DEFAULT_CONFIG.aiModel).trim() || DEFAULT_CONFIG.aiModel,
  };
}

function loadConfig() {
  try {
    const raw = localStorage.getItem(CONFIG_KEY);
    if (raw) return normalizeConfig(JSON.parse(raw));
    const legacyRaw = localStorage.getItem(LEGACY_KEY);
    if (legacyRaw) {
      const legacy = JSON.parse(legacyRaw);
      const profile = legacy.profile || {};
      const ai = legacy.aiConfig || {};
      return normalizeConfig({
        name: profile.name && profile.name !== "宝贝" ? profile.name : "",
        voiceURI: profile.voiceURI || "",
        voiceRate: profile.voiceRate || DEFAULT_CONFIG.voiceRate,
        aiEnabled: Boolean(ai.enabled),
        aiBaseUrl: ai.baseUrl || "",
        aiKey: ai.apiKey || "",
        aiModel: ai.model || "deepseek-chat",
      });
    }
  } catch {
    // A blocked or malformed localStorage should not stop a story from starting.
  }
  return normalizeConfig(DEFAULT_CONFIG);
}

let config = loadConfig();
let history = loadHistory();
let bookHistory = loadBookHistory();
let selectedTrack = config.track;
let selectedBookId = config.bookId;
let selectedUnitId = config.unitId;
let selectedStage = getStoryUnit(selectedUnitId).stage;
let customDomainDay = config.customDomainDay;
let selectedIds = [...config.focusIds];
let availableVoices = [];
let currentStory = null;
let session = freshSession();
let runSerial = 0;
let activeRun = 0;
let wakeLock = null;
let toastTimer = null;
let starting = false;
let sheetOpen = false;
let storageWarned = false;
let parentTapCount = 0;
let parentTapTimer = null;
let pendingUpdateReload = false;

const caps = getSpeechCapabilities();
const player = new VoicePlayer({
  getVoiceURI: () => config.voiceURI,
  getRate: () => config.voiceRate,
});
const listener = new SpeechListener();
const cues = new SoundCues();
const tutor = new TutorAI({ getConfig: () => config, timeoutMs: 3200 });

function freshSession() {
  return {
    active: false,
    paused: false,
    finished: false,
    earMode: "demo",
    logs: [],
    speechTurns: 0,
    currentIndex: 0,
    phase: "idle",
    lastReason: "",
  };
}

function saveConfig() {
  try {
    localStorage.setItem(CONFIG_KEY, JSON.stringify(config));
  } catch {
    if (!storageWarned) {
      storageWarned = true;
      showToast("这台设备暂时不能保存设置，本次仍可正常讲故事。");
    }
  }
}

function loadHistory() {
  try {
    const raw = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
    if (!Array.isArray(raw)) return [];
    return raw
      .filter((entry) => entry && typeof entry.unitId === "string" && getStoryUnit(entry.unitId).id === entry.unitId)
      .map((entry) => ({ unitId: entry.unitId, lastAt: Number(entry.lastAt) || 0, times: Math.max(1, Number(entry.times) || 1) }))
      .slice(-64);
  } catch {
    return [];
  }
}

function saveHistory() {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(-64)));
  } catch {
    // Listening history is only a convenience for choosing the next story.
  }
}

function heardEntry(unitId) {
  return history.find((entry) => entry.unitId === unitId) || null;
}

/**
 * Record that a story was opened and finished. This is a listening-history
 * marker for choosing what comes next — never a grade or a mastery judgement.
 */
function recordStoryHeard(unitId) {
  if (!unitId) return;
  const existing = heardEntry(unitId);
  if (existing) {
    existing.lastAt = Date.now();
    existing.times = (existing.times || 1) + 1;
  } else {
    history.push({ unitId, lastAt: Date.now(), times: 1 });
  }
  saveHistory();
}

function loadBookHistory() {
  try {
    const raw = JSON.parse(localStorage.getItem(BOOK_HISTORY_KEY) || "[]");
    if (!Array.isArray(raw)) return [];
    return raw
      .filter((entry) => entry && PICTURE_BOOKS.some((book) => book.id === entry.bookId))
      .map((entry) => ({ bookId: entry.bookId, lastAt: Number(entry.lastAt) || 0, times: Math.max(1, Number(entry.times) || 1) }))
      .slice(-24);
  } catch {
    return [];
  }
}

function saveBookHistory() {
  try {
    localStorage.setItem(BOOK_HISTORY_KEY, JSON.stringify(bookHistory.slice(-24)));
  } catch {
    // Reading history is only a convenience for choosing the next picture book.
  }
}

function heardBook(bookId) {
  return bookHistory.find((entry) => entry.bookId === bookId) || null;
}

function recordBookRead(bookId) {
  if (!bookId) return;
  const existing = heardBook(bookId);
  if (existing) {
    existing.lastAt = Date.now();
    existing.times = (existing.times || 1) + 1;
  } else {
    bookHistory.push({ bookId, lastAt: Date.now(), times: 1 });
  }
  saveBookHistory();
}

function showToast(message, ms = 3200) {
  clearTimeout(toastTimer);
  dom.toast.textContent = message;
  dom.toast.hidden = false;
  toastTimer = setTimeout(() => {
    dom.toast.hidden = true;
  }, ms);
}

/* ============================================================
   Parent preparation screen
   ============================================================ */

function isCustomStory() {
  return selectedTrack === "words" && selectedIds.length > 0;
}

function renderLearningPath() {
  renderTrackToggle();
  renderRecommended();
  renderStageTabs();
  renderStageNote();
  renderStoryPicker();
}

function renderTrackToggle() {
  if (!dom.trackToggle) return;
  const theater = selectedTrack === "theater";
  dom.trackToggle.innerHTML = `
    <button type="button" role="tab" data-track="theater" aria-selected="${theater}" class="${theater ? "is-active" : ""}">🎬 原创动画绘本</button>
    <button type="button" role="tab" data-track="words" aria-selected="${!theater}" class="${!theater ? "is-active" : ""}">📚 32 篇词汇复习</button>
  `;
  dom.trackToggle.querySelectorAll("[data-track]").forEach((button) => {
    button.addEventListener("click", () => selectTrack(button.dataset.track));
  });
  if (dom.pathLegendTitle) dom.pathLegendTitle.textContent = theater ? "Coco 原创动画绘本 · 第一季" : "32 篇词汇复习地图";
  if (dom.pathLegendHint) dom.pathLegendHint.textContent = theater ? "6 本完整故事 · 专属动态插画 · 每本约 4–6 分钟" : "按周循序渐进 · 每次约 5–7 分钟";
  if (dom.customWordsDetails) dom.customWordsDetails.hidden = theater;
}

function renderRecommended() {
  if (selectedTrack === "theater") {
    const recommended = getRecommendedPictureBook(bookHistory);
    const revisit = Boolean(heardBook(recommended.id));
    const readCount = PICTURE_BOOKS.filter((book) => heardBook(book.id)).length;
    dom.recommendedBtn.innerHTML = `
      <span class="rec-label">${revisit ? "再读一遍" : "今晚的新故事"}</span>
      <strong>第 ${recommended.order} 本 · ${recommended.titleCn}</strong>
      <small>${revisit ? "第一季都读过啦，从最久没读的一本再开始" : `第一季共 6 本动画绘本 · 已读 ${readCount} / 6 本`}</small>
    `;
    dom.recommendedBtn.onclick = () => selectBook(recommended.id);
    return;
  }
  const recommended = getRecommendedUnit(history);
  const revisit = Boolean(heardEntry(recommended.id));
  dom.recommendedBtn.innerHTML = `
    <span class="rec-label">${revisit ? "今天复习" : "今日推荐"}</span>
    <strong>第 ${recommended.order} 篇 · ${recommended.cn}</strong>
    <small>${revisit ? "32 篇都听过了，从最久没听的一篇再开始" : `按学习地图慢慢来 · 已听过 ${history.length} / 32 篇`}</small>
  `;
  dom.recommendedBtn.onclick = () => selectUnit(recommended.id);
}

function renderStageTabs() {
  if (selectedTrack === "theater") {
    dom.stageTabs.innerHTML = "";
    dom.stageTabs.hidden = true;
    return;
  }
  dom.stageTabs.hidden = false;
  const stages = getStages();
  dom.stageTabs.innerHTML = stages.map((stage) => {
    const heard = stage.units.filter((unit) => heardEntry(unit.id)).length;
    return `
      <button type="button" class="stage-tab${stage.number === selectedStage ? " is-active" : ""}" data-stage="${stage.number}" role="tab" aria-selected="${stage.number === selectedStage ? "true" : "false"}" style="--stage-color:${stage.color};--stage-soft:${stage.soft}">
        <span class="stage-weeks">${stage.weeks}</span>
        <strong>${stage.short}</strong>
        <small>听过 ${heard} / ${stage.units.length} 篇</small>
      </button>
    `;
  }).join("");
  dom.stageTabs.querySelectorAll("[data-stage]").forEach((button) => {
    button.addEventListener("click", () => selectStage(Number(button.dataset.stage)));
  });
}

function renderStageNote() {
  if (selectedTrack === "theater") {
    dom.stageNote.innerHTML = "<strong>🎬 第一季 · 6 本完整原创动画绘本</strong><span>每一页都有自己的动态插画和完整剧情；词和句子跟着情节自然出现，不再单独背单词。孩子可以猜、可以选、可以出主意，也可以只安静地听。</span><small>星星想回家 · 小鸭子找嘎嘎 · 小种子的甜甜梦 · 红皮球大冒险 · 雨天的彩虹伞 · 小狐狸的暖手套</small>";
    return;
  }
  const stage = getStages().find((item) => item.number === selectedStage) || getStages()[0];
  dom.stageNote.innerHTML = `<strong>${stage.title}</strong><span>${stage.description}</span><small>每周 2 个故事 · 每次约 5–7 分钟 · 可以随时停下来抱一抱</small>`;
}

function renderStoryPicker() {
  dom.storyPicker.classList.toggle("is-books", selectedTrack === "theater");
  if (selectedTrack === "theater") {
    dom.storyPicker.innerHTML = PICTURE_BOOKS.map((book) => {
      const heard = heardBook(book.id);
      const selected = book.id === selectedBookId;
      const invites = book.scenes.filter((scene) => scene.interactive).length;
      return `
        <button type="button" class="story-card book-card tone-${book.coverTone}${selected ? " is-selected" : ""}${heard ? " is-heard" : ""}" data-book-id="${book.id}" aria-pressed="${selected ? "true" : "false"}" aria-label="第${book.order}本 ${book.titleCn}，${book.scenes.length}幕动态绘本">
          <span class="story-card-top"><span>第 ${book.order} 本 · 第一季</span>${heard ? "<em>✓ 读过了</em>" : ""}</span>
          <span class="story-art book-emoji" aria-hidden="true">${book.coverEmoji}</span>
          <span class="story-card-copy"><strong>${book.titleCn}</strong><small>${book.title}</small></span>
          <span class="story-badges"><i class="badge-new">🎬 ${book.scenes.length} 幕动画</i><i class="badge-review">💬 ${invites} 次互动</i></span>
        </button>
      `;
    }).join("");
    dom.storyPicker.querySelectorAll("[data-book-id]").forEach((button) => {
      button.addEventListener("click", () => selectBook(button.dataset.bookId));
    });
    return;
  }
  const units = getUnitsByStage(selectedStage);
  const custom = isCustomStory();
  dom.storyPicker.innerHTML = units.map((unit) => {
    const heard = heardEntry(unit.id);
    const selected = !custom && unit.id === selectedUnitId;
    const newCount = unit.newIds.length;
    const reviewCount = unit.reviewIds.length;
    return `
      <button type="button" class="story-card${selected ? " is-selected" : ""}${heard ? " is-heard" : ""}" data-unit-id="${unit.id}" aria-pressed="${selected ? "true" : "false"}" aria-label="第${unit.order}篇 ${unit.cn}，${newCount ? `新词${newCount}个` : ""}${reviewCount ? `复习${reviewCount}个` : ""}">
        <span class="story-card-top"><span>第 ${unit.order} 篇 · 第 ${unit.week} 周 ${unit.slot}</span>${heard ? "<em>✓ 听过了</em>" : ""}</span>
        <span class="story-art" aria-hidden="true">${WORD_ART[unit.cover]}</span>
        <span class="story-card-copy"><strong>${unit.cn}</strong><small>${unit.title}</small></span>
        <span class="story-badges">${newCount ? `<i class="badge-new">新词 ${newCount}</i>` : ""}${reviewCount ? `<i class="badge-review">复习 ${reviewCount}</i>` : ""}</span>
      </button>
    `;
  }).join("");
  dom.storyPicker.querySelectorAll("[data-unit-id]").forEach((button) => {
    button.addEventListener("click", () => selectUnit(button.dataset.unitId));
  });
}

function selectTrack(track) {
  if (track !== "theater" && track !== "words") return;
  if (selectedTrack === track) return;
  selectedTrack = track;
  config.track = track;
  saveConfig();
  renderLearningPath();
  renderPreview();
}

function selectBook(bookId) {
  const book = getPictureBook(bookId);
  selectedBookId = book.id;
  config.bookId = book.id;
  saveConfig();
  renderLearningPath();
  renderPreview();
}

function selectStage(stageNumber) {
  if (stageNumber === selectedStage && !isCustomStory()) return;
  const units = getUnitsByStage(stageNumber);
  const current = units.find((unit) => unit.id === selectedUnitId);
  const target = current || units.find((unit) => !heardEntry(unit.id)) || units[0];
  if (target) selectUnit(target.id);
}

function selectUnit(unitId) {
  const unit = getStoryUnit(unitId);
  selectedUnitId = unit.id;
  selectedStage = unit.stage;
  selectedIds = [];
  customDomainDay = unit.domainDay;
  config.unitId = unit.id;
  config.customDomainDay = customDomainDay;
  config.focusIds = [];
  saveConfig();
  dom.customWordsDetails.open = false;
  renderCustomDomainSelect();
  renderWordPicker();
  renderLearningPath();
  renderPreview();
}

function renderCustomDomainSelect() {
  const themes = getThemeList();
  dom.customDomainSelect.replaceChildren();
  themes.forEach((theme) => {
    const option = document.createElement("option");
    option.value = String(theme.day);
    option.textContent = `${theme.cn} · ${theme.theme}`;
    dom.customDomainSelect.appendChild(option);
  });
  dom.customDomainSelect.value = String(customDomainDay);
}

function renderWordPicker() {
  const theme = getTheme(customDomainDay);
  dom.wordPicker.innerHTML = theme.words.map((word) => {
    const selected = selectedIds.includes(word.id);
    return `
      <button type="button" class="word-card${selected ? " is-selected" : ""}" data-word-id="${word.id}" aria-pressed="${selected ? "true" : "false"}" aria-label="${selected ? "取消重点词" : "选为重点词"}：${word.en} ${word.cn}">
        <span class="word-art" aria-hidden="true">${WORD_ART[word.id]}</span>
        <span class="word-copy"><strong>${word.en}</strong><small>${word.cn}</small></span>
      </button>
    `;
  }).join("");
  dom.wordPicker.querySelectorAll("[data-word-id]").forEach((button) => {
    button.addEventListener("click", () => toggleFocusWord(button.dataset.wordId));
  });
  renderFocusSummary();
}

function toggleFocusWord(wordId) {
  if (selectedIds.includes(wordId)) {
    selectedIds = selectedIds.filter((id) => id !== wordId);
  } else if (selectedIds.length >= 3) {
    showToast("一次故事选 3 个重点词就很合适，让宝宝慢慢听、慢慢说。");
    return;
  } else {
    selectedIds = [...selectedIds, wordId];
  }
  config.focusIds = [...selectedIds];
  config.customDomainDay = customDomainDay;
  saveConfig();
  renderWordPicker();
  renderLearningPath();
  renderPreview();
}

function clearCustomWords() {
  selectedIds = [];
  config.focusIds = [];
  const unit = getStoryUnit(selectedUnitId);
  customDomainDay = unit.domainDay;
  config.customDomainDay = customDomainDay;
  saveConfig();
  dom.customWordsDetails.open = false;
  renderCustomDomainSelect();
  renderWordPicker();
  renderLearningPath();
  renderPreview();
}

function renderFocusSummary() {
  dom.focusSummary.replaceChildren();
  const intro = document.createElement("span");
  if (selectedIds.length) {
    intro.textContent = "自选故事会反复听到：";
    dom.focusSummary.appendChild(intro);
    getTheme(customDomainDay).words
      .filter((word) => selectedIds.includes(word.id))
      .forEach((word) => {
        const chip = document.createElement("span");
        chip.className = "focus-chip";
        chip.textContent = `${word.en} · ${word.cn}`;
        dom.focusSummary.appendChild(chip);
      });
  } else {
    intro.textContent = "现在跟随学习地图安排。点下面任意一个词，就会换成自选故事盒。";
    dom.focusSummary.appendChild(intro);
  }
  dom.clearCustomWords.hidden = !selectedIds.length;
}

function renderLessonGuideMarkup(story, compact = false) {
  const guide = getLessonGuide(story);
  if (!guide) return "";
  const framesHtml = guide.frames.map((frame) => `<span class="guide-frame">${frame}</span>`).join("");
  if (compact) {
    return `
      <div class="guide-box is-compact">
        <div class="guide-head"><strong>👩‍🏫 课堂教案参考</strong><span>${guide.cefr}</span></div>
        <div class="guide-line"><strong>目标句型：</strong><span class="guide-frames">${framesHtml}</span></div>
        <div class="guide-line"><strong>拼读与动作：</strong><span>${guide.phonics.letters} (${guide.phonics.sound}) · ${guide.tpr}</span></div>
        <div class="guide-line"><strong>课后延伸：</strong><span>${guide.extension}</span></div>
      </div>
    `;
  }
  return `
    <details class="lesson-guide">
      <summary>👩‍🏫 英语老师备课卡 <span>${guide.cefr}</span></summary>
      <div class="guide-body">
        <div class="guide-item"><strong>🎯 教学目标</strong><p>${guide.objective}</p></div>
        <div class="guide-item"><strong>💬 核心句型</strong><div class="guide-frames">${framesHtml}</div></div>
        <div class="guide-item"><strong>🔤 拼读焦点</strong><p>${guide.phonics.letters} (${guide.phonics.sound}) · 例词：${guide.phonics.examples.join(", ")}</p></div>
        <div class="guide-item"><strong>🤸 TPR 动作</strong><p>${guide.tpr}</p></div>
        <div class="guide-item"><strong>☀️ 课前暖场</strong><p>${guide.warmup}</p></div>
        <div class="guide-item"><strong>🏡 课后延伸</strong><p>${guide.extension}</p></div>
      </div>
    </details>
  `;
}

function renderPreview() {
  if (selectedTrack === "theater") {
    const previewStory = buildPictureBook({ bookId: selectedBookId, name: config.name });
    const invites = previewStory.scenes.filter((scene) => scene.interactive).length;
    const words = previewStory.focusWords.map((word) => word.en).join(" · ");
    dom.storyPreview.innerHTML = `
      <div class="preview-kicker">ORIGINAL ANIMATED PICTURE BOOK · NO. 0${previewStory.order}</div>
      <div class="preview-body">
        <div class="preview-art preview-emoji" aria-hidden="true">${previewStory.coverEmoji}</div>
        <div class="preview-copy">
          <div class="preview-season">第一季 · ${previewStory.scenes.length} 幕原创动画</div>
          <h3>${previewStory.titleCn}</h3>
          <p>${previewStory.title}</p>
          <p class="preview-tagline">${previewStory.tagline}</p>
        </div>
      </div>
      <div class="preview-meta"><span>🎨 专属动态插画</span><span>💬 ${invites} 次故事互动</span><span>🔊 约 4–6 分钟</span></div>
      <div class="preview-words">故事里自然遇见：${words}</div>
      ${renderLessonGuideMarkup(previewStory, false)}
    `;
    return;
  }
  const previewStory = buildStory({
    unitId: selectedUnitId,
    focusIds: selectedIds,
    customDomainDay,
    name: config.name,
  });
  const words = previewStory.focusWords.map((word) => word.en).join(" · ");
  const kicker = previewStory.custom
    ? "YOUR OWN WORD BOX"
    : `STORY ${String(previewStory.order).padStart(2, "0")} · WEEK ${previewStory.week}`;
  const arrangement = previewStory.custom
    ? "<span>✨ 自选重点词</span>"
    : `<span>🌱 新词 ${previewStory.newIds.length}</span><span>🔁 复习 ${previewStory.reviewIds.length}</span>`;
  dom.storyPreview.innerHTML = `
    <div class="preview-kicker">${kicker}</div>
    <div class="preview-body">
      <div class="preview-art" aria-hidden="true">${WORD_ART[previewStory.cover]}</div>
      <div class="preview-copy">
        <h3>${previewStory.titleCn}</h3>
        <p>${previewStory.title}</p>
        <p class="preview-tagline">${previewStory.tagline}</p>
      </div>
    </div>
    <div class="preview-meta">${arrangement}<span>💬 ${words}</span><span>🔊 约 ${previewStory.custom ? "3–5" : "5–7"} 分钟</span></div>
    ${renderLessonGuideMarkup(previewStory, false)}
  `;
}

function renderCapabilityChips() {
  const live = getSpeechCapabilities();
  const chips = [];
  if (live.tts) chips.push({ text: "Coco 会朗读", tone: "good" });
  else chips.push({ text: "没有检测到朗读声音", tone: "warn" });
  if (live.recognition && live.secure) chips.push({ text: "自动倾听可用 · 首次请允许麦克风", tone: "good" });
  else chips.push({ text: "听不到宝宝时用示范跟读", tone: "warn" });
  if (config.aiEnabled && config.aiBaseUrl.trim()) chips.push({ text: "已开启大模型接话", tone: "good" });
  else if (config.aiEnabled) chips.push({ text: "大模型已勾选 · 还差接口地址", tone: "warn" });
  else chips.push({ text: "内置接话 · 离线可用", tone: "good" });
  dom.capabilityChips.innerHTML = chips.map((chip) => `<span class="cap-chip ${chip.tone === "good" ? "is-good" : "is-warn"}">${chip.text}</span>`).join("");
}

function populateVoices() {
  availableVoices = getEnglishVoices();
  dom.voiceSelect.replaceChildren();
  const auto = document.createElement("option");
  auto.value = "";
  auto.textContent = availableVoices.length ? "自动选择最舒服的英语声音" : "尚未检测到本机英语语音";
  dom.voiceSelect.appendChild(auto);
  availableVoices.forEach((voice) => {
    const option = document.createElement("option");
    option.value = voice.voiceURI;
    option.textContent = `${voice.name} · ${voice.lang}`;
    dom.voiceSelect.appendChild(option);
  });
  const exists = availableVoices.some((voice) => voice.voiceURI === config.voiceURI);
  dom.voiceSelect.value = exists ? config.voiceURI : "";
  dom.voiceSelect.disabled = !availableVoices.length;
}

function updateAIUI() {
  dom.aiEnabled.checked = config.aiEnabled;
  dom.aiFields.hidden = !config.aiEnabled;
  renderCapabilityChips();
}

function setStartPreparing(busy) {
  dom.startStoryBtn.disabled = busy;
  const strong = dom.startStoryBtn.querySelector(".start-copy strong");
  const small = dom.startStoryBtn.querySelector(".start-copy small");
  if (strong) strong.textContent = busy ? "Coco 正在醒来…" : "开始故事时间";
  if (small) small.textContent = busy ? "如果弹出麦克风请求，请由家长允许" : "由家长点击 · 宝宝不用操作";
}

function showSetupError(message) {
  dom.setupError.textContent = message;
  dom.setupError.hidden = !message;
}

function syncConfigFields() {
  config.name = dom.childName.value.replace(/[\u0000-\u001f<>]/g, "").slice(0, 20);
  config.voiceRate = clampRate(dom.voiceRate.value);
  config.voiceURI = dom.voiceSelect.value || "";
  config.aiEnabled = dom.aiEnabled.checked;
  config.aiBaseUrl = dom.aiBaseUrl.value.trim();
  config.aiKey = dom.aiKey.value;
  config.aiModel = dom.aiModel.value.trim() || DEFAULT_CONFIG.aiModel;
  saveConfig();
}

async function handleStartStory() {
  if (starting) return;
  const live = getSpeechCapabilities();
  if (!live.tts) {
    showSetupError("这台设备或浏览器不能朗读英语。请换用新版 Safari、Chrome 或 Edge，并确认系统里有英语语音包。");
    return;
  }
  syncConfigFields();
  if (config.aiEnabled) {
    if (!config.aiBaseUrl) {
      showSetupError("已经勾选大模型接话，但还没填接口地址。请填 Cloudflare Worker 代理地址（推荐）或 DeepSeek 官方地址；也可以先取消勾选，使用内置回应。");
      return;
    }
    try {
      const parsedUrl = new URL(config.aiBaseUrl);
      if (!/^https?:$/.test(parsedUrl.protocol)) throw new Error("protocol");
    } catch {
      showSetupError("大模型接口地址格式不正确，请填写以 https:// 开头的完整地址。");
      return;
    }
  }
  showSetupError("");
  starting = true;
  setStartPreparing(true);
  // Both unlocks happen synchronously inside the parent's click gesture.
  player.unlock();
  cues.unlock();
  config.name = dom.childName.value.trim().slice(0, 20);
  config.unitId = selectedUnitId;
  config.customDomainDay = customDomainDay;
  config.focusIds = [...selectedIds];
  saveConfig();

  let earMode = "demo";
  let micNote = "";
  try {
    if (live.recognition && live.secure) {
      if (live.media) {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          stream.getTracks().forEach((track) => track.stop());
          earMode = "recognition";
        } catch (error) {
          micNote = error?.name === "NotAllowedError"
            ? "麦克风没有获得家长允许，Coco 听不到宝宝。本次会用示范跟读，宝宝还是可以跟着说。"
            : "这台设备暂时打不开麦克风，本次会用示范跟读，宝宝还是可以跟着说。";
        }
      } else {
        earMode = "recognition";
      }
    } else if (!live.recognition) {
      micNote = "这个浏览器暂不支持自动倾听，本次会用示范跟读。Coco 仍会讲完整的故事，并留出跟读的停顿。";
    } else {
      micNote = "自动倾听需要 HTTPS 或 localhost。当前会用示范跟读；Coco 听不到宝宝说话，不是宝宝没说。";
    }
    startStorySession(earMode, micNote);
  } catch {
    showSetupError("故事没能开始，请再试一次。如果一直不行，请换用新版 Safari 或 Chrome。");
  } finally {
    starting = false;
    setStartPreparing(false);
  }
}

/* ============================================================
   Story playback
   ============================================================ */

function applyPalette(palette) {
  const root = dom.storyView.style;
  root.setProperty("--sky", palette.sky);
  root.setProperty("--sky-2", palette.sky2);
  root.setProperty("--ground", palette.ground);
  root.setProperty("--accent", palette.accent);
  root.setProperty("--deep", palette.deep);
}

function renderProgress(currentIndex, finished = false) {
  dom.storyProgress.replaceChildren();
  if (!currentStory) return;
  currentStory.scenes.forEach((_, index) => {
    const dot = document.createElement("span");
    dot.className = "progress-dot";
    if (finished || index < currentIndex) dot.classList.add("is-done");
    if (!finished && index === currentIndex) dot.classList.add("is-current");
    dom.storyProgress.appendChild(dot);
  });
}

function setMood(mood) {
  dom.cocoAvatar.innerHTML = renderCoco(mood, "coco-stage");
}

function setTurnState(state) {
  dom.turnIndicator.dataset.state = state;
  dom.storyView.dataset.turn = state;
  dom.turnText.textContent = TURN_TEXT[state] || "";
}

function renderSceneArt(scene) {
  if (scene.pictureKey) {
    dom.sceneArt.innerHTML = renderPictureScene(scene.pictureKey);
    return;
  }
  const ids = scene.artIds.filter((id) => WORD_ART[id]);
  if (!ids.length) {
    dom.sceneArt.innerHTML = "";
    return;
  }
  if (ids.length === 1) {
    dom.sceneArt.innerHTML = `
      <div class="art-hero">
        <div class="art-halo"></div>
        <div class="art-frame">${WORD_ART[ids[0]]}</div>
      </div>
    `;
    return;
  }
  dom.sceneArt.innerHTML = `
    <div class="art-bouquet" data-count="${ids.length}">
      ${ids.map((id) => `<div class="bouquet-card">${WORD_ART[id]}</div>`).join("")}
    </div>
  `;
}

let captionFitFrame = 0;

/**
 * The story caption is deliberately a single line above the full-screen art.
 * Size it from the current viewport, then step down only as far as needed so
 * every line remains complete on iPad portrait and landscape.
 */
function fitSceneLine() {
  const line = dom.sceneLine;
  if (!line) return;
  line.style.removeProperty("font-size");
  line.style.removeProperty("letter-spacing");
  if (!line.textContent || line.clientWidth <= 0) return;
  const computedSize = typeof window.getComputedStyle === "function" ? window.getComputedStyle(line).fontSize : "";
  const baseSize = Number.parseFloat(computedSize) || 24;
  const minSize = window.innerWidth <= 520 ? 10 : window.innerWidth <= 820 ? 14 : 16;
  let size = baseSize;
  line.style.fontSize = `${size}px`;
  let guard = 0;
  while (line.scrollWidth > line.clientWidth + 1 && size > minSize && guard < 72) {
    size = Math.max(minSize, size - 0.5);
    line.style.fontSize = `${size}px`;
    guard += 1;
  }
  if (line.scrollWidth > line.clientWidth + 1) line.style.letterSpacing = "-0.045em";
}

function scheduleCaptionFit() {
  if (captionFitFrame) return;
  const run = () => {
    captionFitFrame = 0;
    fitSceneLine();
  };
  captionFitFrame = typeof window.requestAnimationFrame === "function"
    ? window.requestAnimationFrame(run)
    : setTimeout(run, 0);
}

function renderScene(scene, index) {
  dom.storyView.dataset.finished = "false";
  dom.storyView.dataset.captionTone = scene.captionTone || (scene.pictureKey ? "light" : "dark");
  dom.finishRibbon.hidden = true;
  renderProgress(index);
  renderSceneArt(scene);
  dom.sceneLine.textContent = scene.line;
  fitSceneLine();
  if (scene.pictureKey && dom.sceneCard) {
    dom.sceneCard.classList.remove("page-turn");
    void dom.sceneCard.offsetWidth;
    dom.sceneCard.classList.add("page-turn");
  }
  setMood("speaking");
  setTurnState("speaking");
}

function startStorySession(earMode, micNote = "") {
  player.cancel();
  listener.cancel();
  activeRun = ++runSerial;
  currentStory = selectedTrack === "theater"
    ? buildPictureBook({ bookId: selectedBookId, name: config.name })
    : buildStory({
        unitId: selectedUnitId,
        focusIds: selectedIds,
        customDomainDay,
        name: config.name,
      });
  session = freshSession();
  session.active = true;
  session.earMode = earMode;
  tutor.resetSession();
  sheetOpen = false;
  dom.parentSheet.hidden = true;
  dom.setupView.hidden = true;
  dom.storyView.hidden = false;
  dom.storyView.setAttribute("aria-hidden", "false");
  document.body.classList.add("in-story");
  applyPalette(currentStory.palette);
  dom.storyTitleLabel.textContent = currentStory.titleCn;
  dom.storyView.dataset.finished = "false";
  dom.finishRibbon.hidden = true;
  addLog({
    role: "system",
    text: `故事《${currentStory.titleCn}》开始啦。今天的故事里会遇到：${currentStory.focusWords.map((word) => word.en).join("、")}。`,
  });
  if (micNote) addLog({ role: "system", text: micNote });
  addLog({
    role: "system",
    text: earMode === "recognition"
      ? "自动倾听已开启。宝宝的话会经过浏览器或设备的语音识别；Coco 只用它来接话，不评分、不判断学会。"
      : "现在是示范跟读模式：Coco 会讲、会留时间、会示范，但听不到宝宝的回应。",
  });
  if (micNote) showToast(micNote, 5200);
  acquireWakeLock();
  startFromScene(0);
}

function isRunActive(runId) {
  return runId === activeRun && session.active && !session.paused && !session.finished;
}

function startFromScene(index) {
  if (!currentStory || !session.active || session.finished) return;
  const runId = ++runSerial;
  activeRun = runId;
  void runSceneSequence(Number(index) || 0, runId);
}

async function runSceneSequence(startIndex, runId) {
  for (let index = startIndex; index < currentStory.scenes.length; index++) {
    if (!isRunActive(runId)) return;
    session.currentIndex = index;
    session.phase = "scene";
    const scene = currentStory.scenes[index];
    renderScene(scene, index);
    const completed = await playScene(scene, index, runId);
    if (!isRunActive(runId)) return;
    if (!completed) return;
  }
  if (isRunActive(runId)) finishStory(runId);
}

function cancellableWait(ms, runId) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(isRunActive(runId)), ms);
  });
}

function friendlyMicError(code) {
  if (code === "not-allowed") return "麦克风未获许可";
  if (code === "network") return "语音识别服务暂时连不上";
  if (code === "audio-capture") return "没有找到可用的麦克风";
  return "语音识别暂时不可用";
}

async function playScene(scene, index, runId) {
  if (!isRunActive(runId)) return false;
  const doneLine = await sayLine(scene.line, {
    runId,
    cn: scene.cn || "",
  });
  if (!doneLine || !isRunActive(runId)) return false;
  if (scene.interactive === false) {
    // Pure storybook narration page: turn the page gently without asking for a tap or a repeat.
    return (await cancellableWait(scene.kind === "story" ? 760 : scene.kind === "picture" ? 880 : 360, runId)) && isRunActive(runId);
  }
  if (!(await cancellableWait(scene.kind === "welcome" ? 300 : 210, runId))) return false;

  const promptLogCn = scene.kind === "picture"
    ? (scene.promptCn || "原创绘本故事互动：邀请宝宝参与，不评分、不要求标准答案。")
    : scene.kind === "word"
    ? `邀请宝宝说 “${scene.wordEn}”（${scene.wordCn}）。不要求宝宝一定说，也不评价发音。`
    : scene.kind === "open"
      ? "开放式故事问题：宝宝说什么都可以，Coco 会把它当作想法认真接住，不判断对错。"
    : scene.kind === "closing"
      ? "邀请宝宝说再见，然后一起收尾。"
      : "邀请宝宝一起开口。";
  const donePrompt = await sayLine(scene.prompt, { runId, cn: promptLogCn });
  if (!donePrompt || !isRunActive(runId)) return false;
  if (!(await cancellableWait(320, runId))) return false;
  return await awaitChild(scene, 0, runId);
}

async function awaitChild(scene, attempt, runId) {
  if (!isRunActive(runId)) return false;
  session.phase = "awaiting-child";
  const pace = WAIT_PACE_MS[config.waitPace] || WAIT_PACE_MS.standard;
  if (session.earMode === "demo") {
    setTurnState("demo");
    setMood("idle");
    if (!(await cancellableWait(pace.demo, runId))) return false;
    const togetherText = scene.together || scene.model;
    const doneTogether = await sayLine(togetherText, {
      runId,
      cn: "示范模式：Coco 听不到回应，会示范一遍再继续。宝宝愿意的话可以跟着说。",
    });
    return doneTogether && isRunActive(runId);
  }

  setTurnState("listening");
  setMood("listening");
  const result = await listener.listen({ timeoutMs: attempt === 0 ? pace.first : pace.retry });
  if (!isRunActive(runId)) return false;
  const transcript = String(result.transcript || "").trim();

  if (transcript) {
    return await handleHeard(scene, transcript, result.alternatives, attempt, runId);
  }

  if (result.status === "error" || result.status === "unsupported") {
    session.earMode = "demo";
    const reason = friendlyMicError(result.error);
    addLog({
      role: "system",
      text: `自动倾听暂时不可用（${reason}）。接下来换成示范跟读；这不是宝宝没有回应。`,
    });
    setTurnState("demo");
    setMood("idle");
    const done = await sayLine(scene.together || scene.model, {
      runId,
      cn: "Coco 暂时听不到回应，正在示范，请家长和宝宝一起说。",
    });
    return done && isRunActive(runId);
  }
  if (result.status === "cancelled") return false;

  if (attempt === 0) {
    addLog({
      role: "system",
      text: "这一轮没有听到清晰语音。Coco 会放慢一点，再邀请一次；没有听到不等于宝宝没说。",
    });
    const doneRetry = await sayLine(scene.retry, {
      runId,
      cn: "没有听到清晰回应，Coco 正在再邀请一次。",
    });
    if (!doneRetry || !isRunActive(runId)) return false;
    if (!(await cancellableWait(360, runId))) return false;
    return await awaitChild(scene, 1, runId);
  }

  addLog({
    role: "system",
    text: "两轮都没有识别到语音。Coco 会温柔示范，然后继续故事；不要求重来，也不扣任何东西。",
  });
  const doneModel = await sayLine(scene.model, {
    runId,
    cn: "还是没有听到清晰回应。没关系，Coco 示范一遍就继续。",
  });
  return doneModel && isRunActive(runId);
}

async function handleHeard(scene, transcript, alternatives, attempt, runId) {
  if (!isRunActive(runId)) return false;
  session.speechTurns++;
  const outcome = scene.acceptAnySpeech ? "open" : classifyResponse(transcript, alternatives, scene.target);
  addLog({
    role: "child",
    text: transcript,
    note: outcome === "target"
      ? "语音识别到了这个词，只作为 Coco 接话的线索，不代表发音评分。"
      : outcome === "open"
        ? "这是开放故事问题：语音识别收到的内容会被当作宝宝的想法来接住，不判断对错，也不代表标准答案。"
      : "语音识别收到一段语音，可能是宝宝，也可能含回声或环境声；只作接话线索，不代表对错。",
  });
  setTurnState("thinking");
  setMood("idle");

  let reaction = "";
  let source = "local";
  let parentNote = "";

  if (outcome === "target" || outcome === "open") {
    cues.sparkle();
  }

  if (outcome === "target") {
    const choices = Array.isArray(scene.praise) && scene.praise.length ? scene.praise : [scene.other];
    reaction = choices[session.speechTurns % choices.length];
    parentNote = "Coco 听到了宝宝的声音，正在用具体而简短的话回应。";
  } else {
    const mentionedWord = findMentionedWords(transcript).find((word) => word.id !== scene.wordId) || null;
    let aiReply = null;
    if (tutor.isConfigured() && !isUnsafeText(transcript)) {
      aiReply = await tutor.react({ transcript, scene, story: currentStory });
      if (!isRunActive(runId)) return false;
      if (aiReply) {
        reaction = aiReply.say;
        parentNote = aiReply.cn || "大模型生成的简短回应，已通过本地儿童内容校验。";
        source = "ai";
      } else if (tutor.lastError) {
        addLog({
          role: "system",
          text: `${tutor.lastError}，这次已自动改用 Coco 的内置回应。`,
        });
      }
    }
    if (!reaction) {
      reaction = outcome === "open"
        ? openReaction(scene, mentionedWord, session.speechTurns)
        : otherReaction(scene, mentionedWord, session.speechTurns);
      parentNote = outcome === "open"
        ? "大模型没有参与或这次没有使用；Coco 把宝宝的想法当作故事的一部分认真接住。"
        : "大模型没有参与或这次没有使用；Coco 用内置的温和回应接住宝宝的话。";
    }
  }

  if (!isRunActive(runId)) return false;
  const done = await sayLine(reaction, { runId, cn: parentNote, source });
  return done && isRunActive(runId);
}

async function sayLine(text, { runId, cn = "", source = "local" } = {}) {
  if (!isRunActive(runId)) return false;
  setTurnState("speaking");
  setMood("speaking");
  dom.sceneLine.textContent = text;
  fitSceneLine();
  addLog({ role: "coco", text, cn, source });
  const result = await player.speak(text, { rate: config.voiceRate });
  if (!isRunActive(runId)) return false;
  setMood("idle");
  setTurnState("quiet");
  if (result.status === "error" || result.status === "unsupported") {
    session.lastReason = "Coco 的朗读这次没有成功。请家长检查设备音量，或者在设置里换一个声音再试。";
    addLog({ role: "system", text: session.lastReason });
    pauseSession(session.lastReason);
    return false;
  }
  return true;
}

function finishStory(runId) {
  if (!isRunActive(runId)) return;
  session.finished = true;
  session.active = false;
  session.paused = false;
  session.phase = "finished";
  activeRun = ++runSerial;
  setTurnState("finished");
  setMood("cheering");
  renderProgress(currentStory.scenes.length - 1, true);
  dom.storyView.dataset.finished = "true";
  dom.sceneLine.textContent = "The end! Thank you for sharing this story with Coco.";
  fitSceneLine();
  dom.finishRibbon.hidden = false;
  if (currentStory.unitId && !currentStory.custom) recordStoryHeard(currentStory.unitId);
  if (currentStory.bookId) recordBookRead(currentStory.bookId);
  addLog({
    role: "system",
    text: "故事讲完了。这里没有测试、没有分数，也没有“学会/没学会”的结论。",
  });
  releaseWakeLock();
}

/* ============================================================
   Logs, parent sheet, pause/resume
   ============================================================ */

function addLog(entry) {
  const log = { at: Date.now(), role: entry.role || "system", text: String(entry.text || ""), cn: entry.cn || "", note: entry.note || "", source: entry.source || "" };
  const last = session.logs[session.logs.length - 1];
  if (last && last.role === log.role && last.text === log.text && last.source === log.source && log.at - last.at < 1600) return;
  session.logs.push(log);
  if (session.logs.length > 140) session.logs.splice(0, session.logs.length - 140);
  if (sheetOpen) renderLog();
}

function renderLog() {
  dom.storyLog.replaceChildren();
  if (!session.logs.length) {
    const empty = document.createElement("p");
    empty.className = "log-empty";
    empty.textContent = "Coco 开口之后，对话会出现在这里。";
    dom.storyLog.appendChild(empty);
    return;
  }
  session.logs.forEach((entry) => {
    const row = document.createElement("div");
    row.className = `log-entry is-${entry.role}`;
    const role = document.createElement("span");
    role.className = "log-role";
    role.textContent = entry.role === "coco" ? "Coco" : entry.role === "child" ? "宝宝" : "提示";
    const content = document.createElement("div");
    content.className = "log-content";
    const text = document.createElement("div");
    text.className = "log-text";
    text.textContent = entry.text;
    const source = entry.role === "child" ? "语音识别" : entry.source === "ai" ? "AI 接话" : "";
    if (source) {
      const badge = document.createElement("span");
      badge.className = "log-source";
      badge.textContent = source;
      text.appendChild(badge);
    }
    content.appendChild(text);
    if (entry.cn || entry.note) {
      const note = document.createElement("div");
      note.className = "log-note";
      note.textContent = [entry.cn, entry.note].filter(Boolean).join(" ");
      content.appendChild(note);
    }
    row.append(role, content);
    dom.storyLog.appendChild(row);
  });
  dom.storyLog.scrollTop = dom.storyLog.scrollHeight;
}

function appendStatusChip(label, tone = "") {
  const chip = document.createElement("span");
  chip.className = `status-chip${tone ? ` is-${tone}` : ""}`;
  chip.textContent = label;
  dom.parentStatus.appendChild(chip);
}

function renderParentStatus() {
  dom.parentStatus.replaceChildren();
  if (session.finished) appendStatusChip("故事已经讲完", "good");
  else if (session.paused) appendStatusChip("故事已暂停，继续时从当前画面重讲", "warn");
  else appendStatusChip("Coco 正在陪宝宝");

  if (session.earMode === "recognition") appendStatusChip("自动倾听已开启（语音识别）", "good");
  else appendStatusChip("示范跟读：Coco 现在听不到宝宝", "warn");

  if (tutor.isConfigured()) {
    appendStatusChip(tutor.unavailableForSession ? "大模型本次不可用，已改用内置回应" : "大模型接话已开启", tutor.unavailableForSession ? "warn" : "good");
  } else {
    appendStatusChip("内置接话（不配置大模型也能用）", "good");
  }
  if (session.speechTurns > 0) appendStatusChip(`语音识别收到语音：${session.speechTurns} 次`);
  appendStatusChip("不评分 · 不判断掌握");
}

function renderSheet() {
  renderParentStatus();
  if (dom.parentGuide) {
    dom.parentGuide.innerHTML = currentStory ? renderLessonGuideMarkup(currentStory, true) : "";
  }
  renderLog();
  const canResume = session.active && !session.finished && session.paused;
  dom.resumeStoryBtn.hidden = !canResume;
  dom.sheetCloseBtn.setAttribute("aria-label", canResume ? "收起面板并继续故事" : "收起家长小助手");
}

function showParentSheet() {
  if (sheetOpen) return;
  sheetOpen = true;
  renderSheet();
  dom.parentSheet.hidden = false;
  setTimeout(() => dom.sheetCloseBtn.focus({ preventScroll: true }), 30);
}

function hideParentSheet() {
  sheetOpen = false;
  dom.parentSheet.hidden = true;
}

function pauseSession(reason = "") {
  if (!session.active || session.finished) {
    showParentSheet();
    return;
  }
  if (reason) session.lastReason = reason;
  if (!session.paused) {
    session.paused = true;
    session.phase = "paused";
    activeRun = ++runSerial;
    player.cancel();
    listener.cancel();
  }
  setMood("idle");
  setTurnState("paused");
  releaseWakeLock();
  showParentSheet();
}

function openParentFromStage() {
  if (sheetOpen) return;
  parentTapCount = 0;
  clearTimeout(parentTapTimer);
  parentTapTimer = null;
  dom.parentHold.classList.remove("is-priming");
  clearTimeout(toastTimer);
  dom.toast.hidden = true;
  if (session.active && !session.finished && !session.paused) {
    pauseSession();
  } else {
    showParentSheet();
  }
}

function resumeStory() {
  if (!session.active || session.finished) {
    hideParentSheet();
    return;
  }
  hideParentSheet();
  session.paused = false;
  session.phase = "scene";
  session.lastReason = "";
  addLog({
    role: "system",
    text: "继续故事，从当前画面重新讲起。",
  });
  acquireWakeLock();
  startFromScene(session.currentIndex);
}

function closeSheetByParent() {
  if (session.active && !session.finished && session.paused) resumeStory();
  else hideParentSheet();
}

function restartStory() {
  if (!currentStory) {
    hideParentSheet();
    showSetup();
    return;
  }
  hideParentSheet();
  player.cancel();
  listener.cancel();
  activeRun = ++runSerial;
  const earMode = session.earMode;
  session = freshSession();
  session.active = true;
  session.earMode = earMode;
  tutor.resetSession();
  dom.storyView.dataset.finished = "false";
  dom.finishRibbon.hidden = true;
  addLog({
    role: "system",
    text: `Coco 从头再讲《${currentStory.titleCn}》。${earMode === "recognition" ? "自动倾听已开启。" : "仍为示范跟读模式。"}`,
  });
  acquireWakeLock();
  startFromScene(0);
}

function showSetup(advanceRecommendation = false) {
  const finishedCuratedUnit = Boolean(session.finished && currentStory && currentStory.unitId && !currentStory.custom);
  const finishedPictureBook = Boolean(session.finished && currentStory && currentStory.bookId);
  player.cancel();
  listener.cancel();
  activeRun = ++runSerial;
  releaseWakeLock();
  hideParentSheet();
  session = freshSession();
  currentStory = null;
  dom.storyView.hidden = true;
  dom.storyView.setAttribute("aria-hidden", "true");
  dom.storyView.dataset.finished = "false";
  dom.finishRibbon.hidden = true;
  dom.setupView.hidden = false;
  document.body.classList.remove("in-story");
  showSetupError("");
  populateVoices();
  renderCapabilityChips();
  if (advanceRecommendation && finishedPictureBook) {
    const recommended = getRecommendedPictureBook(bookHistory);
    selectedBookId = recommended.id;
    config.bookId = recommended.id;
    saveConfig();
  }
  if (advanceRecommendation && finishedCuratedUnit && selectedTrack === "words") {
    const recommended = getRecommendedUnit(history);
    selectedUnitId = recommended.id;
    selectedStage = recommended.stage;
    selectedIds = [];
    customDomainDay = recommended.domainDay;
    config.unitId = recommended.id;
    config.focusIds = [];
    config.customDomainDay = customDomainDay;
    saveConfig();
    dom.customWordsDetails.open = false;
  } else if (selectedTrack === "words") {
    const unit = getStoryUnit(selectedUnitId);
    selectedStage = unit.stage;
    if (!isCustomStory()) {
      customDomainDay = unit.domainDay;
      config.customDomainDay = customDomainDay;
      saveConfig();
    }
  }
  renderCustomDomainSelect();
  renderWordPicker();
  renderLearningPath();
  renderPreview();
  window.scrollTo({ top: 0, behavior: "auto" });
  if (pendingUpdateReload) {
    setTimeout(() => window.location.reload(), 250);
  }
}

async function acquireWakeLock() {
  if (!("wakeLock" in navigator) || document.visibilityState !== "visible") return;
  try {
    if (wakeLock) return;
    wakeLock = await navigator.wakeLock.request("screen");
    wakeLock.addEventListener("release", () => {
      wakeLock = null;
    });
  } catch {
    wakeLock = null;
  }
}

function releaseWakeLock() {
  const lock = wakeLock;
  wakeLock = null;
  try {
    if (lock && typeof lock.release === "function") lock.release().catch(() => {});
  } catch {
    // Ignore wake lock cleanup failures.
  }
}

function registerServiceWorkerUpdates() {
  if (!("serviceWorker" in navigator)) return;
  const hadController = Boolean(navigator.serviceWorker.controller);
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    // The very first install claims the page too; only reload for a real replacement.
    if (!hadController || pendingUpdateReload) return;
    if (dom.setupView.hidden) {
      pendingUpdateReload = true; // Never interrupt Coco mid-story.
      return;
    }
    pendingUpdateReload = true;
    showToast("Coco 有新版本啦，正在刷新…", 1500);
    setTimeout(() => window.location.reload(), 650);
  });
  window.addEventListener("load", async () => {
    try {
      const reg = await navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" });
      reg.update().catch(() => {});
      document.addEventListener("visibilitychange", () => {
        if (!document.hidden) reg.update().catch(() => {});
      });
    } catch {
      // The app still works online if offline support is unavailable.
    }
  });
}

/* ============================================================
   Event binding
   ============================================================ */

function bindSetupEvents() {
  dom.childName.addEventListener("input", () => {
    config.name = dom.childName.value.replace(/[\u0000-\u001f<>]/g, "").slice(0, 20);
    saveConfig();
  });
  dom.voiceSelect.addEventListener("change", () => {
    config.voiceURI = dom.voiceSelect.value || "";
    saveConfig();
  });
  dom.voiceRate.addEventListener("input", () => {
    config.voiceRate = clampRate(dom.voiceRate.value);
    dom.rateLabel.textContent = `${config.voiceRate.toFixed(2)}×`;
    saveConfig();
  });
  dom.voiceTest.addEventListener("click", () => {
    if (!getSpeechCapabilities().tts) {
      showSetupError("这台设备目前不能朗读。");
      return;
    }
    player.unlock();
    void player.speak("Hello! I am Coco. Let's tell a story together!", { rate: config.voiceRate });
  });
  dom.aiEnabled.addEventListener("change", () => {
    config.aiEnabled = dom.aiEnabled.checked;
    dom.aiFields.hidden = !config.aiEnabled;
    saveConfig();
    renderCapabilityChips();
  });
  dom.customDomainSelect.addEventListener("change", () => {
    customDomainDay = getTheme(Number(dom.customDomainSelect.value)).day;
    selectedIds = [];
    config.customDomainDay = customDomainDay;
    config.focusIds = [];
    saveConfig();
    renderWordPicker();
    renderPreview();
  });
  dom.clearCustomWords.addEventListener("click", clearCustomWords);
  [
    [dom.aiBaseUrl, "aiBaseUrl"],
    [dom.aiModel, "aiModel"],
    [dom.aiKey, "aiKey"],
  ].forEach(([input, key]) => {
    input.addEventListener("input", () => {
      config[key] = input.value;
      saveConfig();
    });
  });
  dom.startStoryBtn.addEventListener("click", () => {
    void handleStartStory();
  });
}

function bindStageEvents() {
  window.addEventListener("resize", scheduleCaptionFit);
  window.addEventListener("orientationchange", () => setTimeout(scheduleCaptionFit, 180));
  if (window.visualViewport && typeof window.visualViewport.addEventListener === "function") {
    window.visualViewport.addEventListener("resize", scheduleCaptionFit);
  }
  dom.parentHold.addEventListener("contextmenu", (event) => event.preventDefault());
  dom.parentHold.addEventListener("click", (event) => {
    // Keyboard / switch-control activation opens directly. Touch and mouse need two taps.
    if (event.detail === 0) {
      parentTapCount = 0;
      clearTimeout(parentTapTimer);
      parentTapTimer = null;
      dom.parentHold.classList.remove("is-priming");
      openParentFromStage();
      return;
    }
    parentTapCount += 1;
    clearTimeout(parentTapTimer);
    if (parentTapCount >= 2) {
      parentTapCount = 0;
      parentTapTimer = null;
      dom.parentHold.classList.remove("is-priming");
      openParentFromStage();
      return;
    }
    dom.parentHold.classList.add("is-priming");
    showToast("请家长再点一次，打开家长小助手。", 1500);
    parentTapTimer = setTimeout(() => {
      parentTapCount = 0;
      parentTapTimer = null;
      dom.parentHold.classList.remove("is-priming");
    }, 1000);
  });
}

function bindSheetEvents() {
  dom.sheetCloseBtn.addEventListener("click", closeSheetByParent);
  dom.resumeStoryBtn.addEventListener("click", resumeStory);
  dom.restartStoryBtn.addEventListener("click", restartStory);
  dom.changeStoryBtn.addEventListener("click", () => showSetup(true));
  dom.parentSheet.addEventListener("click", (event) => {
    if (event.target === dom.parentSheet) closeSheetByParent();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || dom.storyView.hidden) return;
    if (sheetOpen) closeSheetByParent();
    else openParentFromStage();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (session.active && !session.finished && !session.paused) {
        pauseSession("页面进入后台时，故事自动暂停了。继续时会从当前画面重新讲起。");
      }
    }
  });
  window.addEventListener("pagehide", () => {
    player.cancel();
    listener.cancel();
    releaseWakeLock();
  });
}

function initialize() {
  dom.heroCoco.innerHTML = renderCoco("idle", "coco-hero");
  dom.childName.value = config.name;
  dom.voiceRate.value = String(config.voiceRate);
  dom.rateLabel.textContent = `${config.voiceRate.toFixed(2)}×`;
  dom.aiEnabled.checked = config.aiEnabled;
  dom.aiBaseUrl.value = config.aiBaseUrl;
  dom.aiKey.value = config.aiKey;
  dom.aiModel.value = config.aiModel;
  dom.aiFields.hidden = !config.aiEnabled;
  dom.storyView.dataset.turn = "idle";
  dom.storyView.dataset.finished = "false";
  dom.customWordsDetails.open = selectedIds.length > 0;
  renderCustomDomainSelect();
  renderWordPicker();
  renderLearningPath();
  renderPreview();
  populateVoices();
  updateAIUI();
  renderCapabilityChips();
  bindSetupEvents();
  bindStageEvents();
  bindSheetEvents();
  registerServiceWorkerUpdates();
  if ("speechSynthesis" in window) {
    window.speechSynthesis.onvoiceschanged = populateVoices;
    // Safari may populate voices shortly after load without firing the event.
    setTimeout(populateVoices, 700);
  }
  if (selectedIds.length) {
    config.focusIds = [...selectedIds];
  }
}

initialize();
