// WORDMASH — small deterministic randomness.
//
// The game shuffles its deck with a seeded generator so a screenshot run
// (?seed=1) always deals the same words in the same order, while a normal
// game seeds from the clock and plays differently every time.

/** mulberry32: a tiny seeded pseudo-random generator. */
export function makeSeededRandom(seed) {
  let state = seed >>> 0;
  return function nextRandom() {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

/** Fisher-Yates shuffle that returns a new array, never mutating its input. */
export function shuffledDeck(items, random) {
  const copy = items.slice();
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    const temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }
  return copy;
}
