/**
 * 儿歌分类枚举（0–3 岁英文启蒙）
 */
export const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'abc-numbers', label: 'ABC & Numbers' },
  { id: 'animals', label: 'Animals' },
  { id: 'body-actions', label: 'Body & Actions' },
  { id: 'colors-shapes', label: 'Colors & Shapes' },
  { id: 'bedtime', label: 'Bedtime & Lullabies' },
  { id: 'greetings', label: 'Greetings & Daily' },
]

/**
 * 儿歌列表：id, title, category, lyrics, imageUrl
 * 配图使用 picsum 占位（seed=id 保证稳定），可替换为 public/images/ 下的本地图
 */
export const SONGS = [
  {
    id: 'twinkle',
    title: 'Twinkle Twinkle Little Star',
    category: 'bedtime',
    lyrics: `Twinkle, twinkle, little star,
How I wonder what you are!
Up above the world so high,
Like a diamond in the sky.
Twinkle, twinkle, little star,
How I wonder what you are!`,
    imageUrl: 'https://picsum.photos/seed/twinkle/400/300',
    order: 1,
  },
  {
    id: 'abc',
    title: 'ABC Song',
    category: 'abc-numbers',
    lyrics: `A B C D E F G,
H I J K L M N O P,
Q R S T U V,
W X Y and Z.
Now I know my ABCs,
Next time won't you sing with me?`,
    imageUrl: 'https://picsum.photos/seed/abc/400/300',
    order: 2,
  },
  {
    id: 'one-two',
    title: 'One Two Buckle My Shoe',
    category: 'abc-numbers',
    lyrics: `One, two, buckle my shoe.
Three, four, open the door.
Five, six, pick up sticks.
Seven, eight, lay them straight.
Nine, ten, do it again!`,
    imageUrl: 'https://picsum.photos/seed/onetwo/400/300',
    order: 3,
  },
  {
    id: 'old-macdonald',
    title: 'Old MacDonald Had a Farm',
    category: 'animals',
    lyrics: `Old MacDonald had a farm, E-I-E-I-O.
And on his farm he had a cow, E-I-E-I-O.
With a moo moo here and a moo moo there,
Here a moo, there a moo, everywhere a moo moo.
Old MacDonald had a farm, E-I-E-I-O.`,
    imageUrl: 'https://picsum.photos/seed/oldmacdonald/400/300',
    order: 4,
  },
  {
    id: 'baa-baa',
    title: 'Baa Baa Black Sheep',
    category: 'animals',
    lyrics: `Baa, baa, black sheep, have you any wool?
Yes sir, yes sir, three bags full.
One for the master, one for the dame,
And one for the little boy who lives down the lane.
Baa, baa, black sheep, have you any wool?
Yes sir, yes sir, three bags full.`,
    imageUrl: 'https://picsum.photos/seed/baabaa/400/300',
    order: 5,
  },
  {
    id: 'head-shoulders',
    title: 'Head, Shoulders, Knees and Toes',
    category: 'body-actions',
    lyrics: `Head, shoulders, knees and toes, knees and toes.
Head, shoulders, knees and toes, knees and toes.
And eyes and ears and mouth and nose.
Head, shoulders, knees and toes, knees and toes.`,
    imageUrl: 'https://picsum.photos/seed/headshoulders/400/300',
    order: 6,
  },
  {
    id: 'rainbow',
    title: 'Rainbow Colors Song',
    category: 'colors-shapes',
    lyrics: `Red and orange, green and blue,
Shiny yellow, purple too.
All the colors that we know,
Live up in the rainbow.
Red and orange, green and blue,
Shiny yellow, purple too.`,
    imageUrl: 'https://picsum.photos/seed/rainbow/400/300',
    order: 7,
  },
  {
    id: 'hello',
    title: 'Hello Song',
    category: 'greetings',
    lyrics: `Hello, hello, how are you?
Hello, hello, how are you?
I'm good! I'm great! I'm wonderful!
Hello, hello, how are you?`,
    imageUrl: 'https://picsum.photos/seed/hello/400/300',
    order: 8,
  },
  {
    id: 'rockabye',
    title: 'Rock-a-bye Baby',
    category: 'bedtime',
    lyrics: `Rock-a-bye baby, on the treetop,
When the wind blows, the cradle will rock.
When the bough breaks, the cradle will fall,
And down will come baby, cradle and all.`,
    imageUrl: 'https://picsum.photos/seed/rockabye/400/300',
    order: 9,
  },
  {
    id: 'good-morning',
    title: 'Good Morning',
    category: 'greetings',
    lyrics: `Good morning, good morning,
Good morning to you.
Good morning, good morning,
I'm glad to see you.`,
    imageUrl: 'https://picsum.photos/seed/goodmorning/400/300',
    order: 10,
  },
]
