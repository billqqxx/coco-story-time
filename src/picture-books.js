/**
 * Coco 原创动画绘本 · 第一季
 *
 * Six hand-written picture books for three-year-olds. Each book has its own
 * complete story arc, a dedicated animated illustration for every page, and
 * varied invitations: call-and-response, TPR, predictions, problem solving,
 * counting, feelings and shared reading. The words grow out of the story;
 * there are no flashcard pages here.
 *
 * All text and illustrations are original to this project.
 */

const ANSWER_VARIANTS = {
  hello: ["hello", "hi", "hey", "hiya", "good evening"],
  home: ["home", "go home", "come home"],
  up: ["up", "up up", "higher", "high"],
  star: ["star", "stars", "little star", "twinkle"],
  "thank you": ["thank you", "thanks", "thank", "thank you coco"],
  goodnight: ["goodnight", "good night", "night night", "bye bye", "goodbye"],
  quack: ["quack", "quack quack", "wak", "kwak"],
  "you can do it": ["you can do it", "you can", "you can do it pip", "go pip", "yes you can"],
  hooray: ["hooray", "hurray", "yay", "woohoo", "hoorah"],
  splash: ["splash", "splashy", "jump", "splish splash"],
  friend: ["friend", "friends", "my friend", "thank you friend"],
  "bye-bye": ["bye bye", "bye-bye", "byebye", "goodbye", "bye"],
  water: ["water", "wet", "drink", "drip"],
  sun: ["sun", "sunny", "sunshine"],
  yellow: ["yellow", "yellow flower"],
  ball: ["ball", "ball wait", "wait ball", "red ball"],
  bounce: ["bounce", "bouncing", "boing", "bouncy"],
  help: ["help", "come here", "friends", "dog", "duck", "help please"],
  again: ["again", "more", "one more time", "play again"],
  rain: ["rain", "rainy", "raining", "drip drop"],
  umbrella: ["umbrella", "brolly", "umbella"],
  bunny: ["bunny", "rabbit", "come here", "come bunny"],
  rainbow: ["rainbow", "rain bow", "colors"],
  snow: ["snow", "snowy", "snowflakes", "cold", "brrr"],
  mitten: ["mitten", "mittens", "glove", "gloves"],
  warm: ["warm", "warm warm", "cosy", "cozy"],
  snowman: ["snowman", "snow man", "snow friend"],
};

