import { CURRICULUM } from "./curriculum.js";
import { STORY_SCRIPTS } from "./story-scripts.js";
import { getPhonicsCue } from "./lesson-guide.js";

/**
 * Long-term story curriculum for three-year-olds.
 *
 * 32 short stories are arranged in 4 stages over 16 weeks (2 stories per week).
 * All 56 words are introduced once, then revisited in later stories. Reviews are
 * just more listening and talking together — there is no mastery score or test.
 * The optional AI only helps react to what a child actually says.
 */

const DOMAINS = {
  1: {
    key: "animals",
    title: "Coco and the Noisy Farm",
    palette: { sky: "#D6F5E8", sky2: "#FFF8D9", ground: "#9AD9B8", accent: "#F59E0B", deep: "#0F766E" },
    movement: {
      art: "jump",
      line: "Let's hop like happy farm animals!",
      prompt: "Jump like a little frog! Jump, jump, jump! Can you say jump?",
      target: "jump",
      accepted: ["jump", "jumps", "jumping", "jumped", "hop", "hops", "hopping", "hopped"],
      cheer: "Jump! Yes! You are a bouncy little frog!",
    },
  },
  2: {
    key: "fruits",
    title: "Coco's Yummy Fruit Picnic",
    palette: { sky: "#FFE7D1", sky2: "#FFF7DD", ground: "#F8C8A0", accent: "#F97316", deep: "#9A3412" },
    movement: {
      art: "apple",
      line: "Let's stretch up tall in the fruit garden!",
      prompt: "Reach up high and pick an apple! Reach, reach, reach! Can you say apple?",
      target: "apple",
      accepted: ["apple", "apples", "reach", "reaching", "pick", "picking"],
      cheer: "Apple! Yes! Crunch, crunch, yummy apple!",
    },
  },
  3: {
    key: "colors",
    title: "Coco Paints a Rainbow",
    palette: { sky: "#E9DEFF", sky2: "#FFE7F1", ground: "#C4B5FD", accent: "#EC4899", deep: "#5B21B6" },
    movement: {
      art: "circle",
      line: "Let's paint a big shape in the air!",
      prompt: "Draw a big circle in the air! Round and round! Can you say circle?",
      target: "circle",
      accepted: ["circle", "circles", "round", "draw", "drawing"],
      cheer: "Circle! Yes! A big, round circle!",
    },
  },
  4: {
    key: "body",
    title: "Coco's Wiggle Wiggle Day",
    palette: { sky: "#DDF2FF", sky2: "#FFF4D8", ground: "#93C5FD", accent: "#F97316", deep: "#075985" },
    movement: {
      art: "clap",
      line: "Let's wake up our hands and feet!",
      prompt: "Clap your hands! Clap, clap, clap! Can you say clap?",
      target: "clap",
      accepted: ["clap", "claps", "clapping", "clapped"],
      cheer: "Clap! Yes! Clap, clap, clap!",
    },
  },
  5: {
    key: "family",
    title: "Coco's Warm Hug",
    palette: { sky: "#FFE3DF", sky2: "#FFF5E6", ground: "#FDBA74", accent: "#F43F5E", deep: "#9F1239" },
    movement: {
      art: "heart",
      line: "Let's share a big, warm hug!",
      prompt: "Give yourself a big hug! Hug, hug! Can you say hug?",
      target: "hug",
      accepted: ["hug", "hugs", "hugging", "hugged"],
      cheer: "Hug! Yes! A big, warm hug!",
    },
  },
  6: {
    key: "weather",
    title: "A Sunny, Rainy, Windy Day",
    palette: { sky: "#DCEEFF", sky2: "#F3F4F6", ground: "#A5C9E8", accent: "#0EA5E9", deep: "#1E3A8A" },
    movement: {
      art: "windy",
      line: "Let's play with the weather!",
      prompt: "Blow like the wind! Whoosh, whoosh! Can you say windy?",
      target: "windy",
      accepted: ["windy", "wind", "winds", "whoosh", "blow", "blowing"],
      cheer: "Windy! Whoosh! You blow like the wind!",
    },
  },
  7: {
    key: "toys",
    title: "The Toy Party",
    palette: { sky: "#FFF3C4", sky2: "#FFE2D2", ground: "#FCD34D", accent: "#8B5CF6", deep: "#5B21B6" },
    movement: {
      art: "ball",
      line: "Let's play at the toy party!",
      prompt: "Bounce the ball! Bounce, bounce, bounce! Can you say ball?",
      target: "ball",
      accepted: ["ball", "balls", "bounce", "bouncing", "bounced"],
      cheer: "Ball! Yes! Bounce, bounce, bounce!",
    },
  },
};

