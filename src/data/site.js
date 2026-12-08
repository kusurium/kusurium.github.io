import portrait from '../assets/portrait.webp';
import eira from '../assets/art-eira.webp';
import lucy from '../assets/art-lucy.webp';
import saturn from '../assets/art-saturn.webp';
import shark from '../assets/art-shark.webp';

const refs = import.meta.glob('../assets/ref/*.webp', {eager: true, import: 'default'});
export const ref = name => refs[`../assets/ref/${name}.webp`];

export const siteName = 'Vanilla';
export const host = 'abyss';
export const portraitImage = portrait;

export const links = [
  {id: 'discord', label: 'Discord', handle: 'vanilla.phu', copy: true, glyph: 'star', note: 'add me, say hi'},
  {id: 'tiktok', label: 'TikTok', handle: '@kusurium', href: 'https://www.tiktok.com/@kusurium', glyph: 'jelly', note: 'edits, sfx & vfx'},
  {id: 'instagram', label: 'Instagram', handle: '@kusurium', href: 'https://www.instagram.com/kusurium/', glyph: 'fish', note: 'little snapshots'},
  {id: 'janitor', label: 'Janitor AI', handle: 'kusurium', copy: true, glyph: 'moon', note: 'bots & stories'},
  {id: 'github', label: 'GitHub', handle: 'vanilla-phu', href: 'https://github.com/vanilla-phu', glyph: 'block', note: 'code & dotfiles'},
  {id: 'roblox', label: 'Roblox', handle: 'avatar closet', href: 'https://www.roblox.com/users/9222110516/profile', glyph: 'angler', note: 'outfits & chaos'},
];

export const groups = [
  ['boot', 'sys'],
  ['likes', 'me'],
  ['worlds', 'sea+sky'],
  ['friends', 'net'],
];

export const pages = [
  {id: 'home', group: 'boot', title: 'Home', path: '~', glyph: 'moon', blurb: 'The landing dock.'},
  {id: 'about', group: 'boot', title: 'Whoami', path: '~/whoami', glyph: 'star', blurb: 'Who is typing on the other side.'},
  {id: 'terminal', group: 'boot', title: 'Terminal', path: '~/tty', glyph: 'block', blurb: 'A real little shell. Type help.'},
  {id: 'likes', group: 'likes', title: 'Likes', path: '~/likes', glyph: 'cup', blurb: 'Code, UI, games, caffeine and sweets.'},
  {id: 'games', group: 'likes', title: 'Games', path: '~/games', glyph: 'block', blurb: 'FPS, sandboxes and drawing games.'},
  {id: 'hobbies', group: 'likes', title: 'Hobbies', path: '~/hobbies', glyph: 'flower', blurb: 'Things I do with my hands and my free time.'},
  {id: 'ocean', group: 'worlds', title: 'Ocean', path: '~/ocean', glyph: 'angler', blurb: 'A dive from the surface to the trench.'},
  {id: 'sky', group: 'worlds', title: 'Sky', path: '~/sky', glyph: 'neptune', blurb: 'The moon, Neptune, the sun and the stars.'},
  {id: 'gallery', group: 'worlds', title: 'Gallery', path: '~/gallery', glyph: 'fish', blurb: 'My drawings and my moodboard.'},
  {id: 'links', group: 'friends', title: 'Links', path: '~/links', glyph: 'jelly', blurb: 'Where to find me.'},
  {id: 'mei', group: 'friends', title: 'Mei’s Orbit', path: '~/mei', glyph: 'sun', blurb: 'A little window into the cosmos.'},
  {id: 'guestbook', group: 'friends', title: 'Guestbook', path: '~/guestbook', glyph: 'pill', blurb: 'Leave a message in a bottle.'},
];

export const secret = {id: 'yuri', group: 'secret', title: 'Secret Lily Garden', path: '~/.lily', glyph: 'flower', blurb: 'Shh… you found the hidden garden.'};

export const legacy = {
  agent: 'about', city: 'home', archive: 'gallery', signal: 'links', stats: 'about', skills: 'likes', equipment: 'likes',
  commissions: 'gallery', discs: 'hobbies', gadgets: 'hobbies', stickers: 'gallery', system: 'terminal',
  personality: 'about', interests: 'likes', anime: 'gallery', gaming: 'games', technology: 'hobbies', art: 'gallery',
  music: 'hobbies', favorites: 'likes', collections: 'gallery', identity: 'links', projects: 'terminal', friends: 'mei',
  facts: 'about', cafe: 'likes', bedroom: 'home', whoami: 'about', tty: 'terminal',
};

export const whoami = {
  name: siteName,
  handle: 'vanilla-phu',
  age: 19,
  status: 'taken ♡',
  role: 'medicine student · coder · designer',
  goal: 'become a famous coder… or a famous doctor (whichever wins first)',
  bio: `Hi, I’m ${siteName}. I study medicine, write code at 3 a.m., rice my terminal until it’s prettier than it needs to be, and spend way too much time thinking about the deep ocean and the moon.`,
};

