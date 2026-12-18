// engine.js — seeded deck, lane scoring, rival AI and duel resolution.
import { HOUSES, RANKS, LANES, rankValue, isCourt } from './data.js';

export function makeRng(seed) {
  let s = (seed >>> 0) || 1;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

export function buildDeck() {
  const deck = [];
  for (const house of HOUSES) for (const rank of RANKS) deck.push({ suit: house.id, rank, value: rankValue(rank) });
  return deck; // 52 cards
}

export function shuffledDeck(rng) {
  const deck = buildDeck();
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

export const sortHand = (hand) =>
  hand.sort((a, b) => a.suit.localeCompare(b.suit) || b.value - a.value);

// Effective value of one card in a lane, given the duel's trump house.
export function cardPower(card, laneId, trump) {
  let power = card.value;
  if (card.suit === trump) power += laneId === 'mirror' ? card.value : 3;
  if (isCourt(card)) power += 1; // court prestige
  return power;
}

// Total strength of one side of a lane, including the lane effect.
export function laneTotal(cards, laneId, trump) {
  let total = cards.reduce((sum, c) => sum + cardPower(c, laneId, trump), 0);
  if (laneId === 'knife' && cards.length) total += 3; // highest single card bonus is comparative; flat edge here, compared in resolve
  if (laneId === 'rose') {
    const counts = {};
    for (const c of cards) counts[c.rank] = (counts[c.rank] || 0) + 1;
    for (const n of Object.values(counts)) total += Math.floor(n / 2) * 4;
  }
  return total;
}

// Knife lane bonus goes only to the side holding the single highest card.
export function laneTotals(youCards, oppCards, laneId, trump) {
  let you = laneTotal(youCards, laneId, trump);
  let opp = laneTotal(oppCards, laneId, trump);
  if (laneId === 'knife') {
    const hi = (cs) => cs.reduce((m, c) => Math.max(m, cardPower(c, laneId, trump)), 0);
    if (hi(youCards) > hi(oppCards)) opp -= 3;
    else if (hi(oppCards) > hi(youCards)) you -= 3;
    else { you -= 3; opp -= 3; }
    if (!youCards.length) you = 0;
    if (!oppCards.length) opp = 0;
  }
  return { you, opp };
}

// Resolve a finished duel: lanes won earn their points; margin adds salon points.
export function resolveDuel(state) {
  const lanes = LANES.map((lane) => {
    const t = laneTotals(state.lanes[lane.id].you, state.lanes[lane.id].opp, lane.id, state.trump);
    const winner = t.you > t.opp ? 'you' : t.opp > t.you ? 'opp' : 'tie';
    return { lane, ...t, winner };
  });
  let youScore = state.youBonus || 0;
  let oppScore = state.rival.handicap || 0;
  for (const r of lanes) {
    if (r.winner === 'you') youScore += r.lane.points + Math.min(3, Math.floor((r.you - r.opp) / 8));
    if (r.winner === 'opp') oppScore += r.lane.points + Math.min(3, Math.floor((r.opp - r.you) / 8));
  }
  return { lanes, youScore, oppScore, won: youScore > oppScore, tied: youScore === oppScore };
}

// Rival AI: with probability `skill` pick the placement that most improves its
// projected lane outcome; otherwise play a random card to a random lane.
export function rivalMove(state, rng) {
  const hand = state.oppHand;
  if (!hand.length) return null;
  if (rng() > state.rival.skill) {
    return { cardIndex: Math.floor(rng() * hand.length), laneId: LANES[Math.floor(rng() * 3)].id };
  }
  let best = null;
  hand.forEach((card, cardIndex) => {
    for (const lane of LANES) {
      const before = laneTotals(state.lanes[lane.id].you, state.lanes[lane.id].opp, lane.id, state.trump);
      const after = laneTotals(state.lanes[lane.id].you, [...state.lanes[lane.id].opp, card], lane.id, state.trump);
      const swing = (after.opp - after.you) - (before.opp - before.you);
      const flip = before.opp <= before.you && after.opp > after.you ? 6 : 0;
      const waste = card.value > 11 && after.opp - after.you > 14 ? -4 : 0; // don't gild a won lane
      const score = swing + flip + waste + rng() * 0.5;
      if (!best || score > best.score) best = { cardIndex, laneId: lane.id, score };
    }
  });
  return best;
}

// Deal a duel: 8 cards each, a 3-card draft for the player, trump house chosen.
export function dealDuel(rival, rng) {
  const deck = shuffledDeck(rng);
  const youHand = deck.splice(0, 8);
  const oppHand = deck.splice(0, 8);
  // Stronger rivals quietly swap low cards for courts still in the deck.
  for (let n = 0; n < rival.courtBias; n++) {
    const lowIdx = oppHand.findIndex((c) => c.value <= 6);
    const courtIdx = deck.findIndex((c) => isCourt(c));
    if (lowIdx >= 0 && courtIdx >= 0) [oppHand[lowIdx], deck[courtIdx]] = [deck[courtIdx], oppHand[lowIdx]];
  }
  const draft = deck.splice(0, 3);
  const trump = HOUSES[Math.floor(rng() * 4)].id;
  return {
    rival, trump, draft,
    youHand: sortHand(youHand), oppHand: sortHand(oppHand),
    lanes: { knife: { you: [], opp: [] }, rose: { you: [], opp: [] }, mirror: { you: [], opp: [] } },
    log: [], turn: 1, youBonus: 0,
  };
}