const BOOK_DEFINITIONS = [
  {
    id: "little-star",
    title: "Little Star's Way Home",
    titleCn: "星星想回家",
    tagline: "一只落到草地上的小星星，想念高高的夜空。",
    invitation: "一个关于回家、感谢和晚安的故事",
    coverEmoji: "🌟",
    coverTone: "night",
    palette: { sky: "#DCE5FF", sky2: "#F6E8FF", ground: "#A7B4F5", accent: "#F6B743", deep: "#373890" },
    words: [
      { en: "hello", cn: "你好" },
      { en: "home", cn: "家" },
      { en: "up", cn: "向上" },
      { en: "star", cn: "星星" },
      { en: "thank you", cn: "谢谢你" },
      { en: "goodnight", cn: "晚安" },
    ],
    scenes: [
      {
        id: "falling", line: "One night, Coco sees something falling from the sky. A little star lands in the soft grass. Plop!",
        cn: "一天晚上，Coco 看见一个亮亮的东西从天上落下来。一颗小星星掉进了软软的草地里。",
        prompt: "A little star has landed! Can you say hello to her?", answer: "hello",
        praise: ["Hello! The little star blinks at you.", "Hello, little star! Her light grows a tiny bit brighter."],
      },
      {
        id: "wish", line: "The little star looks up at the night sky. I want to go home, she whispers. Her twinkle is very small.",
        cn: "小星星抬头望着夜空，小声说：我想回家。她的光一闪一闪，弱弱的。",
        prompt: "Can you say home? The little star wants to go home.", answer: "home",
        praise: ["Home! The little star nods. She wants to go home.", "Yes, home! Her twinkle grows a little brighter."],
      },
      {
        id: "wind", line: "A chilly wind blows across the grass. Brrr! The little star shivers. A fluffy cloud is hiding behind the hill.",
        cn: "一阵凉凉的风吹过草地，小星星冷得发抖。一朵软绵绵的云正躲在山坡后面。",
        prompt: "Brrr! Let's blow gently to call the fluffy cloud. Can you say whoosh?", answer: "whoosh",
        praise: ["Whoosh! A soft cloud hears you and floats closer.", "Whoosh! The wind carries your voice high into the sky."],
      },
      {
        id: "cloud", line: "The fluffy cloud floats down beside them. Climb on, little star! Up you go! says Coco.",
        cn: "云朵轻轻飘到它们身边。小星星，快上来！Coco 说：我们向上出发啦！",
        prompt: "Can you help the little star? Say, up!", answer: "up",
        praise: ["Up! The cloud lifts the little star gently.", "Up, up! They float higher and higher."],
      },
      {
        id: "up-high", line: "The cloud carries the little star up, up, up. The sky is full of soft twinkling lights.",
        cn: "云朵带着小星星向上飘呀飘，夜空里到处都是闪闪烁烁的小光点。",
        open: true,
        prompt: "What do you see up in the night sky? You can say anything!",
        opens: [
          "Stars! Maybe you see the moon too! What a lovely idea!",
          "Ooh, a twinkling star! Coco sees it too! You are looking carefully!",
        ],
        together: "I see stars! Twinkle, twinkle! What do you see?",
        model: "Let's look at all those twinkling stars together!",
      },
      {
        id: "moon-hug", line: "The moon opens her silver arms. Welcome home, little star! she smiles. Thank you, Coco! twinkles the little star.",
        cn: "月亮姐姐张开银色的手臂，笑着说：小星星，欢迎回家！小星星眨眨眼：谢谢你，Coco！",
        prompt: "The little star says thank you. Can you say thank you too?", answer: "thank you",
        praise: ["Thank you! The little star glows warm and bright.", "A big thank you! The moon smiles down at you."],
      },
      {
        id: "goodnight", line: "Coco waves from the grassy hill. Goodnight, little star! Goodnight, moon! The whole sky twinkles back.",
        cn: "Coco 在长满青草的山坡上挥手：晚安，小星星！晚安，月亮！整片天空都眨着眼睛回应。",
        prompt: "Can you say goodnight to the little star?", answer: "goodnight",
        praise: ["Goodnight, little star! Sleep tight.", "Goodnight! The stars twinkle softly. What a lovely story."],
      },
    ],
  },
  {
    id: "duck-quack",
    title: "Pip Finds His Quack",
    titleCn: "小鸭子找嘎嘎",
    tagline: "小鸭子 Pip 张张嘴，只发出一点点小声音。朋友们陪他慢慢找回自己的嘎嘎声。",
    invitation: "一个关于勇气、朋友和为自己欢呼的故事",
    coverEmoji: "🐥",
    coverTone: "pond",
    palette: { sky: "#D6F4FF", sky2: "#FFF8D6", ground: "#9ADDBA", accent: "#F6B743", deep: "#126A68" },
    words: [
      { en: "hello", cn: "你好" },
      { en: "quack", cn: "嘎嘎" },
      { en: "you can do it", cn: "你可以的" },
      { en: "hooray", cn: "好棒呀" },
      { en: "splash", cn: "扑通／水花" },
      { en: "friend", cn: "朋友" },
      { en: "bye-bye", cn: "再见" },
    ],
    scenes: [
      {
        id: "pond", line: "The sun is up at Bluebell Pond. A little duckling named Pip opens his beak. Hello! he tries. Only a tiny squeak comes out.",
        cn: "太阳升起来了，蓝铃池塘边，小鸭子 Pip 张开嘴巴想打招呼。可是只发出了一点点小小的声音。",
        prompt: "Can you say hello to Pip?", answer: "hello",
        praise: ["Hello! Pip waves his little wing at you.", "Hello! Pip smiles. He is happy you are here."],
      },
      {
        id: "try", line: "Pip takes a deep breath. He wants to say quack more than anything. Squeak! goes his little voice.",
        cn: "Pip 深深吸了一口气。他多想响亮地嘎嘎叫呀！可是嘴巴里只冒出轻轻一声。",
        prompt: "Can you help Pip? Say, quack!", answer: "quack",
        praise: ["Quack! Pip tries again. Almost!", "Quack, quack! Pip puffs out his chest and tries once more."],
      },
      {
        id: "cheer", line: "Frog and Bird hop over. You can do it, Pip! they say. Coco gives him a big, warm smile.",
        cn: "小青蛙和小鸟跳过来给 Pip 打气，Coco 也给他一个大大的微笑。",
        prompt: "Can you cheer for Pip too? Say, You can do it!", answer: "you can do it",
        praise: ["You can do it! Pip stands up tall. He feels so brave.", "Yes! You can do it, Pip! His friends clap their hands."],
      },
      {
        id: "friends", line: "Pip closes his eyes and thinks of his friends. He takes a big breath and... QUACK! QUACK! The whole pond hears him.",
        cn: "Pip 闭上眼睛，想着他的朋友们，深吸一口气——嘎！嘎！整个池塘都听见了！",
        prompt: "Hooray! Pip found his quack! Can you say hooray?", answer: "hooray",
        praise: ["Hooray! Pip jumps for joy. His quack is loud and clear!", "Hooray for Pip! Frog and Bird cheer with you."],
      },
      {
        id: "splash", line: "QUACK! QUACK! Pip marches right to the pond and jumps in. Splash! The cool water tickles his little feet.",
        cn: "嘎！嘎！Pip 大步走到池塘边，扑通一声跳进水里。凉凉的水花挠着他的小脚丫。",
        prompt: "What a happy splash! Can you say splash?", answer: "splash",
        praise: ["Splash! Water droplets dance in the air.", "Splash, splash! Pip flaps his wings with glee."],
      },
      {
        id: "thank-you", line: "Pip swims back to his friends. You helped me find my voice, he says. Thank you, friends!",
        cn: "Pip 游回朋友身边说：是你们帮我找到了声音，谢谢你们，朋友！",
        open: true,
        prompt: "Pip wants to say thank you to his friends. What would you like to say to Pip?",
        opens: [
          "What a kind thing to say! Pip flaps his wings with joy!",
          "Ooh, Pip loves that! You are a wonderful friend!",
        ],
        together: "Way to go, Pip! You found your quack! Let's cheer together!",
        model: "Pip gives you a big, splashy pond hug!",
      },
      {
        id: "bye-bye", line: "The sun sets behind Bluebell Pond. Pip waves his wing. Quack! Bye-bye, Coco! Bye-bye, friend!",
        cn: "夕阳落在蓝铃池塘后面，Pip 挥挥翅膀：嘎嘎！再见，Coco！再见，朋友！",
        prompt: "Can you say bye-bye to Pip?", answer: "bye-bye",
        praise: ["Bye-bye, Pip! Quack! Quack!", "Bye-bye! Pip will remember you when he quacks tomorrow."],
      },
    ],
  },
  {
    id: "sleepy-seed",
    title: "The Sleepy Seed's Big Dream",
    titleCn: "小种子的甜甜梦",
    tagline: "一颗小种子睡在黑黑的泥土里。雨滴、太阳和宝宝的鼓励，陪它做了一个长大的梦。",
    invitation: "一个关于耐心、照顾和长大的故事",
    coverEmoji: "🌱",
    coverTone: "garden",
    palette: { sky: "#DFF3FF", sky2: "#FFF5D3", ground: "#A6D6A0", accent: "#F5B744", deep: "#28664F" },
    words: [
      { en: "hello", cn: "你好" },
      { en: "water", cn: "水" },
      { en: "sun", cn: "太阳" },
      { en: "up", cn: "向上" },
      { en: "yellow", cn: "黄色" },
      { en: "thank you", cn: "谢谢你" },
    ],
    scenes: [
      {
        id: "plant", line: "In the warm spring garden, Coco plants a tiny seed. Sleep well, little seed, she whispers. The seed snuggles under the soft soil.",
        cn: "温暖的春日花园里，Coco 把一颗小小的种子种进泥土。她轻声说：小种子，好好睡吧。",
        prompt: "Can you say hello to the little seed?", answer: "hello",
        praise: ["Hello, little seed! It wiggles its tiny roots.", "Hello! The seed feels cozy and safe."],
      },
      {
        id: "water", line: "Soon the little seed wakes up. I am thirsty, it yawns. Drip, drop! Coco gives it a cool drink of water.",
        cn: "不一会儿，小种子醒了，打着哈欠说：我有一点口渴。滴答滴答，Coco 给它喝清凉的水。",
        prompt: "Can you say water? Say, water, please!", answer: "water",
        praise: ["Water! Drip, drop! The soil turns soft and cool.", "Water, please! The seed takes a happy little sip."],
      },
      {
        id: "sun", line: "Morning comes. The big, warm sun rises over the garden. Good morning, little seed! it beams.",
        cn: "早晨来了，暖暖的大太阳升上花园，笑着说：早上好，小种子！",
        prompt: "Can you say sun? Say, good morning, sun!", answer: "sun",
        praise: ["Sun! Golden light tickles the soil.", "Good morning, sun! The garden feels warm all over."],
      },
      {
        id: "up", line: "The seed stretches its roots and pushes a tiny green sprout up, up, up through the soil. Hello, world!",
        cn: "小种子伸伸根，顶着一小截嫩芽，向上、向上，钻出了泥土：你好呀，世界！",
        prompt: "Can you stretch up tall and say up?", answer: "up",
        praise: ["Up! The little sprout grows a tiny bit taller.", "Up, up, up! Two little green leaves open wide."],
      },
      {
        id: "yellow", line: "Coco waters the sprout every day. One bright morning, a bud opens. Pop! It is a sunny yellow flower!",
        cn: "Coco 每天给小芽浇水。一个明亮的早晨，花苞“啵”地绽开，是一朵金灿灿的黄色小花！",
        prompt: "Can you say yellow? Say, yellow flower!", answer: "yellow",
        praise: ["Yellow! The flower opens its petals a little wider.", "A yellow flower! It smiles up at you."],
      },
      {
        id: "thank-you", line: "A butterfly dances over the petals. The little seed has grown into a beautiful flower. Thank you for taking care of me, it whispers.",
        cn: "一只蝴蝶在花瓣上方跳舞。小种子长成了一朵美丽的花，它轻声说：谢谢你照顾我。",
        open: true,
        prompt: "The little flower is smiling at you. What would you like to say to it?",
        opens: [
          "What a sweet thing to say! The flower sways gently in the breeze.",
          "Oh, the little flower loves that! A butterfly dances around your words!",
        ],
        together: "Hello, little flower! Thank you for growing for us!",
        model: "The little flower nods and smiles. What a beautiful garden!",
      },
    ],
  },
  {
    id: "red-ball",
    title: "The Red Ball's Big Bounce",
    titleCn: "红皮球大冒险",
    tagline: "一阵风把 Coco 的红皮球吹跑了！小狗和小鸭能帮它安全回家吗？",
    invitation: "一个关于追一追、帮帮忙和一起玩的故事",
    coverEmoji: "🔴",
    coverTone: "meadow",
    palette: { sky: "#D7F1FF", sky2: "#FFF4D2", ground: "#9ED7A8", accent: "#EF6B62", deep: "#225E50" },
    words: [
      { en: "ball", cn: "皮球" },
      { en: "bounce", cn: "弹跳" },
      { en: "help", cn: "帮帮忙" },
      { en: "thank you", cn: "谢谢你" },
      { en: "hooray", cn: "好棒呀" },
      { en: "again", cn: "再一次" },
    ],
    scenes: [
      {
        id: "play", line: "Coco rolls a shiny red ball across the sunny meadow. Whee! A gust of wind pushes it down the hill. Oh no! Stop, ball!",
        cn: "Coco 在阳光下的草地上滚着一个亮亮的红皮球。呼——一阵风把它吹下了山坡。糟糕，皮球快停下！",
        prompt: "Can you call the red ball back? Say, ball, wait!", answer: "ball",
        praise: ["Ball! The red ball wobbles but keeps rolling.", "Wait, ball! It bounces a little faster down the hill."],
      },
      {
        id: "bounce", line: "Boing! Boing! The red ball bounces along the winding garden path. It hops right over a sleepy snail.",
        cn: "红皮球沿着弯弯的小路一蹦一跳。它从一只慢吞吞的小蜗牛上方跳过。",
        prompt: "Can you bounce with the ball? Say, bounce!", answer: "bounce",
        praise: ["Bounce! The ball bounces even higher.", "Bounce, bounce! It is having a very bouncy adventure."],
      },
      {
        id: "pond", line: "The path ends beside the deep blue pond. The ball is heading straight for the water! Who can help?",
        cn: "小路尽头是蓝蓝的池塘，皮球直直地朝水里滚去！谁能来帮帮忙？",
        prompt: "Can you call for help? Say, help! Or call dog or duck!", answer: "help",
        praise: ["Help! Dog and Duck lift their heads at once.", "Dog! Duck! Help! Your voice carries across the pond."],
      },
      {
        id: "catch", line: "Dog leaps into the air. Snap! He catches the red ball just before it splashes into the pond. Duck claps her wings.",
        cn: "小狗纵身一跳，“啪”地一下，在红皮球落水前接住了它。小鸭拍起翅膀。",
        prompt: "What a clever dog! Can you say thank you, dog?", answer: "thank you",
        praise: ["Thank you, dog! He wags his tail and brings the ball back.", "Thank you! Duck flaps her wings and cheers for Dog."],
      },
      {
        id: "home", line: "Dog rolls the ball back to Coco. Hooray! Everyone cheers. The red ball is safe and dry.",
        cn: "小狗把红皮球滚回 Coco 身边。好棒呀！大家一起欢呼，红皮球安安全全、干干净净地回来了。",
        open: true,
        prompt: "The ball is safe! How do you think everyone feels now? You can say happy, or anything!",
        opens: [
          "Happy! Yes! Dog wags his tail and Duck flaps her wings.",
          "What a warm thought! Everyone feels happy and relieved together!",
        ],
        together: "I think everyone feels happy! Hooray! Let's cheer together!",
        model: "Everyone is happy and relieved. What a kind team!",
      },
      {
        id: "again", line: "This time, Coco rolls the ball gently. Dog and Duck sit beside her. Let's play together! she smiles.",
        cn: "这一次，Coco 轻轻地滚着皮球，小狗和小鸭坐在她旁边。大家一起玩吧！",
        prompt: "The red ball bounces softly. Can you say again?", answer: "again",
        praise: ["Again! The ball rolls gently from Coco to Dog to Duck.", "One more time! Again, again! What a happy afternoon."],
      },
    ],
  },
  {
    id: "rainbow-umbrella",
    title: "The Rainy Day Rainbow",
    titleCn: "雨天的彩虹伞",
    tagline: "大雨滴答滴答，小白兔没有雨伞。Coco 把大伞往旁边移了移，奇妙的事情发生了。",
    invitation: "一个关于分享、踩水花和雨后彩虹的故事",
    coverEmoji: "☔",
    coverTone: "rain",
    palette: { sky: "#DCEBFF", sky2: "#FFF2E2", ground: "#9CC8DC", accent: "#F59E0B", deep: "#225A78" },
    words: [
      { en: "rain", cn: "雨" },
      { en: "umbrella", cn: "雨伞" },
      { en: "bunny", cn: "小兔子" },
      { en: "splash", cn: "水花" },
      { en: "rainbow", cn: "彩虹" },
      { en: "friend", cn: "朋友" },
    ],
    scenes: [
      {
        id: "drip", line: "Coco is watering her flowers when the sky turns gray. Drip, drop! Drip, drop! The rain begins to fall.",
        cn: "Coco 正在给花浇水，天色忽然暗了下来。滴答滴答，开始下雨啦。",
        prompt: "Can you say rain? Say, rain, drip drop!", answer: "rain",
        praise: ["Rain! Drip, drop, the little drops dance on the leaves.", "Rain, rain! Pitter-patter goes the garden."],
      },
      {
        id: "umbrella", line: "Coco opens her big rainbow umbrella. Snap! It spreads wide like a colorful flower above her head.",
        cn: "Coco 撑开大大的彩虹伞，“啪”的一声，伞面像一朵彩色的大花在头顶打开。",
        prompt: "Can you say umbrella? Say, umbrella, up!", answer: "umbrella",
        praise: ["Umbrella! Snap! The big umbrella keeps Coco dry.", "Umbrella up! The raindrops tap, tap, tap on top."],
      },
      {
        id: "bunny", line: "Then Coco hears a tiny sneeze. Achoo! A little white bunny is hiding under a leaf. She has no umbrella.",
        cn: "这时，Coco 听到一声小小的喷嚏。阿嚏！一只小白兔躲在大叶子下面，她没有雨伞。",
        prompt: "Can you call the bunny? Say, bunny, come here!", answer: "bunny",
        praise: ["Bunny! The little rabbit looks up with big, hopeful eyes.", "Come here, bunny! Her ears lift a little."],
      },
      {
        id: "share", line: "Coco moves the umbrella to the side. Come under here, Bunny! she smiles. Now they are both dry and cozy.",
        cn: "Coco 把雨伞往旁边移了移，笑着说：小白兔，快进来！现在她们都暖暖的、干干的。",
        prompt: "What do you think Bunny says? Can you say thank you?", answer: "thank you",
        praise: ["Thank you! Bunny hops under the rainbow umbrella.", "Thank you, Coco! Bunny's nose twitches with a happy smile."],
      },
      {
        id: "splash", line: "Splash! Splash! Coco and Bunny jump into a puddle together. The water dances up in sparkling drops.",
        cn: "扑通！扑通！Coco 和小白兔一起跳进水坑，水花亮晶晶地溅起来。",
        prompt: "Can you jump in the puddle too? Say, splash!", answer: "splash",
        praise: ["Splash! Water drops sparkle all around.", "Splash, splash! Bunny's ears bounce with joy."],
      },
      {
        id: "rainbow", line: "Then the clouds drift away. The sun comes out, and a beautiful rainbow stretches across the sky. Look up!",
        cn: "不一会儿，云朵飘走了，太阳露出笑脸，一道美丽的彩虹横跨天空。快抬头看！",
        prompt: "Can you say rainbow? Say, rainbow in the sky!", answer: "rainbow",
        praise: ["Rainbow! Red, orange, yellow, green, blue, and purple shine above.", "A rainbow! The whole garden glows with color."],
      },
      {
        id: "friends", line: "Bunny hugs Coco under the rainbow umbrella. You shared with me, she says. Thank you for being a kind friend.",
        cn: "小白兔在彩虹伞下抱了抱 Coco：你把伞分给了我，谢谢你做我的好朋友。",
        open: true,
        prompt: "Bunny is giving Coco a hug. What would you like to say to Bunny? You can say anything!",
        opens: [
          "What a kind thing to say! Bunny sends you a tiny bunny hug too.",
          "Ooh, Bunny's ears wiggle with happiness! You are a lovely friend.",
        ],
        together: "You are my friend, Bunny! Let's share a hug!",
        model: "Sharing turned a rainy day into sunshine and friendship.",
      },
    ],
  },
  {
    id: "fox-mitten",
    title: "Little Fox's Warm Mitten",
    titleCn: "小狐狸的暖手套",
    tagline: "雪花飘呀飘，一只红手套飞走啦。Coco 和小狐狸在雪地里开始了寻找。",
    invitation: "一个关于分享温暖、一起想办法和友谊的故事",
    coverEmoji: "🦊",
    coverTone: "snow",
    palette: { sky: "#DDEBFF", sky2: "#FFF4E8", ground: "#C7DFEF", accent: "#EF746B", deep: "#275574" },
    words: [
      { en: "snow", cn: "雪" },
      { en: "mitten", cn: "手套" },
      { en: "warm", cn: "暖暖的" },
      { en: "snowman", cn: "雪人" },
      { en: "friend", cn: "朋友" },
    ],
    scenes: [
      {
        id: "snow", line: "Snowflakes swirl around Little Fox. Whoosh! A gust of wind lifts one red mitten right off her paw. Oh no!",
        cn: "雪花在小狐狸身边打着转。呼——一阵风把她的一只红手套吹到了半空。糟糕！",
        prompt: "Can you say snow? Say, snow, brrr!", answer: "snow",
        praise: ["Snow! Soft white flakes tickle Little Fox's nose.", "Brrr, snow! Her paw is getting cold without the mitten."],
      },
      {
        id: "search", line: "Coco and Little Fox follow the tiny footprints to a snowy bush. Something red is peeking out from underneath. What could it be?",
        cn: "Coco 和小狐狸沿着小小的脚印来到一丛积雪的灌木前，下面露出了一点红色。那会是什么呢？",
        open: true,
        prompt: "What do you think is hiding under the bush? You can say anything!",
        opens: [
          "Maybe it is the mitten! What a good guess! Let's peek!",
          "Ooh, what an exciting idea! Coco thinks so too!",
        ],
        together: "Maybe it is the red mitten! Let's peek under the bush!",
        model: "Let's look under the snowy bush together!",
        praise: ["What a curious idea! Let's peek under the bush!"],
      },
      {
        id: "mitten", line: "It is the red mitten! Little Fox tucks her cold paw inside. Her paw is warm again. Thank you, Coco! she smiles.",
        cn: "是那只红手套！小狐狸把凉凉的小爪子伸进去，爪子一下子暖和起来。谢谢你，Coco！",
        prompt: "Can you say mitten? Say, red mitten!", answer: "mitten",
        praise: ["Mitten! Little Fox wiggles her warm toes inside it.", "Red mitten! It fits her paw just right."],
      },
      {
        id: "warm", line: "Coco wraps her soft scarf around Little Fox. Now her ears and her paws are warm, warm, warm.",
        cn: "Coco 把自己的软围巾围在小狐狸身上，现在她的耳朵和小爪子都暖烘烘的。",
        prompt: "Can you say warm? Say, warm, cozy!", answer: "warm",
        praise: ["Warm! Little Fox closes her eyes and smiles.", "Warm and cozy! The snow doesn't feel cold anymore."],
      },
      {
        id: "snowman", line: "They roll three big snowballs and build a round snowman. It gets a carrot nose, two button eyes, and a big smile.",
        cn: "她们滚了三个大大的雪球，堆出一个圆滚滚的雪人，还给它装上胡萝卜鼻子、纽扣眼睛和大大的微笑。",
        prompt: "Can you say snowman? Say, hello, snowman!", answer: "snowman",
        praise: ["Snowman! The snowman looks so jolly with its button eyes.", "Hello, snowman! It tips its little hat to you."],
      },
      {
        id: "friend", line: "Snowflakes fall softly as Coco and Little Fox wave good-bye to their new snowman. Friends make the coldest day feel warm.",
        cn: "雪花轻轻飘落，Coco 和小狐狸向新朋友雪人挥手。有了好朋友，最冷的日子也暖暖的。",
        open: true,
        prompt: "What would you like to say to Little Fox and the snowman? You can say anything!",
        opens: [
          "What a kind wish! Little Fox and the snowman love it!",
          "Ooh, what a lovely thought! Coco will remember that!",
        ],
        together: "Bye-bye, Little Fox! Bye-bye, snowman! Let's wave together!",
        model: "Bye-bye, little friends! What a warm, snowy story!",
        praise: ["What a kind wish! Little Fox and the snowman love it!"],
      },
    ],
  },
];

