// Hand-drawn windows. Each has its own curtains and its own quiet life inside.
// Which one lights up is random, so the drawing says nothing about a real home.
const INK = "#0b2f2b", LIT = "#ffdd5c", RED = "#e2432a", WHITE = "#fff";
const life = [
  `<path fill="${INK}" d="M30 92c-2-22 6-32 20-32l5-11 7 9 9-8 3 13c7 8 7 20 2 29z"/><path fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round" d="M31 88c-13-3-12-19-3-22"/>`,
  `<path fill="${RED}" d="M38 92l4-22h26l4 22z"/><path fill="${INK}" d="M53 70C35 62 32 45 38 36c9 6 14 16 15 25 1-14 6-26 17-30 5 14-2 31-14 39z"/>`,
  `<path fill="${INK}" d="M52 92V54h6v38z"/><path fill="${RED}" d="M33 56l11-27h22l11 27z"/><path fill="${INK}" d="M36 88h38v5H36z"/>`,
  `<path fill="${INK}" d="M28 93c0-19 9-26 20-28-9-5-12-15-8-24 5-10 22-11 28-1 5 9 1 20-7 25 13 3 21 11 21 28z"/><path fill="${RED}" d="M36 42c4-15 29-17 34 1-10-6-22-6-34-1z"/>`,
  `<path fill="${RED}" d="M26 92V63h12v29z"/><path fill="${INK}" d="M39 92V56h9v36zM62 92l-11-33 9-3 11 33z"/><path fill="${WHITE}" d="M72 92V66h11v26z"/>`,
  `<path fill="${INK}" d="M35 92c0-8 4-11 4-20h30c0 9 4 12 4 20z"/><path fill="none" stroke="${INK}" stroke-width="5" d="M69 76c13-3 13 11 2 11"/><path fill="none" stroke="${RED}" stroke-width="4" stroke-linecap="round" d="M47 64c-6-8 6-10 0-19M60 64c-6-8 6-10 0-19"/>`
];
const drapes = [
  c => `<path fill="${c}" d="M8 8h34c1 24-9 44-34 56zM102 8H76c0 26 8 45 26 53z"/>`,
  c => `<path fill="${c}" d="M8 8h94v23q-8 9-16 0-8 9-16 0-8 9-16 0-8 9-15 0-8 9-16 0-8 9-15 0z"/>`,
  c => `<path fill="${c}" d="M8 8h21c4 30-3 60 1 88H8zM102 8H88c-3 32 3 58-1 88h15z"/>`,
  c => `<path fill="${c}" d="M8 8h94v9H8zM8 21h94v7H8z"/>`
];
const cloth = [RED, WHITE, "#1f7a6d", "#ff8fb0"];
export function windowSvg(on, i) {
  return `<svg viewBox="0 0 110 112" aria-hidden="true"><path fill="${on ? LIT : INK}" d="M7 9 103 6l1 90-97 1z"/>${on ? life[i * 5 % 6] + drapes[i * 3 % 4](cloth[i % 4])
    : `<g opacity=".28">${drapes[i * 3 % 4]("#5fa396")}</g>`}<path fill="${WHITE}" d="M1 96l108-2v11L2 107z"/></svg>`;
}