export const STAGES = [
  {
    number: 1,
    short: "听见与模仿",
    title: "第一阶段 · 听见与模仿",
    weeks: "第 1–4 周",
    description: "先听熟悉的声音、动物和家人。一次只认识 2–3 个词，愿意跟着发声就很好。",
    color: "#0f766e",
    soft: "#e2f5ee",
  },
  {
    number: 2,
    short: "身边的词",
    title: "第二阶段 · 身边的词",
    weeks: "第 5–8 周",
    description: "把水果、形状、身体、家人和天气连到小故事里；每个故事都有 1 个老朋友回来。",
    color: "#b45309",
    soft: "#fff1d6",
  },
  {
    number: 3,
    short: "动作与小故事",
    title: "第三阶段 · 动作与小故事",
    weeks: "第 9–12 周",
    description: "更多动作、衣物和生活场景。新词变成 1–2 个，复习词一点点增多，故事更长一点。",
    color: "#7c3aed",
    soft: "#f1eafe",
  },
  {
    number: 4,
    short: "复习与表达",
    title: "第四阶段 · 复习与表达",
    weeks: "第 13–16 周",
    description: "每周只加 1 个新词，其余都是老朋友；最后两篇用 3 个复习词自由串联，不考试。",
    color: "#be123c",
    soft: "#ffe8ee",
  },
];

/**
 * newIds are words introduced for the first time; reviewIds have appeared in an
 * earlier story. Every one of the 56 original words is introduced exactly once.
 */
