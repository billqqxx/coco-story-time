/* Generated from the original Coco vocabulary curriculum. */

const CURRICULUM = [
  {
    day: 1, theme: "Animals & Sounds", cn: "小动物农场", cover: "dog",
    badge: "动物小侦探",
    warmupQ: "Do you like cute animals?", warmupCn: "你喜欢可爱的小动物吗？",
    words: [
      { id: "dog",   en: "Dog",   cn: "小狗", ph: "/dɒɡ/",   sent: "The dog says woof woof!", tip: "学小狗汪汪叫两声吧！" },
      { id: "cat",   en: "Cat",   cn: "小猫", ph: "/kæt/",   sent: "The cat says meow!", tip: "伸出小爪子喵喵叫！" },
      { id: "duck",  en: "Duck",  cn: "小鸭", ph: "/dʌk/",   sent: "A yellow duck can swim.", tip: "学小鸭子摇摇摆摆走！" },
      { id: "cow",   en: "Cow",   cn: "奶牛", ph: "/kaʊ/",   sent: "The cow says moo!", tip: "大声说出 M-O-O！" },
      { id: "pig",   en: "Pig",   cn: "小猪", ph: "/pɪɡ/",   sent: "The pink pig is happy.", tip: "摸摸小鼻子笑一笑！" },
      { id: "sheep", en: "Sheep", cn: "绵羊", ph: "/ʃiːp/",  sent: "The sheep is white and soft.", tip: "像棉花糖一样软软的！" },
      { id: "bird",  en: "Bird",  cn: "小鸟", ph: "/bɜːrd/", sent: "The bird can fly high!", tip: "张开手臂当小翅膀！" },
      { id: "fish",  en: "Fish",  cn: "小鱼", ph: "/fɪʃ/",   sent: "The fish swims in water.", tip: "双手合在一起游一游！" }
    ],
    moves: [
      { en: "Jump like a frog 3 times!", cn: "像小青蛙一样跳三下！", icon: "jump", sec: 15 },
      { en: "Fly like a little bird!", cn: "张开双臂像小鸟一样飞！", icon: "bird", sec: 15 },
      { en: "Clap your hands fast!", cn: "快快拍拍你的小手！", icon: "clap", sec: 12 }
    ],
    story: [
      { coco: "Welcome to Happy Farm! Look, who says woof woof?", cn: "欢迎来到开心农场！看，谁在汪汪叫呀？", prop: "dog",
        opts: [{ en: "It is a dog!", cn: "是一只小狗！" }, { en: "Hello, dog!", cn: "你好，小狗！" }] },
      { coco: "Great! Now I hear meow meow. Who is hiding?", cn: "太棒了！现在我听到喵喵叫。谁藏起来了？", prop: "cat",
        opts: [{ en: "It is a cat!", cn: "是一只小猫！" }, { en: "I like the cat!", cn: "我喜欢小猫！" }] },
      { coco: "Look at the pond! Can you see a yellow friend?", cn: "看小池塘！你看到黄色的朋友了吗？", prop: "duck",
        opts: [{ en: "Yes, a yellow duck!", cn: "是的，一只小黄鸭！" }, { en: "Quack quack!", cn: "嘎嘎叫！" }] },
      { coco: "The farm animals say thank you! Give them a hug or wave!", cn: "小动物们谢谢你！挥挥手告别吧！", prop: "sheep",
        opts: [{ en: "Bye-bye, animals!", cn: "小动物们再见！" }, { en: "I love the farm!", cn: "我爱农场！" }] }
    ],
    chant: [
      "Dog says woof, cat says meow,",
      "Duck says quack, moo goes the cow!",
      "Bird can fly, fish can swim,",
      "Happy farm, come jump right in!"
    ],
    phonics: [
      { letter: "D", sound: "/d/ /d/", word: "Dog", id: "dog" },
      { letter: "C", sound: "/k/ /k/", word: "Cat", id: "cat" }
    ],
    starters: ["I like dogs!", "The cat says meow.", "I see a bird!"]
  },
  {
    day: 2, theme: "Yummy Fruits", cn: "美味水果屋", cover: "apple",
    badge: "水果小达人",
    warmupQ: "Are you hungry for sweet fruit?", warmupCn: "你今天想吃甜甜的水果吗？",
    words: [
      { id: "apple",      en: "Apple",      cn: "苹果", ph: "/ˈæpl/",      sent: "I eat a red apple.", tip: "假装咬一大口，咔嚓！" },
      { id: "banana",     en: "Banana",     cn: "香蕉", ph: "/bəˈnɑːnə/",  sent: "Monkeys love yellow bananas.", tip: "做剥香蕉皮的动作！" },
      { id: "orange",     en: "Orange",     cn: "橙子", ph: "/ˈɒrɪndʒ/",   sent: "Orange juice is yummy.", tip: "闻一闻香香的橙子！" },
      { id: "grape",      en: "Grape",      cn: "葡萄", ph: "/ɡreɪp/",     sent: "Purple grapes are sweet.", tip: "数一数有几颗葡萄！" },
      { id: "strawberry", en: "Strawberry", cn: "草莓", ph: "/ˈstrɔːberi/",sent: "A red strawberry for you!", tip: "像小爱心一样红红的！" },
      { id: "watermelon", en: "Watermelon", cn: "西瓜", ph: "/ˈwɔːtərmelən/", sent: "Watermelon is big and cool.", tip: "比划一个大大的圆！" },
      { id: "pear",       en: "Pear",       cn: "梨子", ph: "/peər/",      sent: "The green pear is juicy.", tip: "嘴巴张圆读 pear！" },
      { id: "mango",      en: "Mango",      cn: "芒果", ph: "/ˈmæŋɡoʊ/",   sent: "I love sweet mango!", tip: "摸摸肚子说 Yummy！" }
    ],
    moves: [
      { en: "Stretch tall to pick an apple!", cn: "踮起脚尖摘高高的苹果！", icon: "apple", sec: 15 },
      { en: "Peel a pretend banana!", cn: "一起来剥一根大香蕉吧！", icon: "banana", sec: 15 },
      { en: "Rub your tummy and say Yummy!", cn: "摸摸小肚子大声说 Yummy！", icon: "heart", sec: 12 }
    ],
    story: [
      { coco: "Let's make a fruit salad! What red fruit do you want?", cn: "我们来做水果沙拉吧！你想放什么红水果？", prop: "apple",
        opts: [{ en: "I want an apple!", cn: "我想要一个苹果！" }, { en: "I want a strawberry!", cn: "我想要一颗草莓！" }] },
      { coco: "Sweet! Now let's add something yellow and long.", cn: "真甜！现在加一个黄黄长长的水果。", prop: "banana",
        opts: [{ en: "A yellow banana!", cn: "一根黄香蕉！" }, { en: "Yummy mango!", cn: "好吃的芒果！" }] },
      { coco: "Oh, here is a huge green fruit with pink inside!", cn: "哇，这是一个外面绿绿里面粉粉的大水果！", prop: "watermelon",
        opts: [{ en: "It is a watermelon!", cn: "是大西瓜！" }, { en: "So big and sweet!", cn: "又大又甜！" }] },
      { coco: "Our fruit salad is ready! How does it taste?", cn: "水果沙拉做好啦！味道怎么样？", prop: "grape",
        opts: [{ en: "It is yummy!", cn: "好好吃！" }, { en: "Thank you, Coco!", cn: "谢谢Coco老师！" }] }
    ],
    chant: [
      "Red apple, yellow banana,",
      "Purple grape and sweet mango!",
      "Crunch, crunch, take a bite,",
      "Fruit salad tastes so bright!"
    ],
    phonics: [
      { letter: "A", sound: "/æ/ /æ/", word: "Apple", id: "apple" },
      { letter: "B", sound: "/b/ /b/", word: "Banana", id: "banana" }
    ],
    starters: ["I like apples!", "Watermelon is yummy.", "Can I have a banana?"]
  },
  {
    day: 3, theme: "Colors & Shapes", cn: "彩虹魔法屋", cover: "star",
    badge: "彩虹小画家",
    warmupQ: "What is your favorite color today?", warmupCn: "你今天最喜欢什么颜色呀？",
    words: [
      { id: "red",    en: "Red",    cn: "红色", ph: "/red/",     sent: "Look! A red heart.", tip: "在房间里找一样红色的东西！" },
      { id: "blue",   en: "Blue",   cn: "蓝色", ph: "/bluː/",    sent: "The sky is blue.", tip: "指一指蓝色在哪里？" },
      { id: "yellow", en: "Yellow", cn: "黄色", ph: "/ˈjeloʊ/",  sent: "A bright yellow star!", tip: "像太阳公公一样明亮！" },
      { id: "green",  en: "Green",  cn: "绿色", ph: "/ɡriːn/",   sent: "The trees are green.", tip: "小草也是绿绿的！" },
      { id: "pink",   en: "Pink",   cn: "粉色", ph: "/pɪŋk/",    sent: "I have a pink flower.", tip: "甜美温柔的粉色！" },
      { id: "circle", en: "Circle", cn: "圆形", ph: "/ˈsɜːrkl/", sent: "Draw a big circle!", tip: "用手指在空中画个圆！" },
      { id: "star",   en: "Star",   cn: "星星", ph: "/stɑːr/",   sent: "Twinkle little star!", tip: "十根手指一闪一闪！" },
      { id: "heart",  en: "Heart",  cn: "爱心", ph: "/hɑːrt/",   sent: "I love you, big heart!", tip: "双手比一个大爱心！" }
    ],
    moves: [
      { en: "Draw a giant circle in the air!", cn: "用手臂在空中画超大圆形！", icon: "circle", sec: 15 },
      { en: "Make a heart with your hands!", cn: "用双手给爸爸妈妈比颗心！", icon: "heart", sec: 12 },
      { en: "Twinkle fingers up high like stars!", cn: "举高双手像星星一样闪呀闪！", icon: "star", sec: 15 }
    ],
    story: [
      { coco: "Welcome to Rainbow House! Find something red!", cn: "欢迎来到彩虹屋！找一找红色的宝贝！", prop: "red",
        opts: [{ en: "I see red!", cn: "我看到红色了！" }, { en: "Red like an apple!", cn: "像苹果一样红！" }] },
      { coco: "Awesome! Now paint the sky with a pretty color.", cn: "超棒！现在给天空涂上漂亮的颜色吧。", prop: "blue",
        opts: [{ en: "Blue sky!", cn: "蓝色的天空！" }, { en: "Pink sky!", cn: "粉色的天空！" }] },
      { coco: "Night is coming! What shiny shape is in the sky?", cn: "天黑啦！天空里有什么亮闪闪的形状？", prop: "star",
        opts: [{ en: "A yellow star!", cn: "一颗黄星星！" }, { en: "Twinkle little star!", cn: "一闪一闪小星星！" }] },
      { coco: "You painted magic! Let's send love with a shape.", cn: "你画得太神奇啦！送出一个爱的形状吧。", prop: "heart",
        opts: [{ en: "A big pink heart!", cn: "一颗大粉爱心！" }, { en: "I love colors!", cn: "我喜欢颜色！" }] }
    ],
    chant: [
      "Red and yellow, green and blue,",
      "Pink is happy just like you!",
      "Circle, star, and heart so bright,",
      "Rainbow colors shine with light!"
    ],
    phonics: [
      { letter: "R", sound: "/r/ /r/", word: "Red", id: "red" },
      { letter: "S", sound: "/s/ /s/", word: "Star", id: "star" }
    ],
    starters: ["I like blue!", "I see a yellow star.", "This is a heart!"]
  },
  {
    day: 4, theme: "My Body & Actions", cn: "身体动一动", cover: "clap",
    badge: "活力小超人",
    warmupQ: "Can you wave hello with your hands?", warmupCn: "你能挥挥小手打招呼吗？",
    words: [
      { id: "head",  en: "Head",  cn: "头",   ph: "/hed/",   sent: "Touch your head!", tip: "轻轻拍拍小脑袋！" },
      { id: "eyes",  en: "Eyes",  cn: "眼睛", ph: "/aɪz/",   sent: "Blink your eyes!", tip: "眨眨亮晶晶的大眼睛！" },
      { id: "nose",  en: "Nose",  cn: "鼻子", ph: "/noʊz/",  sent: "Point to your nose.", tip: "点一点小鼻尖！" },
      { id: "mouth", en: "Mouth", cn: "嘴巴", ph: "/maʊθ/",  sent: "Open your mouth and say ah!", tip: "张大嘴巴说 Ah！" },
      { id: "hands", en: "Hands", cn: "手",   ph: "/hændz/", sent: "Wash your hands!", tip: "举起双手摇一摇！" },
      { id: "feet",  en: "Feet",  cn: "脚",   ph: "/fiːt/",  sent: "Stomp your feet!", tip: "轻轻跺跺小脚丫！" },
      { id: "clap",  en: "Clap",  cn: "拍手", ph: "/klæp/",  sent: "Clap, clap, clap!", tip: "用力拍三下手！" },
      { id: "jump",  en: "Jump",  cn: "跳跃", ph: "/dʒʌmp/", sent: "Jump up high!", tip: "原地高高跳起来！" }
    ],
    moves: [
      { en: "Touch your head, then your nose!", cn: "先摸摸头，再点点鼻子！", icon: "nose", sec: 15 },
      { en: "Stomp your feet boom boom!", cn: "咚咚咚，跺跺你的小脚！", icon: "feet", sec: 15 },
      { en: "Clap 5 times and jump once!", cn: "拍五下手，再跳一下！", icon: "clap", sec: 12 }
    ],
    story: [
      { coco: "Let's play Coco Says! Touch your head!", cn: "我们来玩Coco说游戏！摸摸你的头！", prop: "head",
        opts: [{ en: "This is my head!", cn: "这是我的头！" }, { en: "Tap, tap, head!", cn: "拍拍头！" }] },
      { coco: "Good listening! Now blink your big bright eyes!", cn: "听得真仔细！现在眨眨大眼睛！", prop: "eyes",
        opts: [{ en: "I blink my eyes!", cn: "我眨眼睛啦！" }, { en: "Two happy eyes!", cn: "两只开心眼睛！" }] },
      { coco: "Can you move your hands for me?", cn: "你能动一动你的小手吗？", prop: "hands",
        opts: [{ en: "Clap my hands!", cn: "拍拍我的手！" }, { en: "Wave hello!", cn: "挥挥手！" }] },
      { coco: "Hooray! Let's jump up together!", cn: "耶！一起跳起来庆祝吧！", prop: "jump",
        opts: [{ en: "Jump up high!", cn: "高高跳起来！" }, { en: "That was fun!", cn: "真好玩！" }] }
    ],
    chant: [
      "Head and shoulders, eyes and nose,",
      "Clap your hands and touch your toes!",
      "Stomp your feet and jump so high,",
      "Smile and wave up to the sky!"
    ],
    phonics: [
      { letter: "H", sound: "/h/ /h/", word: "Hands", id: "hands" },
      { letter: "J", sound: "/dʒ/ /dʒ/", word: "Jump", id: "jump" }
    ],
    starters: ["Touch my nose!", "I can jump!", "Clap your hands!"]
  },
  {
    day: 5, theme: "Happy Family", cn: "温暖一家人", cover: "home",
    badge: "爱心小宝贝",
    warmupQ: "Who is with you at home today?", warmupCn: "今天家里有谁陪着你呀？",
    words: [
      { id: "mom",     en: "Mom",     cn: "妈妈", ph: "/mɒm/",      sent: "I love my mom!", tip: "给妈妈一个甜甜的微笑！" },
      { id: "dad",     en: "Dad",     cn: "爸爸", ph: "/dæd/",      sent: "My dad is strong.", tip: "大声说出 I love Dad!" },
      { id: "grandma", en: "Grandma", cn: "奶奶/外婆", ph: "/ˈɡrænmɑː/", sent: "Grandma tells good stories.", tip: "奶奶讲故事最温暖啦！" },
      { id: "grandpa", en: "Grandpa", cn: "爷爷/外公", ph: "/ˈɡrænpɑː/", sent: "Grandpa smiles at me.", tip: "向爷爷挥挥手！" },
      { id: "baby",    en: "Baby",    cn: "小宝宝", ph: "/ˈbeɪbi/",  sent: "The baby is cute.", tip: "轻声说 Shh, sleeping baby!" },
      { id: "brother", en: "Brother", cn: "哥哥/弟弟", ph: "/ˈbrʌðər/", sent: "My brother plays ball.", tip: "和好朋友一起玩吧！" },
      { id: "sister",  en: "Sister",  cn: "姐姐/妹妹", ph: "/ˈsɪstər/", sent: "My sister can sing.", tip: "拉拉小手唱歌！" },
      { id: "home",    en: "Home",    cn: "家",   ph: "/hoʊm/",     sent: "Sweet sweet home!", tip: "双手在头顶搭个小房子！" }
    ],
    moves: [
      { en: "Make a house roof over your head!", cn: "双手在头顶搭一个温暖的小房子！", icon: "home", sec: 15 },
      { en: "Give yourself a big warm hug!", cn: "张开双臂给自己一个大抱抱！", icon: "heart", sec: 12 },
      { en: "Blow a kiss to your family!", cn: "给家人送一个甜甜的飞吻！", icon: "mom", sec: 12 }
    ],
    story: [
      { coco: "Knock knock! Let's visit our sweet home!", cn: "咚咚咚！我们去拜访温暖的小家吧！", prop: "home",
        opts: [{ en: "Hello, home!", cn: "你好，小家！" }, { en: "Come in, Coco!", cn: "请进，Coco！" }] },
      { coco: "Look who baked cookies in the kitchen!", cn: "看谁在厨房烤了香香的饼干！", prop: "mom",
        opts: [{ en: "It is Mom!", cn: "是妈妈！" }, { en: "I love Mom!", cn: "我爱妈妈！" }] },
      { coco: "And who is reading a funny book on the sofa?", cn: "还有谁在沙发上读有趣的书呢？", prop: "dad",
        opts: [{ en: "It is Dad!", cn: "是爸爸！" }, { en: "Hi, Grandpa!", cn: "嗨，爷爷！" }] },
      { coco: "What a happy family! Say something sweet to them!", cn: "多幸福的一家人呀！说句甜蜜的话吧！", prop: "baby",
        opts: [{ en: "I love my family!", cn: "我爱我的家人！" }, { en: "Group hug!", cn: "大家抱一抱！" }] }
    ],
    chant: [
      "Mom and Dad, Grandma too,",
      "Grandpa smiles at me and you!",
      "Brother, sister, baby small,",
      "Sweet home hugs us, one and all!"
    ],
    phonics: [
      { letter: "M", sound: "/m/ /m/", word: "Mom", id: "mom" },
      { letter: "F", sound: "/f/ /f/", word: "Family", id: "home" }
    ],
    starters: ["I love my mom!", "My dad is happy.", "This is my home."]
  },
  {
    day: 6, theme: "Weather & Clothes", cn: "天气与穿搭", cover: "umbrella",
    badge: "气象小主播",
    warmupQ: "Look outside! What is the weather like?", warmupCn: "看看窗外，今天天气怎么样呀？",
    words: [
      { id: "sunny",    en: "Sunny",    cn: "晴天", ph: "/ˈsʌni/",     sent: "It is sunny today!", tip: "做太阳发光的动作！" },
      { id: "rainy",    en: "Rainy",    cn: "下雨", ph: "/ˈreɪni/",    sent: "It is rainy. Drip drop!", tip: "手指学雨滴哗啦啦落下来！" },
      { id: "cloudy",   en: "Cloudy",   cn: "多云", ph: "/ˈklaʊdi/",   sent: "White clouds are floating.", tip: "慢慢飘呀飘！" },
      { id: "windy",    en: "Windy",    cn: "刮风", ph: "/ˈwɪndi/",    sent: "The wind goes whoosh!", tip: "鼓起小嘴巴吹风！" },
      { id: "hat",      en: "Hat",      cn: "帽子", ph: "/hæt/",       sent: "Put on your hat.", tip: "做戴帽子的小动作！" },
      { id: "coat",     en: "Coat",     cn: "外套", ph: "/koʊt/",      sent: "Wear a warm coat.", tip: "抱紧自己说好暖和！" },
      { id: "shoes",    en: "Shoes",    cn: "鞋子", ph: "/ʃuːz/",      sent: "Put on your shoes!", tip: "指一指你的漂亮小鞋！" },
      { id: "umbrella", en: "Umbrella", cn: "雨伞", ph: "/ʌmˈbrelə/",  sent: "Open your umbrella!", tip: "高举手臂撑开小雨伞！" }
    ],
    moves: [
      { en: "Blow like the windy sky: whoosh!", cn: "像大风一样吹气：呼——！", icon: "windy", sec: 12 },
      { en: "Make raindrops wiggle down!", cn: "十根手指从高处学雨滴落下！", icon: "rainy", sec: 15 },
      { en: "Pretend to put on your hat & shoes!", cn: "假装戴上帽子、穿上鞋子！", icon: "hat", sec: 15 }
    ],
    story: [
      { coco: "Oh look! The sun is shining bright today!", cn: "哇看！今天太阳照得亮晶晶！", prop: "sunny",
        opts: [{ en: "It is sunny!", cn: "今天是晴天！" }, { en: "Put on a hat!", cn: "戴上小帽子！" }] },
      { coco: "Wait... drip drop! Here comes a rain cloud!", cn: "等等……滴答滴答！雨云来啦！", prop: "rainy",
        opts: [{ en: "It is rainy!", cn: "下雨啦！" }, { en: "Open my umbrella!", cn: "撑开我的雨伞！" }] },
      { coco: "Now the wind blows cold! What should we wear?", cn: "风吹起来有点冷！我们该穿什么呀？", prop: "coat",
        opts: [{ en: "A warm coat!", cn: "暖暖的外套！" }, { en: "Put on shoes!", cn: "穿上鞋子！" }] },
      { coco: "You are ready for any weather, smart star!", cn: "什么天气都难不倒你，小机灵鬼！", prop: "umbrella",
        opts: [{ en: "Let's go play!", cn: "我们去玩吧！" }, { en: "Thank you, Coco!", cn: "谢谢Coco！" }] }
    ],
    chant: [
      "Sunny, sunny, wear a hat!",
      "Rainy, rainy, drip-drop splat!",
      "Open up your umbrella wide,",
      "Put on coats and step outside!"
    ],
    phonics: [
      { letter: "W", sound: "/w/ /w/", word: "Windy", id: "windy" },
      { letter: "U", sound: "/ʌ/ /ʌ/", word: "Umbrella", id: "umbrella" }
    ],
    starters: ["It is sunny today!", "I have an umbrella.", "Put on my shoes!"]
  },
  {
    day: 7, theme: "Numbers & Toys", cn: "玩具大派对", cover: "teddy",
    badge: "派对小冠军",
    warmupQ: "Ready for our Day 7 Toy Party?", warmupCn: "准备好参加第7天玩具大派对了吗？",
    words: [
      { id: "one",   en: "One",   cn: "一",   ph: "/wʌn/",   sent: "One happy smile!", tip: "伸出1根手指！" },
      { id: "two",   en: "Two",   cn: "二",   ph: "/tuː/",   sent: "Two clapping hands!", tip: "伸出2根手指比耶！" },
      { id: "three", en: "Three", cn: "三",   ph: "/θriː/",  sent: "Three red stars!", tip: "伸出3根手指！" },
      { id: "four",  en: "Four",  cn: "四",   ph: "/fɔːr/",  sent: "Four bouncy balls!", tip: "伸出4根手指！" },
      { id: "ball",  en: "Ball",  cn: "球",   ph: "/bɔːl/",  sent: "Bounce the ball!", tip: "学拍皮球咚咚咚！" },
      { id: "car",   en: "Car",   cn: "小汽车", ph: "/kɑːr/", sent: "Beep beep, fast car!", tip: "转动小方向盘嘟嘟嘟！" },
      { id: "teddy", en: "Teddy", cn: "泰迪熊", ph: "/ˈtedi/", sent: "Hug your teddy bear.", tip: "软软的熊熊抱一抱！" },
      { id: "kite",  en: "Kite",  cn: "风筝", ph: "/kaɪt/",  sent: "Fly a colorful kite!", tip: "假装拉着风筝线跑起来！" }
    ],
    moves: [
      { en: "Bounce a pretend ball 4 times!", cn: "假装拍大皮球四下！", icon: "ball", sec: 15 },
      { en: "Drive your little car: beep beep!", cn: "开动小汽车：嘀嘀！", icon: "car", sec: 15 },
      { en: "Count 1, 2, 3, 4 on your fingers!", cn: "伸出手指大声数 1、2、3、4！", icon: "four", sec: 12 }
    ],
    story: [
      { coco: "Welcome to the Toy Party! Let's count to four together!", cn: "欢迎来到玩具派对！一起数到四吧！", prop: "four",
        opts: [{ en: "One, two, three, four!", cn: "一、二、三、四！" }, { en: "Yay, party time!", cn: "耶，派对开始！" }] },
      { coco: "Zoom zoom! What fast toy just rolled by?", cn: "嗖嗖！什么快快的小玩具开过来了？", prop: "car",
        opts: [{ en: "A red car!", cn: "一辆红汽车！" }, { en: "Beep beep!", cn: "嘀嘀！" }] },
      { coco: "Look how soft and cuddly this friend is!", cn: "看这个朋友多软多可爱！", prop: "teddy",
        opts: [{ en: "It is a teddy bear!", cn: "是一只泰迪熊！" }, { en: "I hug teddy!", cn: "我抱抱熊熊！" }] },
      { coco: "You finished all 7 days! Pick a toy to celebrate!", cn: "你完成了全部7天课程！选一个玩具庆祝吧！", prop: "kite",
        opts: [{ en: "Fly a kite!", cn: "放风筝！" }, { en: "I am a superstar!", cn: "我是超级小明星！" }] }
    ],
    chant: [
      "One, two, bounce the ball!",
      "Three, four, cars stand tall!",
      "Hug my teddy, fly my kite,",
      "Toy party shines so bright!"
    ],
    phonics: [
      { letter: "T", sound: "/t/ /t/", word: "Teddy", id: "teddy" },
      { letter: "K", sound: "/k/ /k/", word: "Kite", id: "kite" }
    ],
    starters: ["One, two, three, four!", "I have a teddy!", "Beep beep, red car!"]
  }
];

export { CURRICULUM };
