/**
 * ESL Early-Childhood Teacher Lesson Guide (教学备课卡与教学法支持)
 *
 * Designed for English teachers and parents co-reading with 3-5 year olds:
 * - CEFR Pre-A1 communicative objectives
 * - Target sentence frames (gradually scaling from Stage 1 to Stage 4)
 * - Phonics & phonemic awareness cues (for gentle scaffolding, never drills)
 * - Total Physical Response (TPR) gestures
 * - Pre-story warm-up & post-story real-life extension activities
 */

export const BOOK_GUIDES = {
  "little-star": {
    cefr: "Pre-A1 · 入门问候与方位",
    objective: "用打招呼、致谢与道晚安完成一次完整的睡前礼貌对话，感知 up（向上）的空间方向。",
    frames: ["Hello, little star!", "Up you go!", "Thank you!", "Goodnight, moon!"],
    phonics: { sound: "/h/ & /s/", letters: "H · S", examples: ["hello", "home", "star"], cue: "/s/, /s/, star!" },
    tpr: "讲到 up 时双手从胸前慢慢举过头顶；说 goodnight 时双手合十贴在脸颊旁歪头闭眼。",
    warmup: "指一指天花板或窗外，轻声问：'Look up! Is it dark? Where are the stars?'",
    extension: "今晚关灯准备睡觉前，和宝宝一起向窗外挥手说一句：'Goodnight, stars! Goodnight, moon!'",
  },
  "duck-quack": {
    cefr: "Pre-A1 · 鼓励与情绪表达",
    objective: "在鼓励小鸭子的过程中练习加油句型 'You can do it!' 与欢呼词 'Hooray!'，建立开口自信。",
    frames: ["Hello, Pip!", "You can do it!", "Hooray!", "Bye-bye, friend!"],
    phonics: { sound: "/k/ & /f/", letters: "Q · F", examples: ["quack", "friend"], cue: "/kw/, /kw/, quack!" },
    tpr: "说 'You can do it!' 时握紧小拳头加油；说 splash 时原地轻轻跳一下。",
    warmup: "先用小小的气音问宝宝：'Shh, can you make a tiny squeak? Now a big QUACK!'",
    extension: "宝宝穿鞋或搭积木遇到小困难时，用故事里的句型鼓励他：'You can do it!'",
  },
  "sleepy-seed": {
    cefr: "Pre-A1 · 自然观察与请求",
    objective: "理解植物生长需要水（water）和阳光（sun），并练习用礼貌词 'please' 和 'thank you' 表达需求。",
    frames: ["Water, please!", "Good morning, sun!", "Yellow flower!"],
    phonics: { sound: "/w/ & /s/", letters: "W · S", examples: ["water", "sun"], cue: "/w/, /w/, water!" },
    tpr: "从蹲在地上抱紧自己（种子），随着 'Up, up, up!' 慢慢站起来张开双手变成太阳花。",
    warmup: "把手掌攥成小拳头当种子：'I have a tiny seed in my hand. Shh, it is sleeping!'",
    extension: "给家里的小盆栽浇水时，邀请宝宝一起说：'Water, please! Grow up, up, up!'",
  },
  "red-ball": {
    cefr: "Pre-A1 · 颜色、动作与求助",
    objective: "结合颜色词（red / yellow）与动作词（bounce），在帮皮球回家的故事里自然说出求助词 'Help!'。",
    frames: ["Bounce, bounce!", "Help, please!", "Play again!"],
    phonics: { sound: "/b/ & /h/", letters: "B · H", examples: ["ball", "bounce", "help"], cue: "/b/, /b/, ball!" },
    tpr: "每听到一次 bounce 就原地弹跳一下；听到 help 时张开双臂做招手呼唤动作。",
    warmup: "拿一个圆圆的球或抱枕滚一滚，问宝宝：'What color is it? Can it bounce?'",
    extension: "和宝宝在客厅滚球玩时，轮流喊 'Bounce!' 和 'Play again!'",
  },
  "rainbow-umbrella": {
    cefr: "Pre-A1 · 天气与友善分享",
    objective: "认识下雨天与彩虹的因果变化，练习邀请朋友躲雨：'Come under my umbrella!'。",
    frames: ["Drip, drop, rain!", "Come here, bunny!", "Look! A rainbow!"],
    phonics: { sound: "/r/ & /ʌ/", letters: "R · U", examples: ["rain", "rainbow", "umbrella"], cue: "/r/, /r/, rain!" },
    tpr: "十指从高处抖动下落模仿雨滴（drip, drop）；双手在头顶撑开当大雨伞。",
    warmup: "用手指轻轻敲桌面模仿雨声：'Tap, tap, tap! Listen! Is it sunny or rainy?'",
    extension: "下次下雨打伞出门时，让宝宝抓着伞柄说：'Rain, rain! Under my umbrella!'",
  },
  "fox-mitten": {
    cefr: "Pre-A1 · 冬季衣物与温度感知",
    objective: "通过帮小狐狸找手套、围围巾和堆雪人，感受 cold 与 warm 的对比并表达关心。",
    frames: ["Brrr, snow!", "Where is my mitten?", "Warm and cozy!"],
    phonics: { sound: "/s/ & /m/", letters: "S · M", examples: ["snow", "snowman", "mitten"], cue: "/m/, /m/, mitten!" },
    tpr: "说 snow / brrr 时抱紧双臂轻轻发抖；说 warm 时双手搓热贴在脸颊上。",
    warmup: "假装吹一口冷气：'Brrr! My hands are cold! How can we make them warm?'",
    extension: "出门戴手套或围围巾时，边穿边说：'Put on my mitten! Now my hands are warm!'",
  },
};