const UNIT_DEFINITIONS = [
  // Stage 1 · weeks 1–4 · 18 new words, 6 gentle reviews
  {
    id: "farm-hello", stage: 1, domainDay: 1, newIds: ["dog", "cat", "duck"], reviewIds: [],
    title: "Hello, Noisy Farm", cn: "农场早上好", tagline: "听，农场的朋友在说早安",
    opening: "The sun is up! Let's say good morning to the farm friends.",
    closing: "What a happy morning on the farm! Bye-bye, farm friends!",
  },
  {
    id: "fruit-picnic", stage: 1, domainDay: 2, newIds: ["apple", "banana", "orange"], reviewIds: [],
    title: "Coco's Fruit Picnic", cn: "水果野餐会", tagline: "红苹果、黄香蕉、甜橙子",
    opening: "Yum! Let's open our picnic basket and find something yummy.",
    closing: "What a sweet picnic! Thank you, little friend!",
  },
  {
    id: "colorful-farm", stage: 1, domainDay: 3, newIds: ["red", "blue"], reviewIds: ["dog"],
    title: "Red and Blue on the Farm", cn: "红色和蓝色", tagline: "小狗身上有什么颜色呢",
    opening: "Look! Red and blue are hiding on the farm today.",
    closing: "Red and blue, what pretty colors! Let's keep them in our story.",
  },
  {
    id: "love-family", stage: 1, domainDay: 5, newIds: ["mom", "dad"], reviewIds: ["cat"],
    title: "A Hug for Mom and Dad", cn: "给爸爸妈妈一个抱抱", tagline: "家里的抱抱最温暖",
    opening: "Knock, knock! Someone at home loves you very much.",
    closing: "A big warm hug for Mom and Dad! See you next story.",
  },
  {
    id: "count-fruit", stage: 1, domainDay: 7, newIds: ["one", "two"], reviewIds: ["apple"],
    title: "One Apple, Two Apples", cn: "一个苹果，两个苹果", tagline: "伸出小手指，一起数一数",
    opening: "Let's count with our fingers and share a crunchy snack.",
    closing: "One, two! You listened and played with Coco. Wonderful!",
  },
  {
    id: "colors-garden", stage: 1, domainDay: 3, newIds: ["yellow", "green"], reviewIds: ["duck"],
    title: "Yellow Sun, Green Garden", cn: "黄色太阳，绿色花园", tagline: "找一找黄色和绿色",
    opening: "The garden is waking up in yellow and green.",
    closing: "Yellow and green, what a sunny garden! Bye-bye, little friend!",
  },
  {
    id: "my-face", stage: 1, domainDay: 4, newIds: ["head", "nose"], reviewIds: ["mom"],
    title: "Touch Your Head and Nose", cn: "摸摸头，点点鼻子", tagline: "和小手玩一个身体游戏",
    opening: "Let's play a little body game together. Are you ready?",
    closing: "Tap, tap, tap! What a fun body game!",
  },
  {
    id: "toy-time", stage: 1, domainDay: 7, newIds: ["ball", "car"], reviewIds: ["red"],
    title: "Bouncy Ball, Beep Beep Car", cn: "小皮球和小汽车", tagline: "拍一拍皮球，开一开小车",
    opening: "Toy time! Something bouncy and something beeping are waiting.",
    closing: "Beep beep, bounce bounce! The toys are ready for a nap.",
  },
  // Stage 2 · weeks 5–8 · 16 new words, 8 reviews
  {
    id: "farm-more", stage: 2, domainDay: 1, newIds: ["cow", "pig"], reviewIds: ["dog"],
    title: "Moo! Oink! More Farm Friends", cn: "奶牛和小猪", tagline: "听，农场又来了新朋友",
    opening: "Moo! Oink! Who is making those funny sounds?",
    closing: "Moo and oink! The farm is full of new friends.",
  },
  {
    id: "fruit-salad", stage: 2, domainDay: 2, newIds: ["grape", "watermelon"], reviewIds: ["banana"],
    title: "Watermelon and Grape Salad", cn: "西瓜葡萄沙拉", tagline: "紫色的葡萄，大大的西瓜",
    opening: "Let's make a big bowl of colorful fruit salad!",
    closing: "Watermelon and grapes, so juicy and sweet! What a tasty story.",
  },
  {
    id: "shapes-sky", stage: 2, domainDay: 3, newIds: ["star", "circle"], reviewIds: ["blue"],
    title: "A Star, a Circle, and the Blue Sky", cn: "星星、圆形和蓝天", tagline: "用小手在空中画一画",
    opening: "Look up! A star and a circle are playing in the blue sky.",
    closing: "Round and twinkly, what a pretty sky!",
  },
  {
    id: "face-more", stage: 2, domainDay: 4, newIds: ["eyes", "mouth"], reviewIds: ["nose"],
    title: "Eyes to See, Mouth to Sing", cn: "亮眼睛，小嘴巴", tagline: "眨眨眼，张张嘴",
    opening: "Let's wake up our eyes and our mouth for a singing game.",
    closing: "Blink, blink, sing, sing! What a happy face!",
  },
  {
    id: "grandparents", stage: 2, domainDay: 5, newIds: ["grandma", "grandpa"], reviewIds: ["dad"],
    title: "Grandma and Grandpa's Smile", cn: "爷爷奶奶笑一笑", tagline: "爷爷奶奶的拥抱也很甜",
    opening: "Knock, knock! Grandma and Grandpa have the warmest smiles.",
    closing: "Grandma and Grandpa love you so! Let's wave bye-bye.",
  },
  {
    id: "weather-sun-rain", stage: 2, domainDay: 6, newIds: ["sunny", "rainy"], reviewIds: ["yellow"],
    title: "Sunny Day, Rainy Day", cn: "晴天和雨天", tagline: "太阳出来啦，雨滴落下来",
    opening: "Look outside! The weather is playing hide and seek today.",
    closing: "Sunny or rainy, Coco loves a story with you.",
  },
  {
    id: "hands-feet", stage: 2, domainDay: 4, newIds: ["hands", "feet"], reviewIds: ["head"],
    title: "Clap Your Hands, Stomp Your Feet", cn: "拍拍手，跺跺脚", tagline: "全身一起动起来",
    opening: "Let's make a happy rhythm with our hands and feet.",
    closing: "Wiggle, clap, stomp, stomp! What a lively story!",
  },
  {
    id: "bird-fish", stage: 2, domainDay: 1, newIds: ["bird", "fish"], reviewIds: ["duck"],
    title: "Bird in the Sky, Fish in the Pond", cn: "小鸟和鱼儿", tagline: "天上飞一飞，水里游一游",
    opening: "Look up, look down! Two little friends are saying hello.",
    closing: "Fly high, swim low! Bye-bye, bird and fish!",
  },
  // Stage 3 · weeks 9–12 · 15 new words, 9 reviews
  {
    id: "berry-garden", stage: 3, domainDay: 2, newIds: ["strawberry", "pear"], reviewIds: ["apple"],
    title: "Strawberry and Pear in the Garden", cn: "草莓和梨子", tagline: "红红的草莓，甜甜的梨",
    opening: "Let's tip-toe through the garden and find two sweet surprises.",
    closing: "Yummy strawberry, juicy pear! What a sweet adventure.",
  },
  {
    id: "pink-mango", stage: 3, domainDay: 2, newIds: ["mango", "pink"], reviewIds: ["banana"],
    title: "Mango and the Pink Smoothie", cn: "芒果和粉色冰沙", tagline: "黄色芒果变成了粉色冰沙",
    opening: "Let's stir, stir, stir a colorful smoothie with Coco.",
    closing: "Slurp! Mango and pink made a yummy, playful story.",
  },
  {
    id: "clap-jump", stage: 3, domainDay: 4, newIds: ["clap", "jump"], reviewIds: ["hands"],
    title: "Clap, Clap, Jump, Jump!", cn: "拍一拍，跳一跳", tagline: "一边拍手一边蹦蹦跳",
    opening: "Stand up, little friend! Let's wake up our happy feet.",
    closing: "Clap, clap, jump, jump! What a bouncy adventure!",
  },
  {
    id: "baby-brother", stage: 3, domainDay: 5, newIds: ["baby", "brother"], reviewIds: ["grandma"],
    title: "Hello, Baby Brother", cn: "你好，小弟弟", tagline: "轻轻的，小宝宝在睡觉",
    opening: "Shh, tip-toe! A tiny new friend is visiting today.",
    closing: "Peek-a-boo, little baby! What a gentle story.",
  },
  {
    id: "sister-home", stage: 3, domainDay: 5, newIds: ["sister", "home"], reviewIds: ["grandpa"],
    title: "Sister Comes Home", cn: "姐姐回家了", tagline: "家是暖暖的地方",
    opening: "Open the door! Someone is coming home with a big smile.",
    closing: "Welcome home, sister! Home is where our hugs live.",
  },
  {
    id: "rainy-outfit", stage: 3, domainDay: 6, newIds: ["hat", "coat"], reviewIds: ["rainy"],
    title: "A Hat and a Coat for Rainy Day", cn: "下雨天的小帽子和外套", tagline: "穿上暖暖的，再出门吧",
    opening: "Drip, drop! Let's get ready for a little rainy walk.",
    closing: "Hat and coat, cozy and warm! Splash, splash, what fun!",
  },
  {
    id: "shoes-umbrella", stage: 3, domainDay: 6, newIds: ["shoes", "umbrella"], reviewIds: ["rainy"],
    title: "Shoes, Umbrella, Splash!", cn: "穿上小鞋，撑起雨伞", tagline: "滴答滴答，我们去踩水花",
    opening: "Drip, drop! What goes on our feet and opens above our head?",
    closing: "Splash, splash! What a cozy walk in the rain.",
  },
  {
    id: "woolly-sheep", stage: 3, domainDay: 1, newIds: ["sheep"], reviewIds: ["cow", "pig"],
    title: "Sheep's Woolly Day", cn: "绵羊的软绵绵一天", tagline: "摸一摸软软的羊毛",
    opening: "Baa! Something soft and woolly is hiding in the meadow.",
    closing: "Baa, baa, soft little sheep! What a cozy story.",
  },
  // Stage 4 · weeks 13–16 · 7 new words, 17 reviews, then a review-only finale
  {
    id: "cloudy-day", stage: 4, domainDay: 6, newIds: ["cloudy"], reviewIds: ["sunny", "rainy"],
    title: "Cloudy, Sunny, Rainy: Weather Fun", cn: "天气变变变", tagline: "云朵来了，太阳和雨滴也来啦",
    opening: "Look up! The sky is putting on a weather show today.",
    closing: "Cloudy, sunny, rainy, hooray! The sky always has a story to tell.",
  },
  {
    id: "kite-sky", stage: 4, domainDay: 7, newIds: ["kite"], reviewIds: ["bird", "blue"],
    title: "Kite Up in the Blue Sky", cn: "风筝飞上蓝天", tagline: "拉着风筝线，和小鸟一起飞",
    opening: "Hold tight! Something colorful is ready to dance in the wind.",
    closing: "Fly high, little kite! What a breezy, beautiful story.",
  },
  {
    id: "windy-day", stage: 4, domainDay: 6, newIds: ["windy"], reviewIds: ["cloudy", "sunny"],
    title: "Whoosh! The Windy Day", cn: "呼——刮风啦", tagline: "听，风在唱歌",
    opening: "Whoosh! Can you hear the wind playing outside?",
    closing: "Whoosh, whoosh, windy day! Let's curl up for the next story.",
  },
  {
    id: "teddy-hug", stage: 4, domainDay: 7, newIds: ["teddy"], reviewIds: ["baby", "brother"],
    title: "Teddy's Gentle Hug", cn: "泰迪熊的抱抱", tagline: "抱一抱软软的泰迪熊",
    opening: "There is a soft friend on the pillow who gives the best hugs.",
    closing: "Hug, hug, teddy bear! What a cuddly story.",
  },
  {
    id: "pink-heart", stage: 4, domainDay: 3, newIds: ["heart"], reviewIds: ["pink", "mom"],
    title: "A Pink Heart for Mom", cn: "送给妈妈的粉色爱心", tagline: "比一个爱心，说一声爱你",
    opening: "Let's fold our hands and make a little gift from the heart.",
    closing: "A pink heart just for you! I love our story time.",
  },
  {
    id: "counting-three", stage: 4, domainDay: 7, newIds: ["three"], reviewIds: ["one", "two"],
    title: "One, Two, Three Little Stars", cn: "一、二、三颗小星星", tagline: "伸出三根手指，再来数一遍",
    opening: "Let's count together and see how many twinkles we can find.",
    closing: "One, two, three! What a bright little story.",
  },
  {
    id: "four-toys", stage: 4, domainDay: 7, newIds: ["four"], reviewIds: ["car", "ball"],
    title: "Four Little Toys Go Out", cn: "四个小玩具出门啦", tagline: "数到四，玩具们一起玩",
    opening: "Beep beep, bounce bounce! Our toy friends are ready for an adventure.",
    closing: "One, two, three, four! What a busy, happy toy parade.",
  },
  {
    id: "toy-party", stage: 4, domainDay: 7, newIds: [], reviewIds: ["teddy", "kite", "ball"],
    title: "The Big Toy Party", cn: "玩具大派对", tagline: "和喜欢的小玩具们一起复习",
    opening: "Welcome to the toy party! All our favorite friends are here.",
    closing: "What a wonderful party! Thank you for every story we shared.",
  },
];