export const fetch = [
  ['user', 'vanilla@abyss'],
  ['age', '19'],
  ['status', 'taken ♡'],
  ['studies', 'medicine'],
  ['goal', 'famous coder || doctor'],
  ['shell', 'zsh + a very pretty prompt'],
  ['font', 'JetBrains Mono'],
  ['theme', 'deep sea / moonlight'],
  ['fuel', 'caffeine'],
  ['planet', 'neptune'],
];

export const lifeLog = [
  {glyph: 'pill', title: 'Medicine student', text: 'Anatomy flashcards by day, code by night. Med school taught me patience; debugging taught me humility.'},
  {glyph: 'block', title: 'Future: coder or doctor', text: 'The dream is to become famous at one of them. Maybe both. A doctor who ships side projects sounds fine to me.'},
  {glyph: 'star', title: 'Saving up', text: 'Putting money aside little by little, for a better setup, trips, and the future me.'},
  {glyph: 'sun', title: 'Gym', text: 'I go to the gym. Leg day is negotiable, the post-gym snack is not.'},
  {glyph: 'moon', title: 'Nineteen', text: 'Nineteen years old and still figuring things out at my own pace.'},
  {glyph: 'flower', title: 'Taken', text: 'Happily dating. Yes, I’m very soft about it.'},
];

export const traits = [
  ['curiosity', 96], ['creativity', 92], ['caffeine dependency', 88], ['night owl', 84], ['ocean obsession', 100], ['patience (med school)', 71], ['patience (css)', 18],
];

export const moreAbout = [
  ['favorite color', 'every shade of blue, especially #0b2a6b'],
  ['favorite time', 'past midnight, when the code finally works'],
  ['comfort food', 'chocolate donuts and vanilla ice cream'],
  ['dream place', 'a glass room at the bottom of the sea'],
  ['spirit planet', 'Neptune: cold, blue and far away'],
  ['when out of caffeine', 'sleeps. anywhere. immediately.'],
  ['will talk for hours about', 'anglerfish, moon phases, and dotfiles'],
  ['currently', 'studying, saving, designing this site'],
];

export const likes = [
  {glyph: 'block', title: 'Coding', tag: 'dev', text: 'Frontend, little tools, shell scripts and over-engineered personal websites like this one.', meter: 95},
  {glyph: 'star', title: 'UI design', tag: 'design', text: 'Glassy dashboards, pixel frames, dark-blue palettes and spacing that feels just right.', meter: 92},
  {glyph: 'angler', title: 'Gaming', tag: 'play', text: 'Shooters, blocky sandboxes and drawing games with friends.', meter: 85},
  {glyph: 'cup', title: 'Caffeine', tag: 'fuel', text: 'Coffee, energy drinks, anything. It’s not a habit, it’s a power source.', meter: 99},
];

export const sweets = [
  {img: 'cake', title: 'Cake', emoji: '🍰', text: 'Vanilla sponge or chocolate layers, both win.'},
  {img: 'sundae', title: 'Ice cream', emoji: '🍦', text: 'A vanilla cone is a perfect object.'},
  {img: 'donut', title: 'Chocolate donuts', emoji: '🍩', text: 'Chocolate glaze, please. Sprinkles optional.'},
  {img: 'cake-slice', title: 'Vanilla × chocolate', emoji: '🍫', text: 'The two flavours I’d choose forever.'},
];

export const games = [
  {genre: 'FPS', glyph: 'star', title: 'Shooters', text: 'Fast aim, clutch rounds, and yelling at my teammates (lovingly).', tags: ['aim', 'clutch', 'ranked pain']},
  {genre: 'Sandbox', glyph: 'block', title: 'Minecraft-likes', text: 'Building, mining, cozy bases by the ocean and redstone that almost works.', tags: ['building', 'survival', 'ocean bases']},
  {genre: 'Drawing', glyph: 'flower', title: 'Drawing games', text: 'Guess-the-doodle, gartic-style chaos, and terrible drawings on purpose.', tags: ['doodles', 'friends', 'chaos']},
];

export const hobbies = [
  {glyph: 'fish', title: 'Ocean & fish', text: 'Deep-sea creatures, aquariums, documentaries. The weirder the fish, the better.'},
  {glyph: 'block', title: 'Terminal ricing', text: 'Coding and designing my terminal: prompts, colour schemes, fonts and fetch scripts.'},
  {glyph: 'flower', title: 'Gardening', text: 'Small pots, slow growth, and talking to my plants when nobody is looking.'},
  {glyph: 'moon', title: 'Writing & poetry', text: 'Short poems, late-night notes and stories that never leave my drafts folder.'},
  {glyph: 'jelly', title: 'SFX & VFX', text: 'Sound effects, glows, glitches and edits. Making things feel alive.'},
];