const STAGE_OBJECTIVES = {
  1: {
    cefr: "Pre-A1 Stage 1 · 声音联结与单字回应",
    goal: "建立英语语音安全感：听懂核心名词并用单词、拟声词或短呼唤回应 Coco。",
    frameHint: "核心支架：Hello, [词]! / Look, a [词]!",
  },
  2: {
    cefr: "Pre-A1 Stage 2 · 属性描述与复现拓展",
    goal: "把颜色、形状、感觉与已学词汇连成两词短语，在故事中重逢旧词。",
    frameHint: "核心支架：A [属性] [词]! / I see [词].",
  },
  3: {
    cefr: "Pre-A1 Stage 3 · 动作指令与生活句型",
    goal: "将高频动词、衣物和天气放进完整短句，能听懂并做出对应身体动作。",
    frameHint: "核心支架：I can [动作]! / Put on your [衣物].",
  },
  4: {
    cefr: "Pre-A1+ Stage 4 · 综合复习与故事创编",
    goal: "用 2–3 个已学词汇串联表达自己的想法，敢于用整句回答开放式问题。",
    frameHint: "核心支架：First..., then... / I like [词]!",
  },
};

const DOMAIN_NOTES = {
  1: {
    frames: ["Look! A [word]!", "The [word] says...", "Hello, [word]!"],
    tpr: "模仿小动物的招牌动作与叫声（摇尾巴、扇翅膀、池塘游水）。",
    extension: "散步或看绘本遇到动物时，问宝宝：'Who is it? What does it say?'",
  },
  2: {
    frames: ["Yummy [word]!", "I want an [word], please.", "Sweet and juicy!"],
    tpr: "假装咬一口水果发出 Crunch! 声音，或摸摸小肚子说 Yummy!",
    extension: "切水果或吃加餐时，请宝宝点餐：'Apple or banana, please?'",
  },
  3: {
    frames: ["It is [word]!", "I see [word]!", "Draw a big [word]!"],
    tpr: "在房间里找一找对应颜色的物品，或用手指在空中描出形状。",
    extension: "穿衣服或搭积木时玩颜色寻宝：'Can you find something blue?'",
  },
  4: {
    frames: ["Touch your [word]!", "This is my [word].", "Clap and jump!"],
    tpr: "边听边指认自己和玩偶的身体部位，玩一轮 'Coco Says' 听指令游戏。",
    extension: "洗漱或穿衣时顺口互动：'Where is your nose? Wash your hands!'",
  },
  5: {
    frames: ["I love my [word]!", "A big hug for [word]!", "Hello, [word]!"],
    tpr: "伸出双臂给自己或身边的家人一个大大的温暖拥抱。",
    extension: "睡前或道别时鼓励宝宝向家人说一句：'I love you, Mom / Dad!'",
  },
  6: {
    frames: ["It is [word] today!", "Put on your [word]!", "Open the [word]!"],
    tpr: "根据天气做动作（撑伞、戴帽子、抱紧防风），把穿衣和英语连在一起。",
    extension: "每天早上拉开窗帘看天气：'Look outside! Is it sunny or rainy?'",
  },
  7: {
    frames: ["One, two, three, four!", "Bounce the [word]!", "Beep beep, [word]!"],
    tpr: "伸出小手指点数数量，或模仿拍球、开车、抱泰迪熊。",
    extension: "收拾玩具时一起边放进收纳箱边数数：'One car, two balls!'",
  },
};

