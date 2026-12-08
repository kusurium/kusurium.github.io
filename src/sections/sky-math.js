const SYNODIC = 29.530588853;
const EPOCH = Date.UTC(2000, 0, 6, 18, 14);
const names = [
  ['New Moon', '🌑'], ['Waxing Crescent', '🌒'], ['First Quarter', '🌓'], ['Waxing Gibbous', '🌔'],
  ['Full Moon', '🌕'], ['Waning Gibbous', '🌖'], ['Last Quarter', '🌗'], ['Waning Crescent', '🌘'],
];

export function moonPhase(date) {
  const age = (((date - EPOCH) / 864e5) % SYNODIC + SYNODIC) % SYNODIC;
  const frac = age / SYNODIC;
  const illum = (1 - Math.cos(frac * 2 * Math.PI)) / 2;
  const [name, emoji] = names[Math.round(frac * 8) % 8];
  const toFull = ((.5 - frac + 1) % 1) * SYNODIC;
  const toNew = ((1 - frac) % 1) * SYNODIC;
  return {age, frac, illum, name, emoji, toFull, toNew};
}

const signs = [
  ['Capricorn', '♑', 120], ['Aquarius', '♒', 219], ['Pisces', '♓', 321], ['Aries', '♈', 420], ['Taurus', '♉', 521], ['Gemini', '♊', 621],
  ['Cancer', '♋', 723], ['Leo', '♌', 823], ['Virgo', '♍', 923], ['Libra', '♎', 1023], ['Scorpio', '♏', 1122], ['Sagittarius', '♐', 1222], ['Capricorn', '♑', 1232],
];
export const zodiac = signs.slice(0, 12).map(([n, s]) => [n, s]);
export function sunSign(month, day) {
  const k = month * 100 + day;
  return signs.find(([, , end]) => k < end) ?? signs[0];
}
