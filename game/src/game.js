// WORDMASH — the game itself: one state machine, no DOM in here.
//
// Screens: 'title' -> 'playing' -> 'feedback' -> ... -> 'over'. The game
// owns the deck, the score, the hearts, the streak and the clock, and tells
// the renderer about every change through `onChange`. Input and rendering
// live in their own modules; this one only decides what happens next.

import { WORDMASH_CONFIG, rankForScore } from './config.js';
import { judgeGuess, normalizeGuess } from './scoring.js';
import { makeSeededRandom, shuffledDeck } from './random.js';
import { WORD_DECK } from './words.js';
import { playCleverSound, playExactSound, playMissSound, playTickSound } from './sound.js';

/** A fresh, empty game state (before the first game starts). */
export function createInitialState() {
  return {
    screen: 'title',
    deck: [],
    roundIndex: 0,
    pair: null,
    score: 0,
    hearts: WORDMASH_CONFIG.hearts,
    streak: 0,
    secondsLeft: WORDMASH_CONFIG.secondsPerRound,
    guess: '',
    lastResult: null,
    exactCount: 0,
    cleverCount: 0,
    missCount: 0,
    bestStreak: 0,
    seed: null,
  };
}

/**
 * Build a game. `onChange(state)` is called after every state change so the
 * renderer can repaint; `seed` (a number, or null) fixes the deck order for
 * screenshot runs, and `roundTime` overrides the per-round clock for tests.
 */
export function createGame(onChange, options = {}) {
  const state = createInitialState();
  state.seed = options.seed ?? null;
  const roundTime = options.roundTime ?? WORDMASH_CONFIG.secondsPerRound;
  let timerId = null;
  let lastTickSecond = -1;

  function emit() {
    onChange(state);
  }

  function stopClock() {
    if (timerId !== null) {
      window.clearInterval(timerId);
      timerId = null;
    }
  }

  function startClock() {
    stopClock();
    lastTickSecond = Math.ceil(state.secondsLeft);
    timerId = window.setInterval(() => {
      state.secondsLeft = Math.max(0, state.secondsLeft - 0.1);
      const whole = Math.ceil(state.secondsLeft);
      if (whole !== lastTickSecond) {
        lastTickSecond = whole;
        if (whole <= 3 && whole > 0) playTickSound();
      }
      if (state.secondsLeft <= 0) {
        stopClock();
        resolveRound(null, true);
        return;
      }
      emit();
    }, 100);
  }

  function dealRound() {
    state.pair = state.deck[state.roundIndex];
    state.secondsLeft = roundTime;
    state.guess = '';
    state.lastResult = null;
    state.screen = 'playing';
    startClock();
    emit();
  }

  /** Start a new game: shuffle a fresh deck and deal round one. */
  function startGame() {
    const random = state.seed === null
      ? makeSeededRandom((Date.now() % 2147483647) || 1)
      : makeSeededRandom(state.seed);
    state.deck = shuffledDeck(WORD_DECK, random).slice(0, WORDMASH_CONFIG.roundsPerGame);
    state.roundIndex = 0;
    state.score = 0;
    state.hearts = WORDMASH_CONFIG.hearts;
    state.streak = 0;
    state.exactCount = 0;
    state.cleverCount = 0;
    state.missCount = 0;
    state.bestStreak = 0;
    dealRound();
  }

  /** What happens when a round ends, by guess or by timeout. */
  function resolveRound(rawGuess, timedOut) {
    stopClock();
    const pair = state.pair;
    let result;
    if (timedOut) {
      result = {
        kind: 'timeout',
        points: 0,
        guess: '',
        reason: `Time ran out — the real mash is ${pair.blend.toUpperCase()}.`,
      };
      playMissSound();
    } else {
      const judged = judgeGuess(pair, rawGuess, state.secondsLeft, state.streak);
      result = { ...judged, guess: normalizeGuess(rawGuess) };
      if (judged.kind === 'exact') playExactSound();
      else if (judged.kind === 'clever') playCleverSound();
      else playMissSound();
    }
    state.lastResult = result;
    if (result.kind === 'exact') {
      state.score += result.points;
      state.streak += 1;
      state.exactCount += 1;
      state.bestStreak = Math.max(state.bestStreak, state.streak);
    } else if (result.kind === 'clever') {
      state.score += result.points;
      state.cleverCount += 1;
      state.streak = 0;
    } else {
      state.missCount += 1;
      state.hearts -= 1;
      state.streak = 0;
    }
    state.screen = 'feedback';
    emit();
  }

  /** The player typed a guess and hit MASH IT (or Enter). */
  function submitGuess(rawGuess) {
    if (state.screen !== 'playing') return;
    if (normalizeGuess(rawGuess).length === 0) return;
    resolveRound(rawGuess, false);
  }

  /** Move on from the feedback panel: next round, or game over. */
  function nextRound() {
    if (state.screen !== 'feedback') return;
    if (state.hearts <= 0 || state.roundIndex + 1 >= WORDMASH_CONFIG.roundsPerGame) {
      state.screen = 'over';
      emit();
      return;
    }
    state.roundIndex += 1;
    dealRound();
  }

  /** Back to the title screen (used by the Play Again button via startGame). */
  function showTitle() {
    stopClock();
    const fresh = createInitialState();
    fresh.seed = state.seed;
    Object.assign(state, fresh);
    emit();
  }

  /** The final rank title for the score on the game-over screen. */
  function finalRank() {
    return rankForScore(state.score);
  }

  /**
   * Screenshot/test hook only: stop the clock, apply a state patch and
   * repaint. The game never calls this during normal play; main.js uses it
   * to stage the fixed ?shot=play and ?shot=end states for screenshots.
   */
  function debugSetState(patch) {
    stopClock();
    Object.assign(state, patch);
    emit();
  }

  return {
    state,
    startGame,
    submitGuess,
    nextRound,
    showTitle,
    finalRank,
    debugSetState,
  };
}