const UNIT_OVERRIDES = {
  "farm-hello": { warmup: "和宝宝一起学小狗汪汪叫：'Woof woof! Who is waking up on the farm?'" },
  "fruit-picnic": { warmup: "假装打开野餐篮：'Open the basket! What yummy fruit is inside?'" },
  "colorful-farm": { warmup: "指指宝宝衣服上的颜色：'Look! Red or blue? What color do you see?'" },
  "love-family": { warmup: "先抱抱身边的家人或玩偶：'Give a warm hug! Who loves you at home?'" },
  "count-fruit": { warmup: "伸出一根再伸出两根手指：'One, two! Let's count with our fingers!'" },
  "toy-party": { warmup: "准备开始玩具派对：'Let's count 1, 2, 3, 4 and cheer Hooray!'" },
};

const PHONICS_SOUNDS = {
  a: "/æ/", b: "/b/", c: "/k/", d: "/d/", e: "/e/", f: "/f/", g: "/ɡ/",
  h: "/h/", i: "/ɪ/", j: "/dʒ/", k: "/k/", l: "/l/", m: "/m/", n: "/n/",
  o: "/ɒ/", p: "/p/", q: "/kw/", r: "/r/", s: "/s/", t: "/t/", u: "/ʌ/",
  v: "/v/", w: "/w/", x: "/ks/", y: "/j/", z: "/z/",
};

export function getPhonicsCue(wordEn) {
  const clean = String(wordEn || "").trim();
  if (!clean) return "";
  const lower = clean.toLowerCase();
  if (lower.startsWith("sh")) return `/ʃ/, /ʃ/, ${clean}!`;
  if (lower.startsWith("th")) return `/θ/, /θ/, ${clean}!`;
  if (lower.startsWith("ch")) return `/tʃ/, /tʃ/, ${clean}!`;
  if (lower.startsWith("qu")) return `/kw/, /kw/, ${clean}!`;
  const ch = lower[0];
  const sound = PHONICS_SOUNDS[ch];
  return sound ? `${sound}, ${sound}, ${clean}!` : `${clean}!`;
}

export function getLessonGuide(story) {
  if (!story) return null;
  if (story.bookId && BOOK_GUIDES[story.bookId]) {
    const g = BOOK_GUIDES[story.bookId];
    return {
      ...g,
      typeLabel: "动画绘本教案",
      words: story.focusWords || [],
    };
  }

  const stageMeta = STAGE_OBJECTIVES[story.stage] || STAGE_OBJECTIVES[1];
  const domainMeta = DOMAIN_NOTES[story.themeDay] || DOMAIN_NOTES[1];
  const unitExtra = story.unitId ? (UNIT_OVERRIDES[story.unitId] || {}) : {};
  const focusWords = Array.isArray(story.focusWords) ? story.focusWords : [];
  const sampleWord = focusWords[0]?.en?.toLowerCase() || "friend";
  const frames = domainMeta.frames.map((frame) => frame.replace("[word]", sampleWord));
  const letters = [...new Set(focusWords.map((w) => w.en.slice(0, 1).toUpperCase()).filter(Boolean))].join(" · ") || "A";
  const firstWord = focusWords[0]?.en || "Hello";

  return {
    typeLabel: story.custom ? "自选词盒教案" : `第 ${story.stage} 阶段 · Week ${story.week} 教案`,
    cefr: story.custom ? "Pre-A1 · 自由主题定制" : stageMeta.cefr,
    objective: story.custom
      ? `围绕家长选定的 ${focusWords.map((w) => w.en).join(" / ")}，在轻松故事语境中鼓励宝宝听辨与开口。`
      : `${stageMeta.goal}（${stageMeta.frameHint}）`,
    frames,
    phonics: {
      sound: focusWords.map((w) => getPhonicsCue(w.en).split(",")[0]).filter(Boolean).slice(0, 2).join(" & ") || "/h/",
      letters,
      examples: focusWords.map((w) => w.en.toLowerCase()),
      cue: getPhonicsCue(firstWord),
    },
    tpr: domainMeta.tpr,
    warmup: unitExtra.warmup || `在开始前指着屏幕上的小动物或图画问宝宝：'Look! What do you see?'`,
    extension: domainMeta.extension,
    words: focusWords,
  };
}
