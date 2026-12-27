/**
 * Original picture-book beats for Coco's 32-story path.
 *
 * Each story follows the same gentle page rhythm:
 *   opening → story beat → word page → story beat → word page → open question
 *   → wiggle break → final word page → closing
 *
 * Story beats are narrated pages with no required answer. Word pages invite a
 * word or short phrase. Open pages welcome any answer the child wants to give.
 * All stories are original text written for this project; no outside book text
 * or copyrighted illustrations are included.
 */

export const STORY_SCRIPTS = {
  "farm-hello": {
    storyA: {
      line: "One sunny morning, Coco visits a very quiet farm. Where are all the animals? Shh… listen!",
      artIds: ["dog", "cat"],
    },
    word1: {
      wordId: "dog",
      line: "A fluffy dog peeks out from behind the barn. Woof! Woof!",
      prompt: "Can you call the dog? Say, 'dog, come here!'",
    },
    storyB: {
      line: "The dog wags his tail. Then a little cat jumps onto the fence. Meow!",
      artIds: ["dog", "cat"],
    },
    word2: {
      wordId: "cat",
      line: "The cat wants to play hide-and-seek. She curls up beside the blue gate.",
      prompt: "Can you call the cat? Say, 'cat, come and play!'",
    },
    open: {
      line: "Oh! Coco can hear one more sound. Quack! Quack! Where is it coming from?",
      prompt: "What do you think is hiding by the pond? You can say anything!",
      artIds: ["duck", "dog"],
      opens: [
        "Maybe it is a duck! What a good guess! Let's look together!",
        "What a fun idea! Coco loves the way you are thinking!",
      ],
      together: "I think it is a duck! Let's peek into the pond and see!",
      model: "Let's look in the pond and find out!",
    },
    word3: {
      wordId: "duck",
      line: "It is a yellow duck! She splashes in the pond and says quack!",
      prompt: "Can you call the duck? Say, 'duck, splash!'",
    },
  },

  "fruit-picnic": {
    storyA: {
      line: "Coco spreads a big blanket under the apple tree. She is so hungry! But oh—her picnic basket is empty.",
      artIds: ["apple", "banana"],
    },
    word1: {
      wordId: "apple",
      line: "Wait! A red apple drops from the tree. Plop! It lands right on the blanket.",
      prompt: "Can you catch the apple? Say, 'apple, plop!'",
    },
    storyB: {
      line: "Next, a silly monkey swings by with a bunch of bananas. He leaves one yellow banana behind.",
      artIds: ["banana", "apple"],
    },
    word2: {
      wordId: "banana",
      line: "Coco peels the banana. Sniff, sniff! It smells sweet.",
      prompt: "Can you smell the banana? Say, 'banana, yummy!'",
    },
    open: {
      line: "Something round rolls out from behind the bush. It is orange and juicy! What could it be?",
      prompt: "What do you think rolled onto the blanket? Say anything!",
      artIds: ["orange", "banana"],
      opens: [
        "Maybe it is an orange! Let's look behind the bush!",
        "Ooh, what a juicy idea! Let's see what it is!",
      ],
      together: "Maybe it is an orange! Let's peek behind the bush!",
      model: "Let's look together and find out!",
    },
    word3: {
      wordId: "orange",
      line: "It is a sweet orange! Coco gives it a little squeeze. Orange juice for everyone!",
      prompt: "Can you say orange? Say, 'orange, squeeze!'",
    },
  },

  "colorful-farm": {
    storyA: {
      line: "Coco paints a big picture for the farm. First she needs something red and something blue.",
      artIds: ["red", "blue"],
    },
    word1: {
      wordId: "red",
      line: "A bright red ribbon floats by on the breeze. Coco catches it for her painting.",
      prompt: "Can you show Coco red? Say, 'red, please!'",
    },
    storyB: {
      line: "A little dog runs past with a splash of blue paint on his tail. Oh, silly puppy!",
      artIds: ["dog", "blue"],
    },
    word2: {
      wordId: "blue",
      line: "The blue paint makes a pretty puddle. The dog steps right in it!",
      prompt: "Can you say blue? Say, 'blue puddle!'",
    },
    open: {
      line: "Now the dog is red and blue! Coco laughs. What do you think they should paint next?",
      prompt: "What should Coco paint next? You can say anything!",
      artIds: ["dog", "red", "blue"],
      opens: [
        "Maybe a big red heart! Or a blue sky! What a lovely idea!",
        "I love that idea! Coco can paint it right on the page!",
      ],
      together: "Maybe a big red heart! Or a blue sky! Let's imagine it together!",
      model: "That sounds fun! Let's make a picture together!",
    },
    word3: {
      wordId: "dog",
      line: "The dog shakes his paintbrush tail. Splash, splash! He leaves a trail of colors across the page.",
      prompt: "Can you call the dog? Say, 'dog, what a mess!'",
    },
  },

  "love-family": {
    storyA: {
      line: "Coco is building a pillow castle when she hears a tiny sneeze. Who could it be?",
      artIds: ["cat", "home"],
    },
    word1: {
      wordId: "cat",
      line: "A little cat is hiding under the big family blanket. Her nose is twitching.",
      prompt: "Can you call the cat? Say, 'cat, come out!'",
    },
    storyB: {
      line: "The cat sneezes again. Mom and Dad run in to see what happened.",
      artIds: ["mom", "dad"],
    },
    word2: {
      wordId: "mom",
      line: "Mom wraps the cat in a warm blanket and gives her a cuddle.",
      prompt: "Can you call Mom? Say, 'mom, thank you!'",
    },
    open: {
      line: "The cat feels much better. Who else should Coco hug today?",
      prompt: "Who would you like to hug? You can say anything!",
      artIds: ["mom", "dad", "cat"],
      opens: [
        "Maybe Dad! Or Grandma! Or your favorite teddy! A big hug is lovely.",
        "Aww, what a warm idea! Hugs make everyone feel better!",
      ],
      together: "Maybe Dad! Let's find Dad and give him a big hug!",
      model: "Aww, a big hug makes everyone feel better!",
    },
    word3: {
      wordId: "dad",
      line: "Dad tiptoes in with a silly pillow hat. Everyone laughs and the pillow castle is saved!",
      prompt: "Can you call Dad? Say, 'dad, nice hat!'",
    },
  },

  "count-fruit": {
    storyA: {
      line: "Coco puts a basket on the table. She wants to share a snack, but how many apples are there?",
      artIds: ["apple", "one"],
    },
    word1: {
      wordId: "one",
      line: "One red apple sits in the basket. Just one? Coco is still hungry!",
      prompt: "Can you count with Coco? Say, 'one apple!'",
    },
    storyB: {
      line: "Tap, tap, tap! Something falls into the basket. Surprise! Now there are more!",
      artIds: ["apple", "two"],
    },
    word2: {
      wordId: "two",
      line: "Two shiny apples roll around the basket. One for Coco and one for you!",
      prompt: "Can you count them? Say, 'one, two!'",
    },
    open: {
      line: "Footsteps come closer. Who is coming to share the apples?",
      prompt: "Who do you think is coming? Say anything!",
      artIds: ["apple", "mom", "two"],
      opens: [
        "Maybe Mom! Maybe a hungry little friend! Let's look!",
        "What a tasty guess! Coco cannot wait to see!",
      ],
      together: "Maybe Mom is coming to share! Let's look at the door!",
      model: "Let's open the door and see!",
    },
    word3: {
      wordId: "apple",
      line: "It is Mom! She takes one apple and smiles. Thank you for sharing!",
      prompt: "Can you say apple? Say, 'apple for Mom!'",
    },
  },

  "colors-garden": {
    storyA: {
      line: "Coco is planting seeds in the garden. The soil is dark and quiet. She waits for a surprise.",
      artIds: ["green", "yellow"],
    },
    word1: {
      wordId: "yellow",
      line: "Pop! A little yellow flower opens its petals in the sun.",
      prompt: "Can you show Coco yellow? Say, 'yellow flower!'",
    },
    storyB: {
      line: "The leaves beside it turn bright green. Something waddles closer through the grass.",
      artIds: ["green", "duck"],
    },
    word2: {
      wordId: "green",
      line: "A little green leaf tickles a duckling's nose. She shakes her head and quacks!",
      prompt: "Can you say green? Say, 'green leaf!'",
    },
    open: {
      line: "The duckling looks up at the yellow flower. What do you think she will do?",
      prompt: "What will the duckling do next? Say anything!",
      artIds: ["duck", "yellow", "green"],
      opens: [
        "Maybe she will smell the flower! Maybe she will quack! Let's watch!",
        "What a sweet idea! Coco thinks so too!",
      ],
      together: "Maybe she will smell the yellow flower! Let's watch her!",
      model: "Let's look and see what she does!",
    },
    word3: {
      wordId: "duck",
      line: "The duckling waddles right up to the flower. Quack, quack! She likes it too.",
      prompt: "Can you say duck? Say, 'duck, look!'",
    },
  },

  "my-face": {
    storyA: {
      line: "Coco is playing a silly game with Mom. Where is your nose? Mom asks with a smile.",
      artIds: ["mom", "head", "nose"],
    },
    word1: {
      wordId: "head",
      line: "Coco puts both hands on her head. Here is my head! she giggles.",
      prompt: "Can you touch your head and say head?",
    },
    storyB: {
      line: "Mom pretends she cannot find her own nose. She looks left and right. Where did it go?",
      artIds: ["mom", "nose"],
    },
    word2: {
      wordId: "nose",
      line: "Coco points to Mom's nose. There it is! Mom laughs and gives her a kiss.",
      prompt: "Can you point to your nose and say nose?",
    },
    open: {
      line: "Now Mom has an idea. She covers her eyes and starts to count. What game will they play next?",
      prompt: "What do you think they will play next? Say anything!",
      artIds: ["mom", "head", "nose"],
      opens: [
        "Maybe hide-and-seek! Maybe peek-a-boo! Let's find out!",
        "What a fun guess! Coco loves playing with you!",
      ],
      together: "Maybe peek-a-boo! Let's cover our eyes and try!",
      model: "Let's play and find out!",
    },
    word3: {
      wordId: "mom",
      line: "Mom opens her arms wide. Peek-a-boo! I found you! Coco runs into a hug.",
      prompt: "Can you call Mom? Say, 'mom, hug!'",
    },
  },

  "toy-time": {
    storyA: {
      line: "Coco opens the toy box. A bouncy ball and a beep-beep car are waiting to play.",
      artIds: ["ball", "car", "red"],
    },
    word1: {
      wordId: "ball",
      line: "First, Coco rolls the ball across the rug. It bumps into the sofa and bounces back.",
      prompt: "Can you roll the ball to Coco? Say, 'ball, roll!'",
    },
    storyB: {
      line: "Next, the little red car zooms around Coco's feet. Vroom! It drives under the table.",
      artIds: ["car", "red"],
    },
    word2: {
      wordId: "car",
      line: "The car beeps twice. Beep beep! It wants Coco to chase it.",
      prompt: "Can you drive the car? Say, 'car, beep beep!'",
    },
    open: {
      line: "Oh no! The red car is stuck under the chair. What can Coco do to help?",
      prompt: "What should Coco do? You can say anything!",
      artIds: ["car", "red", "ball"],
      opens: [
        "Maybe push it! Maybe ask for help! Let's try!",
        "What a helpful idea! The car will be so happy!",
      ],
      together: "Maybe Coco can push the car gently! Let's try together!",
      model: "Let's try together and see!",
    },
    word3: {
      wordId: "red",
      line: "With one little push, the red car rolls free. Zoom! It drives into the toy box just in time.",
      prompt: "Can you say red? Say, 'red car, go!'",
    },
  },

  "farm-more": {
    storyA: {
      line: "Coco follows a trail of little hoofprints across the farm. Where will they lead?",
      artIds: ["dog", "cow"],
    },
    word1: {
      wordId: "cow",
      line: "Behind the fence stands a big cow with a bell around her neck. Ding-a-ling!",
      prompt: "Can you say cow? Say, 'cow, hello!'",
    },
    storyB: {
      line: "The cow moos so loudly that a sleepy pig wakes up in the mud. Oink!",
      artIds: ["cow", "pig"],
    },
    word2: {
      wordId: "pig",
      line: "The pig shakes off the mud and trots over for breakfast. What a messy, happy pig!",
      prompt: "Can you call the pig? Say, 'pig, breakfast!'",
    },
    open: {
      line: "The dog sniffs the air. Something smells delicious! Who is cooking breakfast?",
      prompt: "Who do you think is cooking? Say anything!",
      artIds: ["dog", "cow", "pig"],
      opens: [
        "Maybe the farmer! Maybe Grandma! Let's follow the dog!",
        "What a delicious mystery! Coco wants to know too!",
      ],
      together: "Maybe the farmer is cooking! Let's follow the dog!",
      model: "Let's follow the dog and find out!",
    },
    word3: {
      wordId: "dog",
      line: "The trail of hoofprints leads to a picnic blanket. The dog is already there, wagging his tail!",
      prompt: "Can you call the dog? Say, 'dog, share!'",
    },
  },

  "fruit-salad": {
    storyA: {
      line: "Coco wants to make a giant fruit salad. She washes her hands and picks up a big spoon.",
      artIds: ["grape", "watermelon"],
    },
    word1: {
      wordId: "grape",
      line: "Plop, plop! Purple grapes jump into the bowl one by one.",
      prompt: "Can you drop a grape in the bowl? Say, 'grape, plop!'",
    },
    storyB: {
      line: "Next comes a huge watermelon. It is too big for the bowl! Oh no!",
      artIds: ["watermelon", "grape"],
    },
    word2: {
      wordId: "watermelon",
      line: "Coco cuts the watermelon into little red cubes. Now it fits perfectly.",
      prompt: "Can you say watermelon? Say, 'watermelon, chop!'",
    },
    open: {
      line: "The salad is almost ready. What else do you think it needs?",
      prompt: "What should Coco add next? You can say anything!",
      artIds: ["watermelon", "grape", "banana"],
      opens: [
        "Maybe banana! Maybe a big squeeze of orange! That sounds yummy!",
        "What a colorful idea! Coco cannot wait to taste it!",
      ],
      together: "Maybe a yellow banana! Let's add one to the bowl!",
      model: "That sounds yummy! Let's add it together!",
    },
    word3: {
      wordId: "banana",
      line: "Coco slices a yellow banana on top. Ta-da! The fruit salad is ready to share.",
      prompt: "Can you say banana? Say, 'banana, yummy!'",
    },
  },

  "shapes-sky": {
    storyA: {
      line: "Coco lies on the grass and looks up at the sky. It is a beautiful blue afternoon.",
      artIds: ["blue", "star"],
    },
    word1: {
      wordId: "star",
      line: "A little star peeks out from a cloud. Twinkle, twinkle! It is playing with a round moon.",
      prompt: "Can you say star? Say, 'twinkle, star!'",
    },
    storyB: {
      line: "The star draws a circle around the moon. Round and round it goes!",
      artIds: ["circle", "star"],
    },
    word2: {
      wordId: "circle",
      line: "The circle looks like a giant blue button in the sky. What a silly picture!",
      prompt: "Can you draw a circle in the air with Coco? Say, 'circle!'",
    },
    open: {
      line: "The star and circle are playing in the blue sky. What else could they draw together?",
      prompt: "What shape would you draw in the sky? Say anything!",
      artIds: ["star", "circle", "blue"],
      opens: [
        "Maybe a heart! Maybe a big yellow sun! What a bright idea!",
        "Ooh, Coco can see it in her imagination! Beautiful!",
      ],
      together: "Maybe a big yellow sun! Let's imagine it together!",
      model: "What a wonderful picture! Let's keep watching the sky.",
    },
    word3: {
      wordId: "blue",
      line: "The sky turns a deeper blue as clouds float by. Coco waves goodnight to the twinkling shapes.",
      prompt: "Can you say blue? Say, 'blue sky!'",
    },
  },

  "face-more": {
    storyA: {
      line: "Coco is making silly faces in the mirror. First she opens her eyes wide. Hello, eyes!",
      artIds: ["eyes", "mouth", "nose"],
    },
    word1: {
      wordId: "eyes",
      line: "Coco blinks her eyes once, twice. She can see her nose and her smiling mouth.",
      prompt: "Can you blink your eyes and say eyes?",
    },
    storyB: {
      line: "Next, Coco makes a round mouth like a little fish. Blub, blub!",
      artIds: ["mouth", "nose"],
    },
    word2: {
      wordId: "mouth",
      line: "Coco opens her mouth wide and sings, La la la! Her nose wiggles along.",
      prompt: "Can you open your mouth and say mouth?",
    },
    open: {
      line: "What silly face do you think Coco will make next? Show it to someone!",
      prompt: "What silly face will you make? You can say anything!",
      artIds: ["eyes", "mouth", "nose"],
      opens: [
        "Maybe a happy smile! Maybe a funny fish face! Coco loves it!",
        "Ha ha! What a silly idea! You are so playful!",
      ],
      together: "Let's make a funny fish face together! Blub, blub!",
      model: "Ha ha! What a silly face! Coco loves it.",
    },
    word3: {
      wordId: "nose",
      line: "Coco taps her nose. Honk! She laughs so hard that her nose scrunches up.",
      prompt: "Can you tap your nose and say nose?",
    },
  },

  "grandparents": {
    storyA: {
      line: "Coco is baking a surprise with Dad. The kitchen smells like warm cookies.",
      artIds: ["dad", "grandma"],
    },
    word1: {
      wordId: "grandma",
      line: "Grandma knocks on the door with a basket of fresh strawberries. Surprise!",
      prompt: "Can you welcome Grandma? Say, 'grandma, hello!'",
    },
    storyB: {
      line: "Grandpa follows behind her with a funny story and a big smile. He always makes Coco giggle.",
      artIds: ["grandpa", "grandma"],
    },
    word2: {
      wordId: "grandpa",
      line: "Grandpa pretends to steal a cookie. Stop, Grandpa! laughs Coco.",
      prompt: "Can you call Grandpa? Say, 'grandpa, wait!'",
    },
    open: {
      line: "The cookies are warm and ready. Who should get the first one?",
      prompt: "Who do you think should get the first cookie? Say anything!",
      artIds: ["grandma", "grandpa", "dad"],
      opens: [
        "Maybe Grandma! Maybe Dad! Maybe you! A lovely choice!",
        "What a sweet idea! Sharing makes cookies taste even better!",
      ],
      together: "Maybe Dad gets the first cookie! He helped bake them!",
      model: "A lovely choice! Sharing is sweet.",
    },
    word3: {
      wordId: "dad",
      line: "Dad puts the cookies on a plate and gives everyone one. Yum! What a happy family afternoon.",
      prompt: "Can you thank Dad? Say, 'thank you, dad!'",
    },
  },

  "weather-sun-rain": {
    storyA: {
      line: "Coco packs a picnic basket and opens the door. The sun is shining, and the sky is bright yellow!",
      artIds: ["sunny", "yellow"],
    },
    word1: {
      wordId: "sunny",
      line: "It is a sunny day! Coco puts on her sun hat and steps outside.",
      prompt: "Can you say sunny? Say, 'sunny day!'",
    },
    storyB: {
      line: "Suddenly, a cloud covers the sun. Drip, drop! It starts to rain.",
      artIds: ["rainy", "sunny"],
    },
    word2: {
      wordId: "rainy",
      line: "It is a rainy day now. Coco runs back inside before she gets wet.",
      prompt: "Can you say rainy? Say, 'rainy, drip drop!'",
    },
    open: {
      line: "The rain keeps falling, and the picnic is waiting. What do you think Coco will do?",
      prompt: "What should Coco do next? You can say anything!",
      artIds: ["sunny", "rainy", "yellow"],
      opens: [
        "Maybe wait for the sun! Maybe splash in puddles! Let's watch Coco!",
        "What a cozy idea! Coco likes that plan!",
      ],
      together: "Maybe Coco will wait and listen to the rain! Pitter-patter!",
      model: "Let's watch what Coco does next!",
    },
    word3: {
      wordId: "yellow",
      line: "Soon the clouds move away. A big yellow sun peeks out again! Hooray!",
      prompt: "Can you say yellow? Say, 'yellow sun!'",
    },
  },

  "hands-feet": {
    storyA: {
      line: "Coco is marching in a silly parade. She uses her hands to clap and her feet to march.",
      artIds: ["hands", "feet"],
    },
    word1: {
      wordId: "hands",
      line: "Clap, clap, clap! Coco's hands make a happy sound. She claps a rhythm just for you.",
      prompt: "Can you clap your hands and say hands?",
    },
    storyB: {
      line: "Stomp, stomp, stomp! Her feet march past the sofa and around the table.",
      artIds: ["feet", "head"],
    },
    word2: {
      wordId: "feet",
      line: "One foot goes up, and one foot comes down. Coco's feet are dancing!",
      prompt: "Can you stomp your feet and say feet?",
    },
    open: {
      line: "Coco has a great idea. She wants to make a parade with you! What would you do?",
      prompt: "What would you do in the parade? You can say anything!",
      artIds: ["hands", "feet", "head"],
      opens: [
        "Maybe clap your hands! Maybe jump up high! What a lively idea!",
        "Coco would love to march with you! What fun!",
      ],
      together: "Let's clap our hands and stomp our feet together!",
      model: "What a wonderful parade! Hooray!",
    },
    word3: {
      wordId: "head",
      line: "Coco puts a paper crown on her head. Now she is the queen of the silly parade!",
      prompt: "Can you balance a crown on your head and say head?",
    },
  },

  "bird-fish": {
    storyA: {
      line: "Coco sits beside a quiet pond. A blue bird is singing in the tree above her.",
      artIds: ["bird", "fish"],
    },
    word1: {
      wordId: "bird",
      line: "The bird drops a shiny red berry into the water. Plop! It makes a tiny splash.",
      prompt: "Can you say bird? Say, 'bird, tweet tweet!'",
    },
    storyB: {
      line: "A little fish swims up to look at the berry. Is it a toy or a snack?",
      artIds: ["fish", "bird"],
    },
    word2: {
      wordId: "fish",
      line: "The fish wiggles its tail and takes a tiny nibble. Yum! It likes berries!",
      prompt: "Can you say fish? Say, 'fish, nibble!'",
    },
    open: {
      line: "A yellow duck waddles over to see what all the splashing is about. What will she do?",
      prompt: "What do you think the duck will do? Say anything!",
      artIds: ["bird", "fish", "duck"],
      opens: [
        "Maybe she will jump in the pond! Maybe she will say quack! Let's see!",
        "What a splashy idea! Coco thinks so too!",
      ],
      together: "Maybe she will jump in for a swim! Splash!",
      model: "Let's look and see!",
    },
    word3: {
      wordId: "duck",
      line: "The duck jumps in with a great big splash. Quack, quack! The fish and bird laugh together.",
      prompt: "Can you say duck? Say, 'duck, splash!'",
    },
  },

  "berry-garden": {
    storyA: {
      line: "Coco and her little basket are off to the garden. Rows of green leaves hide a sweet surprise.",
      artIds: ["strawberry", "pear", "apple"],
    },
    word1: {
      wordId: "strawberry",
      line: "Coco lifts a leaf and finds a red strawberry. It looks like a tiny heart.",
      prompt: "Can you say strawberry? Say, 'strawberry, sweet!'",
    },
    storyB: {
      line: "Next, she spots a round pear hanging from a branch. It is too high! What can she do?",
      artIds: ["pear", "strawberry"],
    },
    word2: {
      wordId: "pear",
      line: "A gentle wind shakes the branch. The pear drops into Coco's basket. Plop!",
      prompt: "Can you say pear? Say, 'pear, plop!'",
    },
    open: {
      line: "There is one more tree in the garden. What do you think is growing on it?",
      prompt: "What fruit do you think is on the last tree? Say anything!",
      artIds: ["apple", "pear"],
      opens: [
        "Maybe an apple! Maybe a big red apple! Let's look under the leaves!",
        "What a crunchy guess! Coco hopes so too!",
      ],
      together: "Maybe a crunchy red apple! Let's look under the leaves!",
      model: "Let's look and see together!",
    },
    word3: {
      wordId: "apple",
      line: "Yes! A red apple is hiding behind the leaves. Coco picks it for a crunchy snack.",
      prompt: "Can you say apple? Say, 'apple, crunch!'",
    },
  },

  "pink-mango": {
    storyA: {
      line: "Coco wants to make a colorful smoothie. She finds a ripe yellow mango and a banana.",
      artIds: ["mango", "banana"],
    },
    word1: {
      wordId: "mango",
      line: "First, Coco cuts the mango into little golden pieces. It smells so sweet!",
      prompt: "Can you say mango? Say, 'mango, sweet!'",
    },
    storyB: {
      line: "Then she adds the banana and presses the blender button. Whirr, whirr! What color will it be?",
      artIds: ["banana", "mango"],
    },
    word2: {
      wordId: "pink",
      line: "The smoothie swirls around and turns a beautiful pink! What a pretty surprise!",
      prompt: "Can you say pink? Say, 'pink smoothie!'",
    },
    open: {
      line: "Coco fills two cups. Who do you think she will share the pink smoothie with?",
      prompt: "Who should Coco share the smoothie with? Say anything!",
      artIds: ["mango", "pink", "banana"],
      opens: [
        "Maybe Mom! Maybe a friend! Maybe you! Sharing is lovely!",
        "What a sweet idea! It tastes better when we share!",
      ],
      together: "Maybe Coco will share it with Mom! Slurp!",
      model: "Sharing makes it taste even better!",
    },
    word3: {
      wordId: "banana",
      line: "Coco puts a banana slice on top like a little umbrella. Ta-da! A pink mango smoothie for you!",
      prompt: "Can you say banana? Say, 'banana, slurp!'",
    },
  },

  "clap-jump": {
    storyA: {
      line: "Coco hears a tiny drum going tap, tap, tap. It is coming from the garden.",
      artIds: ["clap", "jump"],
    },
    word1: {
      wordId: "clap",
      line: "Coco peeks outside. A little frog is clapping its front feet to the beat. Clap, clap!",
      prompt: "Can you clap with the frog? Say, 'clap, clap!'",
    },
    storyB: {
      line: "The frog takes a big breath and jumps high into the air. Boing! It lands on a lily pad.",
      artIds: ["jump", "hands"],
    },
    word2: {
      wordId: "jump",
      line: "Now the frog wants Coco to jump too. Can she jump as high as a frog?",
      prompt: "Can you jump up and say jump?",
    },
    open: {
      line: "The frog wants to play a copy game. What do you think Coco should do next?",
      prompt: "What should Coco do next? Say anything!",
      artIds: ["clap", "jump", "hands"],
      opens: [
        "Maybe she should clap again! Maybe she should jump! Let's play!",
        "What a bouncy idea! Coco loves dancing with you!",
      ],
      together: "Maybe Coco should clap her hands! Let's all clap!",
      model: "Let's play along and see!",
    },
    word3: {
      wordId: "hands",
      line: "Coco claps her hands and the frog jumps once more. What a funny, bouncy dance!",
      prompt: "Can you clap your hands and say hands?",
    },
  },

  "baby-brother": {
    storyA: {
      line: "The house is very quiet today. Why is everyone talking in whispers?",
      artIds: ["baby", "brother"],
    },
    word1: {
      wordId: "baby",
      line: "Coco peeks into the nursery. A tiny baby is fast asleep in the cradle.",
      prompt: "Can you whisper baby? Say, 'shh, baby!'",
    },
    storyB: {
      line: "Coco's little brother is showing the baby a toy. But the baby's eyes are still closed.",
      artIds: ["brother", "baby"],
    },
    word2: {
      wordId: "brother",
      line: "Brother tiptoes closer and makes a funny face. The baby's mouth twitches. Is that a smile?",
      prompt: "Can you say brother? Say, 'brother, shh!'",
    },
    open: {
      line: "Grandma comes in with a soft song. What do you think will happen next?",
      prompt: "What do you think the baby will do? Say anything!",
      artIds: ["baby", "brother", "grandma"],
      opens: [
        "Maybe the baby will wake up! Maybe the baby will smile! Let's sing softly!",
        "What a gentle idea! Coco thinks so too!",
      ],
      together: "Maybe the baby will wake up and smile! Let's sing softly!",
      model: "Let's watch and see!",
    },
    word3: {
      wordId: "grandma",
      line: "Grandma sings a lullaby, and the baby opens one sleepy eye. Peek-a-boo!",
      prompt: "Can you say grandma? Say, 'grandma, sing!'",
    },
  },

  "sister-home": {
    storyA: {
      line: "Coco looks out of the window. A familiar car is coming down the street. Who is inside?",
      artIds: ["home", "sister"],
    },
    word1: {
      wordId: "sister",
      line: "It is Coco's big sister! She waves from the car with a big smile.",
      prompt: "Can you wave and say sister?",
    },
    storyB: {
      line: "Sister opens the door and calls, I am home! The house suddenly feels warm and noisy again.",
      artIds: ["home", "sister"],
    },
    word2: {
      wordId: "home",
      line: "Everyone gathers in the living room. Home is where the hugs and stories are.",
      prompt: "Can you say home? Say, 'welcome home!'",
    },
    open: {
      line: "Grandpa has a surprise behind his back. What do you think he is hiding?",
      prompt: "What do you think Grandpa is hiding? Say anything!",
      artIds: ["grandpa", "home", "sister"],
      opens: [
        "Maybe a present! Maybe a storybook! Let's peek behind Grandpa!",
        "What a wonderful surprise! Coco cannot wait to see!",
      ],
      together: "Maybe it is a present for Sister! Let's look!",
      model: "Let's peek behind Grandpa and see!",
    },
    word3: {
      wordId: "grandpa",
      line: "Grandpa reveals a big box of cookies! Everyone cheers. Grandpa, you are the best!",
      prompt: "Can you say grandpa? Say, 'grandpa, cookies!'",
    },
  },

  "rainy-outfit": {
    storyA: {
      line: "Coco peeks out the window. The sky is gray and the garden is getting wet.",
      artIds: ["rainy", "hat", "coat"],
    },
    word1: {
      wordId: "rainy",
      line: "It is a rainy day. Drip, drop, drip, drop! Coco still wants to go for a walk.",
      prompt: "Can you say rainy? Say, 'rainy, drip drop!'",
    },
    storyB: {
      line: "Coco finds her warm coat and pulls it on. But wait—her head is still getting cold!",
      artIds: ["coat", "hat"],
    },
    word2: {
      wordId: "hat",
      line: "Coco puts on a bright hat with a pom-pom. There! Now she is cozy and warm.",
      prompt: "Can you say hat? Say, 'hat, on!'",
    },
    open: {
      line: "Coco is almost ready. What else might she need for a rainy walk?",
      prompt: "What else does Coco need? You can say anything!",
      artIds: ["hat", "coat", "rainy"],
      opens: [
        "Maybe her boots! Maybe an umbrella! Let's check by the door!",
        "What a clever idea! Coco is almost ready!",
      ],
      together: "Maybe her umbrella! Let's find it!",
      model: "Let's check by the door and see!",
    },
    word3: {
      wordId: "coat",
      line: "She zips her coat up to her chin. Ready, set, splash! Coco steps into the rain.",
      prompt: "Can you say coat? Say, 'coat, zip!'",
    },
  },

  "shoes-umbrella": {
    storyA: {
      line: "Drip, drop! The rain is still falling. Coco is going outside to splash in the puddles.",
      artIds: ["rainy", "shoes"],
    },
    word1: {
      wordId: "shoes",
      line: "First, Coco puts on her yellow shoes. Squeak, squeak! They are ready for puddles.",
      prompt: "Can you say shoes? Say, 'shoes, on!'",
    },
    storyB: {
      line: "Then she opens a big umbrella. Whoosh! It blooms above her head like a flower.",
      artIds: ["umbrella", "rainy"],
    },
    word2: {
      wordId: "umbrella",
      line: "The umbrella keeps the rain off Coco's nose. Tap, tap, tap goes the rain on top.",
      prompt: "Can you say umbrella? Say, 'umbrella, up!'",
    },
    open: {
      line: "Coco jumps into a muddy puddle. Splash! What do you think she will do next?",
      prompt: "What will Coco do next? You can say anything!",
      artIds: ["shoes", "umbrella", "rainy"],
      opens: [
        "Maybe she will jump again! Maybe she will laugh! Let's jump along!",
        "What a splashy idea! Coco loves the rain!",
      ],
      together: "Maybe she will jump again! Splash, splash!",
      model: "Let's jump along and see!",
    },
    word3: {
      wordId: "rainy",
      line: "The rainy day turns into a splashing adventure. What a cozy, happy walk!",
      prompt: "Can you say rainy? Say, 'rainy day fun!'",
    },
  },

  "woolly-sheep": {
    storyA: {
      line: "Coco is visiting the meadow. Something soft and white is hiding behind the tall grass.",
      artIds: ["sheep", "cow", "pig"],
    },
    word1: {
      wordId: "sheep",
      line: "It is a sheep with a coat of fluffy wool. Baa, baa! She looks like a walking cloud.",
      prompt: "Can you say sheep? Say, 'sheep, baa!'",
    },
    storyB: {
      line: "The sheep is sad. Her wool is so long that she cannot see her friends clearly.",
      artIds: ["sheep", "cow", "pig"],
    },
    word2: {
      wordId: "cow",
      line: "A friendly cow comes over and licks the sheep's nose. Moo! Don't worry, friend.",
      prompt: "Can you say cow? Say, 'cow, hello!'",
    },
    open: {
      line: "A pig trots up with an idea. What do you think would help the sheep see again?",
      prompt: "What do you think will help the sheep? Say anything!",
      artIds: ["sheep", "cow", "pig"],
      opens: [
        "Maybe a haircut! Maybe a little bow! Let's see what the friends do!",
        "What a kind idea! Coco wants to help too!",
      ],
      together: "Maybe a little haircut! Snip, snip! Let's see!",
      model: "Let's see what the friends do!",
    },
    word3: {
      wordId: "pig",
      line: "The pig brings a pair of shiny scissors. Snip, snip! Now the sheep can see everyone—and she looks so cool!",
      prompt: "Can you say pig? Say, 'pig, thank you!'",
    },
  },

  "cloudy-day": {
    storyA: {
      line: "Coco is playing outside when the sky changes. A big soft cloud floats in front of the sun.",
      artIds: ["cloudy", "sunny"],
    },
    word1: {
      wordId: "cloudy",
      line: "It is cloudy now. The cloud looks like a sleepy elephant.",
      prompt: "Can you say cloudy? Say, 'cloudy sky!'",
    },
    storyB: {
      line: "The cloud moves away and the sun shines again. Coco cheers!",
      artIds: ["sunny", "cloudy"],
    },
    word2: {
      wordId: "sunny",
      line: "It is sunny again! The warm sun tickles Coco's nose.",
      prompt: "Can you say sunny? Say, 'sunny again!'",
    },
    open: {
      line: "The sky is playing a game with Coco. Cloudy, sunny, and then... what do you think comes next?",
      prompt: "What do you think the sky will do next? Say anything!",
      artIds: ["cloudy", "sunny", "rainy"],
      opens: [
        "Maybe rainy! Maybe a rainbow! Let's look up and see!",
        "What a weather-wise guess! Coco cannot wait to find out!",
      ],
      together: "Maybe it will be rainy next! Let's see!",
      model: "Let's look up and find out!",
    },
    word3: {
      wordId: "rainy",
      line: "Pitter-patter! A little rain begins to fall. Coco opens her mouth to catch a drop.",
      prompt: "Can you say rainy? Say, 'rainy, pitter-patter!'",
    },
  },

  "kite-sky": {
    storyA: {
      line: "Coco builds a colorful kite and takes it to the hill. The sky is a wide, clear blue.",
      artIds: ["kite", "blue"],
    },
    word1: {
      wordId: "blue",
      line: "Coco holds the string tight. The blue sky looks big enough for an adventure.",
      prompt: "Can you say blue? Say, 'blue sky!'",
    },
    storyB: {
      line: "A gust of wind lifts the kite high. A little bird flies beside it, curious.",
      artIds: ["kite", "bird"],
    },
    word2: {
      wordId: "kite",
      line: "The kite dances in the wind. The bird tweets and tries to catch its long tail.",
      prompt: "Can you say kite? Say, 'kite, fly high!'",
    },
    open: {
      line: "Oh! The wind stops, and the kite begins to fall. What do you think Coco will do?",
      prompt: "What should Coco do? You can say anything!",
      artIds: ["kite", "bird", "blue"],
      opens: [
        "Maybe run and pull the string! Maybe ask the bird for help! Let's see!",
        "What a helpful idea! Coco will try that!",
      ],
      together: "Maybe Coco should run and pull the string! Let's try!",
      model: "Let's see if Coco can save the kite!",
    },
    word3: {
      wordId: "bird",
      line: "The bird swoops under the kite and gives it a tiny push with its wing. Up it goes again! Hooray!",
      prompt: "Can you say bird? Say, 'bird, thank you!'",
    },
  },

  "windy-day": {
    storyA: {
      line: "Whoosh! Coco's scarf flies off her neck. The wind is playing a trick!",
      artIds: ["windy", "cloudy", "sunny"],
    },
    word1: {
      wordId: "windy",
      line: "It is a windy day. The trees sway and the leaves dance down the street.",
      prompt: "Can you blow like the wind and say windy?",
    },
    storyB: {
      line: "Coco chases her scarf past a sleepy cloud. The cloud huffs and puffs along too.",
      artIds: ["cloudy", "windy"],
    },
    word2: {
      wordId: "cloudy",
      line: "The sky turns cloudy and gray. Where did the sun go?",
      prompt: "Can you say cloudy? Say, 'cloudy sky!'",
    },
    open: {
      line: "The scarf is stuck high in a tree. How can Coco get it back?",
      prompt: "How can Coco get her scarf back? Say anything!",
      artIds: ["windy", "cloudy", "sunny"],
      opens: [
        "Maybe the wind will blow it down! Maybe the sun will help! Let's wait!",
        "What a clever idea! Coco will try that!",
      ],
      together: "Maybe the wind will blow it down! Let's wait and see!",
      model: "Let's watch what happens next!",
    },
    word3: {
      wordId: "sunny",
      line: "The wind blows one more time and drops the scarf right into Coco's hands. Then the sun peeks out! What a sunny ending!",
      prompt: "Can you say sunny? Say, 'sunny day!'",
    },
  },

  "teddy-hug": {
    storyA: {
      line: "Coco is babysitting with her brother and a soft teddy bear. The baby is almost asleep.",
      artIds: ["teddy", "baby", "brother"],
    },
    word1: {
      wordId: "teddy",
      line: "Brother tucks the teddy bear beside the baby. It is soft and warm as a cloud.",
      prompt: "Can you hug your teddy and say teddy?",
    },
    storyB: {
      line: "The baby's eyes open. Oh no! The baby wants to play, not sleep.",
      artIds: ["baby", "brother"],
    },
    word2: {
      wordId: "baby",
      line: "The baby reaches for Coco and makes a happy little sound. Ba-ba!",
      prompt: "Can you wave to the baby? Say, 'hello, baby!'",
    },
    open: {
      line: "Brother has an idea to help the baby fall asleep. What do you think it is?",
      prompt: "What do you think Brother will do? Say anything!",
      artIds: ["teddy", "baby", "brother"],
      opens: [
        "Maybe he will read a story! Maybe he will sing a song! Let's see!",
        "What a sleepy idea! Coco thinks it will work!",
      ],
      together: "Maybe Brother will sing a sleepy song! Let's hum!",
      model: "Let's see if Brother's idea works!",
    },
    word3: {
      wordId: "brother",
      line: "Brother sings softly and rocks the teddy bear. Soon the baby is fast asleep, with a tiny smile.",
      prompt: "Can you whisper brother? Say, 'shh, brother!'",
    },
  },

  "pink-heart": {
    storyA: {
      line: "Coco wants to make a present for Mom. She finds pink paper, scissors, and glue.",
      artIds: ["pink", "heart", "mom"],
    },
    word1: {
      wordId: "pink",
      line: "Coco cuts a piece of pretty pink paper. It is Mom's favorite color.",
      prompt: "Can you say pink? Say, 'pink paper!'",
    },
    storyB: {
      line: "She folds the paper and cuts around the edges. What is she making?",
      artIds: ["heart", "pink"],
    },
    word2: {
      wordId: "heart",
      line: "When she opens the paper, there is a big heart! It is a little crooked, but full of love.",
      prompt: "Can you make a heart with your hands and say heart?",
    },
    open: {
      line: "Coco hides the heart behind her back. Mom walks into the room. What do you think Coco will say?",
      prompt: "What do you think Coco will say to Mom? Say anything!",
      artIds: ["heart", "pink", "mom"],
      opens: [
        "Maybe I love you, Mom! Maybe Surprise! Let's see Mom's face!",
        "What a loving idea! Mom will be so happy!",
      ],
      together: "Maybe Coco will say, I love you, Mom! Let's say it together!",
      model: "Let's see Mom's face!",
    },
    word3: {
      wordId: "mom",
      line: "Coco gives Mom the pink heart. I made this for you! Mom's smile is bigger than the sun.",
      prompt: "Can you say mom? Say, 'mom, I love you!'",
    },
  },

  "counting-three": {
    storyA: {
      line: "Coco is lying on a blanket and counting twinkling stars. One star shines above the tree.",
      artIds: ["one", "star"],
    },
    word1: {
      wordId: "one",
      line: "One little star blinks at Coco. Blink, blink! Hello, number one!",
      prompt: "Can you hold up one finger and say one?",
    },
    storyB: {
      line: "Two stars peek out beside it. They twinkle together like a pair of tiny lanterns.",
      artIds: ["two", "star"],
    },
    word2: {
      wordId: "two",
      line: "One, two! Coco counts them on her fingers. Now she sees a third star hiding behind a cloud.",
      prompt: "Can you count them? Say, 'one, two!'",
    },
    open: {
      line: "The third star is shy. What do you think Coco can do to say hello?",
      prompt: "What should Coco do to say hello to the star? Say anything!",
      artIds: ["three", "star"],
      opens: [
        "Maybe wave! Maybe say, hello, star! Let's wave together!",
        "What a friendly idea! The little star will love it!",
      ],
      together: "Maybe Coco should wave and say, hello, little star!",
      model: "Let's wave to the star together!",
    },
    word3: {
      wordId: "three",
      line: "The third star winks back. One, two, three! Three little stars are smiling at Coco.",
      prompt: "Can you show three fingers and say three?",
    },
  },

  "four-toys": {
    storyA: {
      line: "Coco is having a toy parade. First come a car and a ball.",
      artIds: ["car", "ball"],
    },
    word1: {
      wordId: "car",
      line: "The little car leads the parade. Beep beep! It rolls down the hallway.",
      prompt: "Can you drive like the car? Say, 'car, beep beep!'",
    },
    storyB: {
      line: "The ball bounces behind the car. Boing, boing! It almost bounces out of the door.",
      artIds: ["ball", "car"],
    },
    word2: {
      wordId: "ball",
      line: "Coco catches the ball just in time. Phew! Now who else wants to join the parade?",
      prompt: "Can you catch the ball? Say, 'ball, bounce!'",
    },
    open: {
      line: "Knock, knock! Something is waiting behind the door. What do you think it is?",
      prompt: "Who do you think is at the door? Say anything!",
      artIds: ["four", "car", "ball"],
      opens: [
        "Maybe a teddy bear! Maybe a little robot! Let's open the door!",
        "What a surprising idea! Coco wants to see too!",
      ],
      together: "Maybe it is a teddy bear! Let's open the door!",
      model: "Let's take a peek!",
    },
    word3: {
      wordId: "four",
      line: "Surprise! One teddy brings three friends—now there are four toys in the parade! One, two, three, four!",
      prompt: "Can you count to four? Say, 'one, two, three, four!'",
    },
  },

  "toy-party": {
    storyA: {
      line: "Tonight the toys are having a party at Coco's house. Teddy is in charge of the music.",
      artIds: ["teddy", "kite", "ball"],
    },
    word1: {
      wordId: "teddy",
      line: "Teddy dances with a bouncy ball. Boing! Boing! They make up a silly dance.",
      prompt: "Can you dance with Teddy? Say, 'teddy, dance!'",
    },
    storyB: {
      line: "A colorful kite hangs above the toys like a party flag. It wants to dance too.",
      artIds: ["kite", "ball"],
    },
    word2: {
      wordId: "kite",
      line: "A little breeze lifts the kite up, up, up! The toys cheer and wave their hands.",
      prompt: "Can you say kite? Say, 'kite, fly!'",
    },
    open: {
      line: "At last, Coco brings out a big box. What do you think is inside?",
      prompt: "What do you think is in the box? Say anything!",
      artIds: ["teddy", "kite", "ball"],
      opens: [
        "Maybe a cake! Maybe more toys! Let's open the box together!",
        "What a party-perfect idea! Coco cannot wait to see!",
      ],
      together: "Maybe it is a big birthday cake! Let's open it!",
      model: "Let's open the box together and see!",
    },
    word3: {
      wordId: "ball",
      line: "It is a giant bouncy ball! Everyone bounces and dances until the stars come out.",
      prompt: "Can you say ball? Say, 'ball, bounce!'",
    },
  },
};
