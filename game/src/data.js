// data.js — houses, the sixteen named courts, lanes and the five rival duelists.
export const HOUSES = [
  { id: 'spades', glyph: '♠', name: 'House of Knives', short: 'Knives', color: 'black' },
  { id: 'hearts', glyph: '♥', name: 'House of Roses', short: 'Roses', color: 'red' },
  { id: 'diamonds', glyph: '♦', name: 'House of Mirrors', short: 'Mirrors', color: 'red' },
  { id: 'clubs', glyph: '♣', name: 'House of Thorns', short: 'Thorns', color: 'black' },
];
export const RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
export const rankValue = (rank) => RANKS.indexOf(rank) + 2; // 2..14, ace high

// Sixteen court cards: J/Q/K/A of every house, each with a name and epithet.
export const COURTS = {
  spades: { J: ['Casimir', 'the Smiling Cutpurse'], Q: ['Vesper', 'Madame of the Salon'], K: ['Alaric', 'the Gilded Executioner'], A: ['The First Knife', 'that opened the salon'] },
  hearts: { J: ['Lucien', 'the Rose-Thief'], Q: ['Odette', 'Queen of a Hundred Bouquets'], K: ['Bastien', 'the Velvet Duelist'], A: ['The First Rose', 'still bleeding perfume'] },
  diamonds: { J: ['Mireille', 'the Glass Gambler'], Q: ['Sable', 'She Who Counts Reflections'], K: ['Orfeo', 'the Mirror King'], A: ['The First Mirror', 'that never lies twice'] },
  clubs: { J: ['Thistle', 'the Briar Page'], Q: ['Rowan', 'Queen of the Thorn Court'], K: ['Garrick', 'the Hedge-Lord'], A: ['The First Thorn', 'planted in a grave'] },
};

export const LANES = [
  { id: 'knife', name: '⚔ The Knife Lane', points: 3, effect: 'Highest single card here earns +3 — one brilliant cut.' },
  { id: 'rose', name: '🌹 The Rose Lane', points: 2, effect: 'Each pair of equal values earns +4 — lovers arrive in twos.' },
  { id: 'mirror', name: '🪞 The Mirror Lane', points: 2, effect: 'Trump cards count double here — the mirror flatters power.' },
];

// Five rival duelists, weakest first. skill = chance of a greedy-best placement;
// handicap = starting salon points; courtBias = low cards swapped for courts.
export const RIVALS = [
  { name: 'Perrin the Page', title: 'serves wine, spills secrets', face: '🃏', skill: 0.15, handicap: 0, courtBias: 0, taunt: 'Madame says I may keep my job if I win.' },
  { name: 'Odette of Roses', title: 'Queen of a Hundred Bouquets', face: '🌹', skill: 0.4, handicap: 0, courtBias: 1, taunt: 'Every rose you play, darling, I have already pruned.' },
  { name: 'Orfeo the Mirror King', title: 'he plays your hand back at you', face: '🪞', skill: 0.6, handicap: 1, courtBias: 1, taunt: 'Look closely. That is your own defeat, reflected.' },
  { name: 'Alaric, Gilded Executioner', title: 'his smile is the last thing filed', face: '⚔', skill: 0.8, handicap: 1, courtBias: 2, taunt: 'The salon keeps a ledger. Your name is a short entry.' },
  { name: 'Madame Vesper', title: 'hostess, judge, and final knife', face: '♠', skill: 0.95, handicap: 2, courtBias: 2, taunt: 'Sit, dear. The salon has waited all evening for you.' },
];

export const cardName = (card) => {
  const house = HOUSES.find((h) => h.id === card.suit);
  const court = COURTS[card.suit][card.rank];
  return court ? `${court[0]}, ${court[1]} (${card.rank}${house.glyph})` : `${card.rank}${house.glyph} of ${house.short}`;
};
export const isCourt = (card) => ['J', 'Q', 'K', 'A'].includes(card.rank);