function makeTarget(scene) {
  const answer = String(scene.answer);
  const accepted = Array.isArray(scene.accepted)
    ? scene.accepted
    : (ANSWER_VARIANTS[answer.toLowerCase()] || [answer]);
  return { word: answer, accepted };
}

function makePictureScene(book, raw, index) {
  const interactive = Boolean(raw.prompt);
  if (!interactive) {
    return {
      id: `${book.id}-${raw.id}`,
      kind: "picture",
      interactive: false,
      pictureKey: `${book.id}/${raw.id}`,
      artIds: [],
      kicker: `原创动画绘本 · ${index + 1}`,
      line: raw.line,
      cn: raw.cn || book.tagline,
    };
  }
  const open = Boolean(raw.open);
  const base = {
    id: `${book.id}-${raw.id}`,
    kind: "picture",
    interactive: true,
    pictureKey: `${book.id}/${raw.id}`,
    artIds: [],
    kicker: `原创动画绘本 · ${index + 1}`,
    line: raw.line,
    cn: raw.cn || book.tagline,
    prompt: raw.prompt,
    promptCn: raw.promptCn || (open ? "开放故事问题：宝宝说什么都可以，Coco 会认真接住。" : "邀请宝宝参与故事互动，不评分、不要求标准答案。"),
    retry: raw.retry || (open ? "Take your time. You can say anything you like. Coco is listening!" : `Let's try together: ${raw.answer}. Now your turn!`),
    together: raw.together || (open ? "Let's look together and see!" : `${raw.answer}! Let's say it together: ${raw.answer}!`),
    model: raw.model || (open ? "Let's turn the page and see what happens!" : `That's okay. Coco will say it with you: ${raw.answer}. Let's turn the page.`),
    other: raw.other || "Ooh, I hear your voice! Let's keep going with the story.",
  };
  if (open) {
    return {
      ...base,
      acceptAnySpeech: true,
      target: null,
      opens: Array.isArray(raw.opens) && raw.opens.length
        ? raw.opens
        : [
            "What a wonderful idea! I love the way you are thinking!",
            "Ooh, what a lovely thought! You are telling the story with Coco!",
          ],
      praise: Array.isArray(raw.praise) && raw.praise.length ? raw.praise : ["What a lovely idea! Let's see what happens next!"],
    };
  }
  const target = makeTarget(raw);
  return {
    ...base,
    acceptAnySpeech: false,
    target,
    praise: Array.isArray(raw.praise) && raw.praise.length
      ? raw.praise
      : [`${target.word}! You did it! Let's keep going!`, `Wonderful! ${target.word}! Coco loves telling this story with you.`],
  };
}

