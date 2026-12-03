// WORDMASH — the judging of a guess.
//
// A guess is read three ways: exact (the real blend), clever (a new blend
// that honestly borrows letters from both source words, in order), or a miss.
// The same module also works out how to colour a revealed word letter by
// letter, so the player can see which source each letter came from.

import { WORDMASH_CONFIG } from './config.js';

/** Lowercase a guess and keep letters only, so "SmoG!" counts as "smog". */
export function normalizeGuess(raw) {
  return String(raw ?? '').toLowerCase().replace(/[^a-z]/g, '');
}

/**
 * How many letters of `guess` can be matched inside `word`, in order — the
 * length of their longest common subsequence. "smog" borrows 3 from "smoke"
 * (s-m-o) and 2 from "fog" (o-g); "spork" borrows 3 from "spoon" and 3 from
 * "fork". A greedy scan would burn the word looking for a letter that never
 * comes, so this is the small dynamic-programming table instead; both words
 * are short, so the table stays tiny.
 */
export function subsequenceLength(word, guess) {
  const wordLength = word.length;
  const guessLength = guess.length;
  let previous = new Array(guessLength + 1).fill(0);
  let current = new Array(guessLength + 1).fill(0);
  for (let i = 1; i <= wordLength; i += 1) {
    for (let j = 1; j <= guessLength; j += 1) {
      current[j] = word[i - 1] === guess[j - 1]
        ? previous[j - 1] + 1
        : Math.max(previous[j], current[j - 1]);
    }
    const swap = previous;
    previous = current;
    current = swap;
  }
  return previous[guessLength];
}

/**
 * Judge one guess against a pair. Returns an object with:
 *  - kind: 'exact' | 'clever' | 'miss'
 *  - points: the points the guess earns (before any streak bonus)
 *  - reason: one line the game shows the player
 */
export function judgeGuess(pair, rawGuess, secondsLeft, streakBefore) {
  const guess = normalizeGuess(rawGuess);
  if (guess === pair.blend) {
    const timeBonus = Math.max(0, Math.floor(secondsLeft)) * WORDMASH_CONFIG.pointsPerSecondLeft;
    const streakBonus = Math.min(streakBefore, 4) * WORDMASH_CONFIG.streakBonusPerStreak;
    return {
      kind: 'exact',
      points: WORDMASH_CONFIG.exactBasePoints + timeBonus + streakBonus,
      reason: 'That is the real word. Nice mashing!',
    };
  }
  const fromA = subsequenceLength(pair.a, guess);
  const fromB = subsequenceLength(pair.b, guess);
  const isClever =
    guess.length >= WORDMASH_CONFIG.cleverMinLength &&
    guess !== pair.a &&
    guess !== pair.b &&
    fromA >= WORDMASH_CONFIG.cleverMinLettersEach &&
    fromB >= WORDMASH_CONFIG.cleverMinLettersEach;
  if (isClever) {
    return {
      kind: 'clever',
      points: WORDMASH_CONFIG.cleverPoints,
      reason: `Clever mash! "${guess}" borrows ${fromA} letters from ${pair.a.toUpperCase()} and ${fromB} from ${pair.b.toUpperCase()} — but the real word is ${pair.blend.toUpperCase()}.`,
    };
  }
  return {
    kind: 'miss',
    points: 0,
    reason: `Not quite — the real mash is ${pair.blend.toUpperCase()}.`,
  };
}

/**
 * Colour each letter of `word` by where it comes from:
 *  - 'a': the letter is in source A only
 *  - 'b': the letter is in source B only
 *  - 'both': the letter is in both sources
 *  - 'none': the letter is in neither (a guess's extra letter)
 */
export function letterOrigins(word, pair) {
  const inA = new Set(pair.a.split(''));
  const inB = new Set(pair.b.split(''));
  return word.split('').map((letter) => {
    if (inA.has(letter) && inB.has(letter)) return 'both';
    if (inA.has(letter)) return 'a';
    if (inB.has(letter)) return 'b';
    return 'none';
  });
}