function findWord(id) {
  for (const day of CURRICULUM) {
    const word = day.words.find((item) => item.id === id);
    if (word) return word;
  }
  return null;
}

export const STORY_UNITS = UNIT_DEFINITIONS.map((unit, index) => {
  const newIds = [...unit.newIds];
  const reviewIds = [...unit.reviewIds];
  const focusIds = [...newIds, ...reviewIds];
  const domain = DOMAINS[unit.domainDay];
  const day = CURRICULUM.find((item) => item.day === unit.domainDay) || CURRICULUM[0];
  return {
    ...unit,
    order: index + 1,
    week: Math.floor(index / 2) + 1,
    slot: index % 2 === 0 ? "A" : "B",
    newIds,
    reviewIds,
    focusIds,
    cover: (findWord(focusIds[0]) || day.words[0]).id,
    titleEn: unit.title,
    theme: day.theme,
    themeCn: day.cn,
    palette: domain.palette,
    movement: domain.movement,
  };
});

export const STORY_META = Object.fromEntries(
  CURRICULUM.map((day) => [
    day.day,
    { ...DOMAINS[day.day], cn: day.cn, tagline: "Coco 自选词故事盒" },
  ])
);

export function getStages() {
  return STAGES.map((stage) => ({ ...stage, units: STORY_UNITS.filter((unit) => unit.stage === stage.number) }));
}

