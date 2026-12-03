// WORDMASH — bootstrap: build the game, paint it, wire the controls.
//
// Query parameters (for screenshots and tests only; a normal player never
// sees them):
//   ?seed=N        fix the deck shuffle, so a run always deals the same words
//   ?shot=start    the title screen (the default)
//   ?shot=play     mid-game: round 3, a score, a streak, a guess half typed
//   ?shot=feedback the reveal after an exact mash, letters coloured by source
//   ?shot=end      the game-over screen with a finished score and rank
//   ?roundTime=N   seconds per round (a test hook; the game uses 20 by default)

import { createGame } from './game.js';
import { bindElements, render } from './render.js';
import { bindInput } from './input.js';
import { WORDMASH_CONFIG } from './config.js';

const params = new URLSearchParams(window.location.search);
const seedParam = params.get('seed');
const seed = seedParam === null ? null : Number(seedParam);
const roundTimeParam = params.get('roundTime');
const roundTime = roundTimeParam === null
  ? WORDMASH_CONFIG.secondsPerRound
  : Math.max(3, Number(roundTimeParam) || WORDMASH_CONFIG.secondsPerRound);

const elements = bindElements();
const game = createGame(
  (state) => render(state, elements, game.finalRank()),
  { seed: Number.isFinite(seed) ? seed : null, roundTime },
);
bindInput(game, elements);
render(game.state, elements, game.finalRank());

const shot = params.get('shot');
if (shot === 'play') {
  game.startGame();
  const shotPair = game.state.deck[2];
  game.debugSetState({
    roundIndex: 2,
    pair: shotPair,
    score: 340,
    streak: 2,
    hearts: 3,
    secondsLeft: 12,
    guess: shotPair.blend,
  });
} else if (shot === 'feedback') {
  game.startGame();
  game.submitGuess(game.state.pair.blend);
} else if (shot === 'end') {
  game.startGame();
  game.debugSetState({
    screen: 'over',
    roundIndex: WORDMASH_CONFIG.roundsPerGame - 1,
    score: 1240,
    hearts: 1,
    streak: 0,
    exactCount: 7,
    cleverCount: 2,
    missCount: 1,
    bestStreak: 4,
  });
}
