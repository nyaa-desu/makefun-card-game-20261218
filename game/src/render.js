// render.js — card faces, medallions and shared screen fragments (pure HTML strings).
import { HOUSES, COURTS, RIVALS, isCourt } from './data.js';

export const houseOf = (card) => HOUSES.find((h) => h.id === card.suit);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// One readable playing card: rank + suit glyph in the corner, big suit pip,
// and for the sixteen courts the character's name along the foot.
export function cardHtml(card, opts = {}) {
  const house = houseOf(card);
  const court = COURTS[card.suit][card.rank];
  const classes = ['card', house.color, isCourt(card) ? 'court' : '', opts.mini ? 'mini' : '',
    opts.selected ? 'selected sel' : '', opts.playable ? 'playable' : '',
    opts.trump === card.suit ? 'trump' : '', opts.dealt ? 'dealt' : ''].join(' ');
  const label = court ? `${court[0]}, ${court[1]}` : `${card.rank} of ${house.short}`;
  return `<button type="button" class="${classes}" data-card="${opts.index ?? ''}" aria-label="${esc(label)}"
    ${opts.style ? `style="${opts.style}"` : ''}>
    <span class="corner">${card.rank}<small>${house.glyph}</small></span>
    <span class="pip">${court ? '♛' : house.glyph}</span>
    <span class="epithet">${court ? esc(court[0]) + '<br>' + esc(court[1]) : esc(house.name)}</span>
  </button>`;
}

export const cardBackHtml = (mini = true) =>
  `<div class="card back ${mini ? 'mini' : ''}" aria-label="face-down card"><span class="pip">✦</span></div>`;

export function countsHtml() {
  const counts = [[52, 'cards in the deck'], [16, 'named courts'], [5, 'rival duelists'], [3, 'lanes of fate'], [4, 'houses']];
  return `<div class="counts">${counts.map(([n, label]) =>
    `<div class="count"><b>${n}</b><span>${label}</span></div>`).join('')}</div>`;
}

export function medallionsHtml(activeIndex = -1) {
  return `<div class="medallions">${RIVALS.map((r, i) => `
    <div class="medal" ${i === activeIndex ? 'style="box-shadow:0 0 0 3px var(--gold2)"' : ''}>
      <div class="face">${r.face}</div><b>${esc(r.name)}</b><span>${esc(r.title)}</span>
    </div>`).join('')}</div>`;
}

// The fanned court cards of the cover: one queen per house plus Madame Vesper.
export function fanHtml() {
  const fan = [
    { suit: 'hearts', rank: 'Q', value: 12 }, { suit: 'diamonds', rank: 'K', value: 13 },
    { suit: 'spades', rank: 'Q', value: 12 }, { suit: 'clubs', rank: 'K', value: 13 },
    { suit: 'spades', rank: 'A', value: 14 },
  ];
  return `<div class="fan">${fan.map((c) => cardHtml(c)).join('')}</div>`;
}

export { esc };