export function getStoryUnit(unitId) {
  return STORY_UNITS.find((unit) => unit.id === unitId) || STORY_UNITS[0];
}

export function getUnitsByStage(stageNumber) {
  return STORY_UNITS.filter((unit) => unit.stage === Number(stageNumber));
}

export function getNextUnit(unitId) {
  const index = STORY_UNITS.findIndex((unit) => unit.id === unitId);
  return STORY_UNITS[(index + 1) % STORY_UNITS.length];
}

/**
 * "Recommended" only means the next story not yet opened, or the one heard
 * longest ago after all 32 have been visited. It is a listening history, not a
 * mastery judgement.
 */
export function getRecommendedUnit(history = []) {
  const entries = Array.isArray(history) ? history : [];
  const heard = new Map();
  entries.forEach((entry) => {
    if (typeof entry === "string") heard.set(entry, { unitId: entry, lastAt: 0, times: 1 });
    else if (entry && entry.unitId) heard.set(entry.unitId, entry);
  });
  const unseen = STORY_UNITS.find((unit) => !heard.has(unit.id));
  if (unseen) return unseen;
  return [...STORY_UNITS].sort((a, b) => (heard.get(a.id)?.lastAt || 0) - (heard.get(b.id)?.lastAt || 0))[0] || STORY_UNITS[0];
}

export function getStoryUnitPreview(unit) {
  const newWords = unit.newIds.map((id) => findWord(id)).filter(Boolean);
  const reviewWords = unit.reviewIds.map((id) => findWord(id)).filter(Boolean);
  return { unit, newWords, reviewWords };
}

const WORD_ALTS = {
  dog: ["woof", "woofs", "doggy", "doggie", "bark"],
  cat: ["kitty", "kitten", "meow", "miaow"],
  duck: ["ducky", "quack"],
  cow: ["moo"],
  pig: ["piggy", "oink"],
  sheep: ["baa", "lamb"],
  bird: ["birdy", "tweet", "chirp"],
  fish: ["splash", "bubble"],
  eyes: ["eye"],
  feet: ["foot"],
  hands: ["hand"],
  shoes: ["shoe"],
  mom: ["mommy", "mum", "mummy", "mama"],
  dad: ["daddy", "dada", "papa"],
  grandma: ["granny", "nana", "gamma"],
  grandpa: ["granddad", "gampa"],
  banana: ["nana", "banan"],
  strawberry: ["berry"],
  watermelon: ["melon"],
  umbrella: ["brella"],
  sunny: ["sun"],
  cloudy: ["cloud"],
  rainy: ["rain"],
  teddy: ["bear", "teddy bear"],
};

const ME = "Coco";