export const poems = [
  ['the moon keeps the tide', 'the way i keep your name:', 'softly, every night,', 'pulling it back to the shore.'],
  ['neptune is far, and so cold,', 'but it is still blue,', 'and i think that counts', 'as being warm in its own way.'],
  ['down where light forgets to go', 'a small fish carries its own lamp.', 'i want to be like that:', 'bright where nobody asked me to be.'],
  ['coffee at 2 a.m.,', 'one more bug, one more line,', 'the terminal blinks', 'like it’s waiting for me too.'],
];

export const oceanZones = [
  {depth: 0, name: 'Sunlight zone', range: '0–200 m', glyph: 'sun', life: 'Turtles, tuna and plankton. The sea is still warm and bright here.'},
  {depth: 200, name: 'Twilight zone', range: '200–1,000 m', glyph: 'jelly', life: 'Jellyfish, lanternfish and squid. Light fades to a deep blue.'},
  {depth: 1000, name: 'Midnight zone', range: '1,000–4,000 m', glyph: 'angler', life: 'Anglerfish hunt with glowing lures. No sunlight reaches this far.'},
  {depth: 4000, name: 'Abyssal zone', range: '4,000–6,000 m', glyph: 'fish', life: 'Near-freezing water, crushing pressure, ghostly fish.'},
  {depth: 6000, name: 'Hadal zone', range: '6,000–11,000 m', glyph: 'star', life: 'The ocean trenches. Snailfish live where almost nothing else can.'},
];

export const creatures = [
  ['Anglerfish', 'Carries its own light on a little fishing rod.'],
  ['Barreleye', 'Its head is see-through. Its eyes look up through it.'],
  ['Vampire squid', 'Not a vampire, not a squid. Glows when scared.'],
  ['Dumbo octopus', 'Flaps ear-like fins like a tiny elephant.'],
  ['Gulper eel', 'Mostly mouth. Respect.'],
  ['Snailfish', 'Lives deeper than any other known fish.'],
];

export const skyBodies = [
  {glyph: 'moon', name: 'The Moon', kicker: 'my favourite', facts: ['Always shows us the same face', 'Pulls the tides of every ocean', 'Drifts ~3.8 cm farther every year']},
  {glyph: 'neptune', name: 'Neptune', kicker: 'spirit planet', facts: ['Fastest winds in the solar system', 'One year there lasts 165 Earth years', 'Named after the god of the sea']},
  {glyph: 'sun', name: 'The Sun', kicker: 'our star', facts: ['Light takes ~8 minutes to reach us', 'Holds 99.8% of the solar system’s mass', 'Makes the sunlight zone possible']},
  {glyph: 'star', name: 'The stars', kicker: 'for wishing', facts: ['Most of them are older than the Earth', 'Constellations name the zodiac', 'Every one is somebody’s sun']},
];

export const drawings = [
  {image: eira, title: 'Eira Lugn Bernadotte', alt: 'Elf with red glasses and a corset', note: 'Marker and pen.'},
  {image: shark, title: 'Hammerhead shark girl', alt: 'A girl upside down with a hammerhead shark tail', note: 'An upside-down pose with a huge hammerhead tail.'},
  {image: saturn, title: 'Saturn the beekeeper', alt: 'A beekeeper in green with a cat-eared hat', note: 'A green-suited beekeeper and tiny bees.'},
  {image: lucy, title: 'Lucy', alt: 'Lucy character illustration', note: '“Por la… CUCHA!”'},
];

export const moodboard = {
  'deep sea': ['deep-sea', 'pixel-fish', 'fish-circle', 'blue-eye', 'lotus', 'pixel-star'],
  'night sky': ['galaxy', 'meteors', 'moon-emblem', 'star-banner', 'star-frame', 'snow-banner'],
  'blue things': ['blue-cards', 'blue-roses', 'cathedral', 'harp', 'lantern', 'furina-hat', 'ink-landscape', 'white-flowers', 'med-pattern', 'cinnamoroll'],
  'ui & code': ['dashboard', 'cursor-frame', 'water-button', 'pfp-glitch', 'deepseek'],
  'miku': ['miku-1', 'miku-2', 'miku-3', 'miku-4', 'miku-5', 'miku-6', 'miku-7', 'miku-8', 'miku-9', 'miku-10', 'miku-11', 'miku-12', 'miku-13', 'miku-14', 'miku-15'],
  'pfps': ['pfp-1', 'pfp-2', 'pfp-3', 'pfp-4', 'pfp-5', 'pfp-6', 'pfp-7'],
};

export const ticker = ['now: studying anatomy', 'caffeine: low', 'listening: ocean waves', 'moon: see ~/sky', 'building: this site', 'mood: deep blue', 'saving: ◼◼◼◻◻', 'gym: tomorrow (probably)'];

export const fortunes = [
  'A small fish with its own light is never lost in the dark.',
  'Your next bug is a missing semicolon. It is always a missing semicolon.',
  'Drink water. Then drink coffee.',
  'The moon is watching your commit history.',
  'Neptune says: stay cold, stay blue, stay far from drama.',
  'Today is a good day to rice your terminal.',
  'Somewhere at 8,000 m, a snailfish is proud of you.',
];
