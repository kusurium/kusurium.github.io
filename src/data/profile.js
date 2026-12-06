import portrait from '../assets/portrait.webp';
import divider from '../assets/divider.webp';
import eira from '../assets/art-eira.webp';
import lucy from '../assets/art-lucy.webp';
import saturn from '../assets/art-saturn.webp';
import shark from '../assets/art-shark.webp';
import vanilla from '../assets/vanilla-sticker.webp';
import vanillaNap from '../assets/vanilla-nap.webp';

export const siteName = 'Vanilla';
export const siteWordmark = '✧⊹˚🍨🍮✃⎧ᝰᥲꪀɪ፝֟ɪℓ𑄝੭⎭✔🍦🍰˚⊹✧';

export const profile = {
  name: 'Mabel ou Bel', display: 'Mabel', greetingName: 'Mabel', alias: 'vanilla-phu', role: 'Artist / Programmer',
  intro: 'I’m Mabel (Bel works too), the artist and programmer behind this little café. I make things for the web, get attached to fictional characters, and like my sandbox games just a little chaotic.',
  quote: 'Welcome to my little corner of the internet!', portrait, divider,
  status: { mood: '', listening: '', playing: '' },
  links: { GitHub: 'https://github.com/vanilla-phu', TikTok: 'https://www.tiktok.com/@kusurium', Roblox: 'https://www.roblox.com/users/9222110516/profile', Instagram: 'https://www.instagram.com/kusurium/' },
  repository: 'https://github.com/vanilla-phu/vanilla-phu.github.io',
};
export const groups = [
  ['The Front Room', [['home','Home','⌂'],['about','About Me','♡'],['personality','Personality','✿'],['interests','My Interests','✦']]],
  ['The Archive', [['anime','Anime','☆'],['gaming','Gaming','♟'],['technology','Technology','⌘'],['art','Art & Creativity','✎'],['music','Music','♫'],['favorites','Favorites','♥'],['collections','Collections','❋']]],
  ['The Studio', [['identity','Digital Identity','୨୧'],['projects','Creative Projects','✦'],['journal','Journal','✎'],['friends','Friends','♡'],['mei','Mei’s Orbit','✩'],['facts','Fun Facts','✧'],['bedroom','Digital Bedroom','☾']]],
  ['The Café', [['cafe','Cat Café','♨'],['gallery','Gallery','▧'],['guestbook','Guestbook','✉'],['credits','Credits','✿']]],
];
export const pages = groups.flatMap(([group, items]) => items.map(([id,title,icon]) => ({group,id,title,icon})));
export const personality = {
  traits: [['Playful & silly','Unexpected jokes, funny games, and a soft spot for the absurd.'],['Curious & creative','Drawing, tinkering, and making digital spaces feel like mine.'],['Affectionate','I get attached to the people and things I really care about.'],['A little absent-minded','Occasionally lazy, occasionally unintentionally funny; not a corporate character sheet.']],
  meters: [['Creativity',5],['Curiosity',5],['Humor',4],['Gaming enthusiasm',4],['Chaotic energy',4],['Affection',5],['Sleepiness',3]],
};
export const interests = [
  ['anime','✧','Character Library','From Vanilla’s quiet wit to Osaka’s daydreams and Maomao’s deductions.'],
  ['gaming','♟','Sandbox Shelf','Creative building, avatar customization, and multiplayer mishaps.'],
  ['art','✎','The Drawing Table','Expressive characters, fluffy hair, and sketches from the archive.'],
  ['technology','⌘','The Workbench','Frontend, Linux themes, and little software experiments.'],
  ['identity','୨୧','Identity Lab','Readable Unicode, profile details, and digital dress-up.'],
  ['music','♫','Listening Alcove','Anime soundtracks, vocal synth, and shelves ready for new discoveries.'],
];
export const characters = [
  {title:'Vanilla', series:'Nekopara', category:'Slice of life', icon:'୨୧', image:vanilla, archetype:'The quiet catgirl', description:'Vanilla is Chocola’s twin and one of the catgirls at La Soleil, the pâtisserie in Nekopara.', personality:'Reserved, observant, and dryly funny.', note:'Silver hair, little blue bows, and a sleepy expression set the mood for this café.', tags:['cats','pâtisserie','visual novel']},
  {title:'Osaka', series:'Azumanga Daioh', category:'Slice of life', icon:'☁', archetype:'The daydreamer', description:'Ayumu Kasuga, nicknamed Osaka, approaches school life with an unhurried, wonderfully sideways train of thought.', personality:'Quiet, dreamy, and unpredictable in conversation.', note:'An example of comedy that works because the rhythm is just a little off.', tags:['deadpan','school comedy']},
  {title:'Frieren', series:'Frieren: Beyond Journey’s End', category:'Fantasy', icon:'✦', archetype:'The long-lived mage', description:'An elf mage retraces the world after her old party’s adventure, learning what human time and relationships mean.', personality:'Reserved, patient, and quietly fascinated by magic.', note:'Her small, ordinary gestures carry a lot of weight against the scale of her lifetime.', tags:['magic','slow-burn','adventure']},
  {title:'Power', series:'Chainsaw Man', category:'Action', icon:'♦', archetype:'The chaotic wildcard', description:'The Blood Fiend joins Public Safety and brings outrageous confidence to almost every room.', personality:'Loud, impulsive, boastful, and deeply attached to her cat.', note:'Sharp horns and big expressions make her chaos readable before she even speaks.', tags:['supernatural','comedy','cats']},
  {title:'Maomao', series:'The Apothecary Diaries', category:'Mystery', icon:'❋', archetype:'The reluctant detective', description:'An apothecary uses observation and medical knowledge to untangle mysteries in the imperial rear palace.', personality:'Dry, practical, and intensely curious when a case catches her attention.', note:'The contrast between her deadpan exterior and sudden enthusiasm is a character-design delight.', tags:['historical','deduction','court intrigue']},
  {title:'Hitori Gotoh', series:'Bocchi the Rock!', category:'Slice of life', icon:'♫', archetype:'The anxious virtuoso', description:'A skilled guitarist joins Kessoku Band and tries to share the music she practiced in isolation.', personality:'Socially anxious, imaginative, and dedicated to her craft.', note:'Visual gags turn private anxiety into absurd, expressive little worlds.', tags:['music','school comedy','band']},
];
export const games = [
  {title:'Roblox', category:'Customization', icon:'♢', description:'A platform for user-built worlds, from dress-up and building to multiplayer oddities.', note:'Avatar styling and discovering strange things to try with friends are the archive’s focus.', tags:['multiplayer','avatars','creative'], url:'https://www.roblox.com/'},
  {title:'Minecraft', category:'Sandbox', icon:'▧', description:'A block-based sandbox for building, exploring, and making your own objectives.', note:'A natural place for creative building, cooperative play, and changing the look of a world.', tags:['building','multiplayer'], url:'https://www.minecraft.net/'},
  {title:'Garry’s Mod', category:'Sandbox', icon:'⚙', description:'A physics sandbox with community-made modes, maps, and props.', note:'The fun of a setup that can fall apart in a completely different way every time.', tags:['physics','multiplayer','mods'], url:'https://gmod.facepunch.com/'},
  {title:'Human: Fall Flat', category:'Co-op', icon:'♡', description:'Wobbly physics puzzles that let you climb, grab, and improvise your way through levels.', note:'A good match for playing with friends and laughing at accidental solutions.', tags:['physics','multiplayer','puzzles'], url:'https://www.humanfallflat.com/'},
];
export const technology = {
  'Programming': [['HTML / CSS / JavaScript','Small, expressive frontend interfaces: character cards, decorative navigation, and useful behavior without burying the content.'],['Open source & learning','Explore how small web tools are made. Possible next experiments: better keyboard navigation, CSS scenes, and reusable theme tokens.']],
  'Linux': [['Desktop & browser','Themes, icons, type, wallpaper, desktop environments, and browser customization.'],['Shell & terminal','Terminal aesthetics and shell customization as part of making a software workspace personal.']],
  'Software': [['Creative desk','Drawing, image editing, communication tools, browsers, and customization utilities.'],['Developer desk','Frontend tooling and the everyday loop of trying, adjusting, and testing.']],
  'AI & creative tech': [['SillyTavern','Roleplay interfaces, character cards, lorebooks, prompt experiments, extensions, and themes.'],['Creative workflows','Image-generation and editing experiments, reference gathering, and iteration on visual consistency.']],
};
export const gallery = [
  {title:'Eira Lugn Bernadotte',category:'Art', image:eira, alt:'Elf with red glasses and a corset', note:'Marker and pen drawing from the original site’s sketch archive.'},
  {title:'Hammerhead shark girl',category:'Art', image:shark, alt:'A girl upside down with a hammerhead shark tail', note:'An upside-down character pose with a huge hammerhead tail.'},
  {title:'Saturn the beekeeper',category:'Art', image:saturn, alt:'A beekeeper in green with a cat-eared hat', note:'A green-suited beekeeper and tiny bees.'},
  {title:'Lucy',category:'Art', image:lucy, alt:'Lucy character illustration', note:'“Por la… CUCHA!” — from the original sketch archive.'},
  {title:'Café profile portrait',category:'Characters', image:portrait, alt:'Vanilla with pale hair, blue eyes, and blue ribbons', note:'Vanilla from Nekopara; supplied profile image, not original portfolio art.'},
  {title:'Café divider reference',category:'Aesthetic references', image:divider, alt:'Seven chibi catgirls in a row', note:'Still from the supplied Nekopara divider reference.'},
  {title:'Vanilla’s afternoon nap',category:'Characters', image:vanillaNap, alt:'A sleepy chibi Vanilla sitting with her eyes closed', note:'A supplied Nekopara reference, separate from the original sketch archive.'},
];
export const collections = [
  ['✎','Sketch Archive','The four drawings brought over from the previous site.','gallery'],
  ['❋','Character References','Study expression, silhouette, hair, and accessories through character files.','anime'],
  ['୨୧','Typography & Icons','Rounded lettering, Japanese subtitles, Unicode bows, and tiny sign marks.','identity'],
  ['▧','Walls & Themes','Wallpaper, color, browser and desktop theme ideas; no personal wallpaper files on display yet.','technology'],
  ['♡','Site Inspiration','Pastel scrapbook references and vintage personal-web patterns.','credits'],
  ['✦','Creative Keepsakes','Interfaces actually built for this site, from the menu to the bedroom.','projects'],
];
export const favorites = [
  ...characters.map(({title,note}) => ({title,category:'Characters',note})),
  ...games.map(({title,note}) => ({title,category:'Games',note})),
  ...[
    ['Anime character design','Visual styles','Expressive faces, distinctive hair and fluffy silhouettes, consistent shading.'],
    ['Pastel personal websites','Websites','Kawaii, Japanese-inspired web spaces with personality.'],
    ['Profile customization','Activities','Avatars, banners, wallpapers, custom names and statuses.'],
    ['Readable decorative Unicode','Typography','Characters and accents that still look like letters.'],
    ['Rounded lettering','Fonts','Soft, friendly type used throughout this café.'],
    ['Open-source experimentation','Software','Linux, creative coding, frontend tools, and making interfaces feel personal.'],
    ['SillyTavern','Creative tools','Character creation, lorebooks, styles and roleplay interfaces.'],
    ['Absurd humor','Internet culture','Funny moments and entertaining oddities, without ranking particular memes.'],
    ['Digital art','Hobbies','Illustration, character design, and editing.'],
  ].map(([title,category,note])=>({title,category,note})),
];
export const projects = [
  [siteName,'Website','Built in this redesign','React · Vite · CSS','A static personal world with a visual novel archive, gallery, and local café interactions.','home'],
  ['Digital Bedroom','UI experiment','Built in this redesign','CSS · React','A small illustrated room, with objects that open chapters of the site.','bedroom'],
  ['Identity Label Lab','Creative tool','Built in this redesign','Unicode · Clipboard','Copy and remix readable labels without pretending they’re a universal font.','identity'],
  ['The Sketch Archive','Art archive','Carried forward','Illustration · WebP','Four drawings preserved from the earlier site.','gallery'],
  ['Browser & desktop theme ideas','Theme concepts','Idea shelf','CSS · Linux','An idea board for pastel browser accents and icon sets, not a released theme.','technology'],
];
export const journal = [
  ['Website update','Opening issue','The café redesign','The old terminal layout was backed up. This edition introduces the café entrance, searchable archives, guestbook demo, and digital bedroom.'],
  ['Creative note','Design notebook','Soft without being all pink','Use vanilla paper, blueberry borders, strawberry icing accents, and warm cocoa text. Let small polka dots and stitch details do some of the decorating.'],
  ['Future idea','Idea shelf','Small things to try next','Possible next additions: a new sketch, another set of Unicode labels, or a seasonal menu. This is an idea list, not a record of personal milestones.'],
];
export const facts = [
  'Vanilla’s café brings my art and programming together in one place.',
  'I like Unicode decorations that still look like actual letters.',
  'My game shelf has both creative sandboxes and wobbly multiplayer chaos.',
  'Fluffy hair, good linework, and expressive faces are things I look for in art.',
  'I can be unintentionally funny and occasionally absent-minded.',
  'Frontend code, drawing, and digital dress-up all live on the same interests shelf.',
];
export const music = { tracks: [], moods: [['Focus','Instrumentals and gentle soundtrack cues.'],['Daydream','Soft soundscapes and vocal-synth textures.'],['Playful','Livelier arrangements for a more chaotic mood.']], shelves: ['Anime soundtracks','Vocal synth','Mood playlists','New discoveries'] };
export const menu = [
  ['Vanilla Pudding','Dessert','🍮','Vanilla custard with a glossy caramel top.'],['Honey Waffles','Dessert','🍯','Buttermilk waffles with honey and a pat of butter.'],['Vanilla Macaron','Dessert','🎀','Two crisp vanilla shells with a soft cream center.'],['Cloud Cheesecake','Dessert','🍰','An airy slice of Japanese-style cheesecake.'],['Strawberry Milk','Drink','🥛','Pink milk with a swirl of strawberry.'],['Vanilla Parfait','Dessert','🍨','Vanilla cream, crisp wafers, and a tiny ribbon pick.'],['Chocolate Pancakes','Dessert','🥞','A cocoa stack with a glossy chocolate drizzle.'],['Matcha Latte','Drink','🍵','Earthy green tea with a soft cloud of milk.'],
];
export const welcomes = ['Irasshaimase! The window seat is yours. ♡','Welcome in! Mind the little paw prints by the counter.','A table for one, and an imaginary cake for two?','Come in, take a breath, and pick something sweet.'];
export const room = [
  ['window','✧','Window','A pastel view, purely imagined. Go downstairs for the café.','cafe'],['poster','☆','Anime poster','A little corner for character studies and expressive designs.','anime'],['photo','▧','Photo wall','Browse drawings and visual references in the gallery.','gallery'],['desk','⌘','Computer desk','Frontend code, Linux themes, and little experiments.','technology'],['books','▤','Game shelf','Head to the archive for sandboxes and co-op games.','gaming'],['bed','☾','Diary on the bed','Open design notes and future project ideas.','journal'],['record','♫','Record player','Visit the music room; this prop doesn’t play audio.','music'],
];
export const friends = [];
export const labels = ['୨୧ 𝘤at café 🐾','꒰ა choco ໒꒱ 🍫','˚₊‧ sweet shelf 🍰','✿ 𝘩oney notes 🍯','ฅ^•ﻌ•^ฅ mabel','⋆｡˚ 𝘬usurium ♡'];