export const PICTURE_BOOKS = BOOK_DEFINITIONS.map((book, index) => ({
  ...book,
  order: index + 1,
  seasons: "第一季",
  scenes: book.scenes.map((scene, sceneIndex) => makePictureScene(book, scene, sceneIndex)),
}));

export function getPictureBook(bookId) {
  return PICTURE_BOOKS.find((book) => book.id === bookId) || PICTURE_BOOKS[0];
}

export function getRecommendedPictureBook(history = []) {
  const entries = Array.isArray(history) ? history : [];
  const read = new Map();
  entries.forEach((entry) => {
    if (typeof entry === "string") read.set(entry, { bookId: entry, lastAt: 0, times: 1 });
    else if (entry && entry.bookId) read.set(entry.bookId, entry);
  });
  const unseen = PICTURE_BOOKS.find((book) => !read.has(book.id));
  if (unseen) return unseen;
  return [...PICTURE_BOOKS].sort((a, b) => (read.get(a.id)?.lastAt || 0) - (read.get(b.id)?.lastAt || 0))[0] || PICTURE_BOOKS[0];
}

export function getNextPictureBook(bookId) {
  const index = PICTURE_BOOKS.findIndex((book) => book.id === bookId);
  return PICTURE_BOOKS[(index + 1) % PICTURE_BOOKS.length];
}

export function buildPictureBook({ bookId = null, name = "" } = {}) {
  const book = getPictureBook(bookId);
  const safeName = String(name || "").replace(/[\u0000-\u001f<>]/g, "").trim().slice(0, 20);
  return {
    id: `picture-book-${book.id}`,
    bookId: book.id,
    unitId: null,
    custom: false,
    order: book.order,
    stage: 0,
    week: 0,
    slot: "",
    themeDay: null,
    theme: "原创动画绘本",
    themeCn: "原创动画绘本 · 第一季",
    title: book.title,
    titleCn: book.titleCn,
    tagline: book.tagline,
    invitation: book.invitation,
    name: safeName,
    palette: book.palette,
    coverEmoji: book.coverEmoji,
    coverTone: book.coverTone,
    focusWords: book.words,
    newIds: [],
    reviewIds: [],
    scenes: book.scenes,
  };
}
