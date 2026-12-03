// WORDMASH — game tuning, all in one place.
//
// Change the numbers here and the whole game retunes: rounds, the clock,
// the hearts, and every point value. Nothing else in the code hard-codes
// these, so a playtest that feels too fast or too generous lands here.

export const WORDMASH_CONFIG = {
  /** Rounds in one game. */
  roundsPerGame: 10,
  /** Seconds on the clock for each round. */
  secondsPerRound: 20,
  /** Hearts lost on a wrong guess or a timeout. */
  hearts: 3,
  /** Points for naming the real blend exactly. */
  exactBasePoints: 100,
  /** Extra points per second left on the clock for an exact mash. */
  pointsPerSecondLeft: 5,
  /** Bonus points per consecutive exact mash before this one (cap 4). */
  streakBonusPerStreak: 25,
  /** Points for a clever-but-not-real blend. */
  cleverPoints: 40,
  /** A "clever" guess must borrow this many letters from each source word. */
  cleverMinLettersEach: 3,
  /** A "clever" guess must be at least this long. */
  cleverMinLength: 4,
  /** Rank titles by final score, best first. */
  ranks: [
    { atLeast: 1500, title: 'MASH MASTER' },
    { atLeast: 1100, title: 'Word Wizard' },
    { atLeast: 700, title: 'Blend Boss' },
    { atLeast: 350, title: 'Mash Apprentice' },
    { atLeast: 0, title: 'Word Dabbler' },
  ],
};

/** The rank title for a final score. */
export function rankForScore(score) {
  for (const rank of WORDMASH_CONFIG.ranks) {
    if (score >= rank.atLeast) return rank.title;
  }
  return WORDMASH_CONFIG.ranks[WORDMASH_CONFIG.ranks.length - 1].title;
}