function cleanName(value) {
  return String(value || "")
    .replace(/[\u0000-\u001f<>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 20);
}

export function normalizeSpeech(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function containsPhrase(text, phrase) {
  const haystack = normalizeSpeech(text);
  const needle = normalizeSpeech(phrase);
  if (!haystack || !needle) return false;
  return new RegExp(`(?:^|\\s)${escapeRegex(needle)}(?:\\s|$)`).test(haystack);
}

export function getAcceptedAnswers(target) {
  if (!target) return [];
  if (Array.isArray(target.accepted)) return target.accepted.map(normalizeSpeech).filter(Boolean);
  const base = normalizeSpeech(target.word || target);
  if (!base) return [];
  const variants = new Set([base]);
  if (WORD_ALTS[base]) WORD_ALTS[base].forEach((item) => variants.add(normalizeSpeech(item)));
  if (base.length > 2 && !base.endsWith("s")) variants.add(`${base}s`);
  if (base.endsWith("s") && base.length > 3) variants.add(base.slice(0, -1));
  return [...variants];
}

export function classifyResponse(transcript, alternatives, target) {
  const heard = [transcript, ...(Array.isArray(alternatives) ? alternatives : [])]
    .map(normalizeSpeech)
    .filter(Boolean);
  if (!heard.length) return "none";
  const accepted = getAcceptedAnswers(target);
  if (accepted.some((answer) => heard.some((text) => containsPhrase(text, answer)))) return "target";
  return "other";
}

export function getThemeList() {
  return CURRICULUM.map((day) => ({
    day: day.day,
    theme: day.theme,
    cn: day.cn,
    cover: day.cover,
    badge: day.badge,
    ...DOMAINS[day.day],
    words: day.words,
  }));
}

export function getTheme(themeDay) {
  return getThemeList().find((item) => item.day === Number(themeDay)) || getThemeList()[0];
}

/** Words selected by a parent from one word-bank domain (free-story mode). */
export function resolveCustomWords(domainDay, focusIds) {
  const day = CURRICULUM.find((item) => item.day === Number(domainDay)) || CURRICULUM[0];
  const requested = Array.isArray(focusIds) ? focusIds : [];
  const picked = [];
  requested.forEach((id) => {
    const word = day.words.find((item) => item.id === id);
    if (word && !picked.includes(word)) picked.push(word);
  });
  return (picked.length ? picked : day.words.slice(0, 3)).slice(0, 3);
}

// Kept as an alias for older imports and small helper scripts.
export const resolveFocusWords = resolveCustomWords;

function talkToName(name) {
  return name ? `, ${name}` : ", little friend";
}

function makeWelcome(name, focusWords, unit) {
  return {
    id: "welcome",
    kind: "welcome",
    artIds: focusWords.map((word) => word.id),
    kicker: "Once upon a story time…",
    line: `Hello${talkToName(name)}! I am ${ME}. ${unit.opening}`,
    cn: `你好${name ? "，" + name : "，小朋友"}！我是 Coco。${unit.tagline}。`,
    prompt: "Can you wave hello? Say hello!",
    target: { word: "hello", accepted: ["hello", "hi", "hey", "hiya", "good morning", "good afternoon", "hola"] },
    retry: "Hello! Hello! Let's say it together. Now your turn!",
    together: "Hello! Hello! Let's say it together. Hello!",
    model: "That's okay. I can wave for both of us. Hello, little friend! Let's begin our story!",
    praise: [
      "Hello! Hello! It's so lovely to hear you! Let's begin our story!",
      "Yay! Hello to you too! My owl ears are so happy! Let's begin!",
    ],
    other: "Ooh, I hear your voice! Hello to you, little friend! Let's begin our story!",
  };
}

function makeWordScene(word, index, total, unit) {
  const openers = [
    "Look, a little story friend!",
    "Oh, look who is here now!",
    "And look over there!",
  ];
  const lead = openers[index % openers.length];
  const targetWord = {
    word: word.en,
    accepted: getAcceptedAnswers({ word: word.en }),
  };
  if (WORD_ALTS[word.en.toLowerCase()]) {
    targetWord.accepted = [...new Set([...targetWord.accepted, ...WORD_ALTS[word.en.toLowerCase()]])];
  }
  return {
    id: `word-${word.id}`,
    kind: "word",
    wordId: word.id,
    wordEn: word.en,
    wordCn: word.cn,
    artIds: [word.id],
    kicker: `Story friend ${index + 1} of ${total}`,
    line: `${lead} ${word.en}! ${word.sent}`,
    cn: unit.tagline,
    prompt: `Can you say ${word.en}? … ${word.en}!`,
    target: targetWord,
    retry: `${getPhonicsCue(word.en)} Let's say it together. Now your turn!`,
    together: `${word.en}! ${word.en}! Let's say it together! ${word.en}!`,
    model: `That's okay! I can say it for you. ${word.en}. ${word.en}! You can say it next time.`,
    praise: [
      `Yay! ${word.en}! You said ${word.en}! That makes Coco so happy!`,
      `${word.en}! ${word.en}! What a lovely voice! Let's keep going!`,
      `I love that! ${word.en}! You are talking with Coco!`,
    ],
    other: `Ooh, I hear you! What a lovely voice! ${word.en}! ${word.en}! Let's keep going!`,
  };
}

function makeMovementScene(movement) {
  return {
    id: "movement",
    kind: "movement",
    artIds: [movement.art],
    kicker: "Wiggle break!",
    line: movement.line,
    cn: "动一动小身体，站起来学一学！",
    prompt: movement.prompt,
    target: { word: movement.target, accepted: movement.accepted },
    retry: `Let's move together! ${movement.target}! ${movement.target}! Now your turn!`,
    together: `Let's move together! ${movement.target}! ${movement.target}!`,
    model: `That's okay. Let's keep moving together! ${movement.target}, ${movement.target}! What fun!`,
    praise: [
      movement.cheer,
      `Yes! ${movement.target}! You are moving and talking with Coco! What fun!`,
    ],
    other: "Ooh, I hear you! What a happy voice! Let's keep moving!",
  };
}

function makeClosing(unit, name, focusWords) {
  const friendList = focusWords.map((word) => word.en).join(", ");
  const last = focusWords[focusWords.length - 1];
  return {
    id: "closing",
    kind: "closing",
    artIds: focusWords.map((word) => word.id),
    kicker: "The end… for now",
    line: `${unit.closing} We played with ${friendList}.`,
    cn: `故事讲完啦。今天我们和 ${focusWords.map((word) => word.cn).join("、")} 做了朋友。`,
    prompt: "Can you say bye-bye? … Bye-bye!",
    target: { word: "bye-bye", accepted: ["bye", "bye bye", "byebye", "goodbye", "good bye", "see you", "see ya"] },
    retry: "Bye-bye! Bye-bye! Let's say it together. Now your turn!",
    together: "Bye-bye! Bye-bye! Let's say it together. Bye-bye!",
    model: `That's okay. I will say bye-bye for us. Bye-bye, little friend! I had so much fun with ${last.en}!`,
    praise: [
      "Bye-bye! Thank you for talking with Coco! I had so much fun!",
      "Bye-bye, little friend! I loved our story together! Hooray!",
    ],
    other: "Ooh, I hear you! Bye-bye, little friend! I had so much fun with you!",
  };
}

function makeStoryPage(beat, unit, index) {
  return {
    id: `story-${index}`,
    kind: "story",
    interactive: false,
    artIds: Array.isArray(beat.artIds) && beat.artIds.length ? beat.artIds.slice(0, 3) : unit.focusIds.slice(0, 2),
    kicker: index === 2 ? "Turn the page…" : "Story time",
    line: beat.line,
    cn: beat.cn || unit.tagline,
  };
}

function makeScriptWordScene(beat, unit, index) {
  const word = findWord(beat.wordId);
  if (!word) throw new Error(`Story ${unit.id}: unknown word ${beat.wordId}`);
  const generic = makeWordScene(word, index, 3, unit);
  return {
    ...generic,
    kicker: `Story word ${index + 1} of 3`,
    line: beat.line,
    prompt: beat.prompt || generic.prompt,
    cn: beat.cn || `邀请宝宝说 “${word.en}”（${word.cn}）。故事里的一次自然互动，不评价发音。`,
    praise: Array.isArray(beat.praise) && beat.praise.length ? beat.praise : generic.praise,
    other: beat.other || generic.other,
  };
}

function makeOpenPage(beat, unit, index) {
  return {
    id: `open-${index}`,
    kind: "open",
    interactive: true,
    acceptAnySpeech: true,
    artIds: Array.isArray(beat.artIds) && beat.artIds.length ? beat.artIds.slice(0, 3) : unit.focusIds.slice(0, 3),
    kicker: "Your turn to imagine!",
    line: beat.line,
    cn: beat.cn || "轮到你啦！宝宝说什么都可以，Coco 都会认真听。",
    prompt: beat.prompt,
    target: null,
    retry: beat.retry || "You can say anything you like. Coco is listening!",
    together: beat.together || "Let's think together! What a fun idea!",
    model: beat.model || "That's a lovely thought! Let's turn the page and see!",
    opens: Array.isArray(beat.opens) && beat.opens.length
      ? beat.opens
      : [
          "What a wonderful idea! I love the way you are thinking! Let's turn the page!",
          "Ooh, what a lovely thought! You are telling the story with Coco!",
        ],
    other: beat.other || "Ooh, I hear your idea! What a lovely voice! Let's turn the page!",
  };
}

export function openReaction(scene, mentionedWord = null, variant = 0) {
  const options = Array.isArray(scene.opens) && scene.opens.length
    ? scene.opens
    : ["What a wonderful idea! Let's turn the page and see!"];
  const pick = options[Math.abs(variant) % options.length];
  if (mentionedWord) return `${mentionedWord.en}! ${pick}`;
  return pick;
}

function buildCuratedScenes(unit, domain, focusWords, name) {
  const script = STORY_SCRIPTS[unit.id];
  if (!script) return null;
  const scenes = [
    makeWelcome(name, focusWords, unit),
    makeStoryPage(script.storyA, unit, 1),
    makeScriptWordScene(script.word1, unit, 0),
    makeStoryPage(script.storyB, unit, 2),
    makeScriptWordScene(script.word2, unit, 1),
    makeOpenPage(script.open, unit, 6),
    makeMovementScene(domain.movement),
  ];
  if (script.storyC) scenes.push(makeStoryPage(script.storyC, unit, 7));
  scenes.push(makeScriptWordScene(script.word3, unit, 2));
  scenes.push(makeClosing(unit, name, focusWords));
  return scenes;
}

export function buildStory({ unitId = null, focusIds = [], customDomainDay = null, themeDay = null, name = "" } = {}) {
  const safeName = cleanName(name);
  const customRequested = Array.isArray(focusIds) && focusIds.some(Boolean);
  // Legacy themeDay-only callers map to the first stage-one story in that domain.
  let unit = !unitId && themeDay
    ? (STORY_UNITS.find((item) => item.stage === 1 && item.domainDay === Number(themeDay)) || STORY_UNITS[0])
    : getStoryUnit(unitId);

  let domainDay = unit.domainDay;
  let focusWords;
  let sourceUnit;

  if (customRequested) {
    domainDay = CURRICULUM.some((day) => day.day === Number(customDomainDay))
      ? Number(customDomainDay)
      : (themeDay && CURRICULUM.some((day) => day.day === Number(themeDay)) ? Number(themeDay) : unit.domainDay);
    const day = CURRICULUM.find((item) => item.day === domainDay);
    focusWords = resolveCustomWords(domainDay, focusIds);
    sourceUnit = {
      id: "custom",
      title: `Coco's Word Box: ${day.theme}`,
      cn: "Coco 的自选故事盒",
      tagline: "家长自选重点词的小故事",
      opening: "Coco has a little word box full of story friends. Let's open it together!",
      closing: "What a lovely word box story! Bye-bye, little friends!",
      order: 0,
      stage: 0,
      week: 0,
      newIds: [],
      reviewIds: [],
    };
  } else {
    const wordMap = new Map(CURRICULUM.flatMap((day) => day.words).map((word) => [word.id, word]));
    focusWords = unit.focusIds.map((id) => wordMap.get(id)).filter(Boolean);
    sourceUnit = unit;
  }

  const domain = DOMAINS[domainDay];
  const day = CURRICULUM.find((item) => item.day === domainDay) || CURRICULUM[0];
  let scenes;
  if (!customRequested) {
    scenes = buildCuratedScenes(unit, domain, focusWords, safeName);
  }
  if (!scenes) {
    const words = focusWords.map((word, index) => makeWordScene(word, index, focusWords.length, sourceUnit));
    const beforeBreak = words.slice(0, Math.min(2, words.length));
    const afterBreak = words.slice(Math.min(2, words.length));
    scenes = [
      makeWelcome(safeName, focusWords, sourceUnit),
      ...beforeBreak,
      makeMovementScene(domain.movement),
      ...afterBreak,
      makeClosing(sourceUnit, safeName, focusWords),
    ];
  }

  return {
    id: customRequested ? `custom-${domainDay}-${focusWords.map((word) => word.id).join("-")}` : `story-${unit.order}-${unit.id}`,
    unitId: customRequested ? null : unit.id,
    custom: customRequested,
    order: customRequested ? 0 : unit.order,
    stage: customRequested ? 0 : unit.stage,
    week: customRequested ? 0 : unit.week,
    slot: customRequested ? "" : unit.slot,
    themeDay: domainDay,
    title: customRequested ? sourceUnit.title : unit.title,
    titleCn: customRequested ? sourceUnit.cn : unit.cn,
    theme: day.theme,
    themeCn: day.cn,
    tagline: sourceUnit.tagline,
    name: safeName,
    palette: domain.palette,
    movement: domain.movement,
    cover: focusWords[0]?.id || day.cover,
    focusWords,
    newIds: customRequested ? [] : [...unit.newIds],
    reviewIds: customRequested ? [] : [...unit.reviewIds],
    scenes,
  };
}

export function findMentionedWords(text) {
  const normalized = normalizeSpeech(text);
  if (!normalized) return [];
  const found = [];
  CURRICULUM.forEach((day) => {
    day.words.forEach((word) => {
      const variants = getAcceptedAnswers({ word: word.en });
      if (variants.some((variant) => containsPhrase(normalized, variant))) found.push(word);
    });
  });
  return found;
}

/** A local acknowledgement; it never calls the utterance wrong or repeats raw ASR text. */
export function otherReaction(scene, mentionedWord = null, variant = 0) {
  if (mentionedWord && normalizeSpeech(mentionedWord.en) !== normalizeSpeech(scene.target?.word)) {
    if (scene.kind === "welcome") return `Ooh, ${mentionedWord.en}! Yes, hello ${mentionedWord.en}! Hello to you too! Let's begin!`;
    if (scene.kind === "word") return `Ooh, ${mentionedWord.en}! Yes, I see ${mentionedWord.en.toLowerCase()} too! ${scene.wordEn} is right here! Let's keep going!`;
    if (scene.kind === "movement") return `Ooh, ${mentionedWord.en}! Yes, what a lovely word! Let's keep moving!`;
    if (scene.kind === "closing") return `${mentionedWord.en}! Yes, bye-bye ${mentionedWord.en}! Thank you for talking with Coco!`;
  }
  const options = scene.kind === "word"
    ? [
        `Ooh, I hear you! What a lovely voice! ${scene.wordEn}! ${scene.wordEn}! Let's keep going!`,
        `I hear you talking! That makes Coco so happy! ${scene.wordEn}! ${scene.wordEn}!`,
      ]
    : scene.kind === "movement"
      ? [
          "Ooh, I hear you! What a happy voice! Let's keep moving!",
          "I hear you! You are moving and talking! What fun!",
        ]
      : [scene.other];
  return options[Math.abs(variant) % options.length];
}
