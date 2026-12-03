// WORDMASH — everything the player sees, and nothing else.
//
// The renderer paints the state the game hands it: which screen is showing,
// the score, round, hearts and streak in the HUD, the clock bar, the two
// source words, the feedback panel with the revealed word coloured by which
// source each letter came from, and the game-over screen. It never decides
// game rules; it only shows them.

import { WORDMASH_CONFIG } from './config.js';
import { letterOrigins } from './scoring.js';

const ORIGIN_CLASS = {
  a: 'letter-a',
  b: 'letter-b',
  both: 'letter-both',
  none: 'letter-none',
};

const FEEDBACK_TITLES = {
  exact: 'EXACT MASH!',
  clever: 'CLEVER MASH!',
  miss: 'NOT QUITE',
  timeout: "TIME'S UP!",
};

/** The DOM nodes the renderer paints, looked up once. */
export function bindElements() {
  const byId = (id) => document.getElementById(id);
  return {
    hudScore: byId('hud-score'),
    hudRound: byId('hud-round'),
    hudStreak: byId('hud-streak'),
    hudHearts: byId('hud-hearts'),
    muteButton: byId('mute-btn'),
    timerFill: byId('timer-fill'),
    timerText: byId('timer-text'),
    timerWrap: byId('timer-wrap'),
    screens: {
      title: byId('screen-title'),
      playing: byId('screen-play'),
      feedback: byId('screen-feedback'),
      over: byId('screen-over'),
    },
    wordA: byId('word-a'),
    wordB: byId('word-b'),
    guessInput: byId('guess-input'),
    guessForm: byId('guess-form'),
    feedbackTitle: byId('feedback-title'),
    feedbackReason: byId('feedback-reason'),
    feedbackWord: byId('feedback-word'),
    feedbackGuess: byId('feedback-guess'),
    feedbackNote: byId('feedback-note'),
    feedbackPoints: byId('feedback-points'),
    nextButton: byId('next-btn'),
    finalRank: byId('final-rank'),
    finalScore: byId('final-score'),
    finalStats: byId('final-stats'),
    againButton: byId('again-btn'),
    titleButton: byId('title-btn'),
    startButton: byId('start-btn'),
  };
}

/** One coloured letter span for the reveal word. */
function letterSpan(letter, origin) {
  const span = document.createElement('span');
  span.className = `reveal-letter ${ORIGIN_CLASS[origin]}`;
  span.textContent = letter.toUpperCase();
  return span;
}

/** Paint a whole word as coloured letter spans inside `container`. */
function paintWord(container, word, pair) {
  container.replaceChildren();
  const origins = letterOrigins(word.toLowerCase(), pair);
  word.split('').forEach((letter, index) => {
    container.appendChild(letterSpan(letter, origins[index]));
  });
}

function paintHearts(hearts) {
  const total = WORDMASH_CONFIG.hearts;
  let text = '';
  for (let i = 0; i < total; i += 1) text += i < hearts ? '♥' : '♡';
  return text;
}

/**
 * Paint the whole game from `state`. Called after every state change, and
 * once a second by the clock while a round is running.
 */
export function render(state, el, finalRank) {
  const inGame = state.screen === 'playing' || state.screen === 'feedback';
  for (const [name, section] of Object.entries(el.screens)) {
    section.hidden = state.screen !== name;
  }
  el.timerWrap.hidden = !inGame;

  el.hudScore.textContent = String(state.score);
  el.hudRound.textContent = inGame
    ? `${state.roundIndex + 1} / ${WORDMASH_CONFIG.roundsPerGame}`
    : `– / ${WORDMASH_CONFIG.roundsPerGame}`;
  el.hudStreak.textContent = `×${state.streak}`;
  el.hudHearts.textContent = paintHearts(state.hearts);

  const roundTime = WORDMASH_CONFIG.secondsPerRound;
  const fraction = Math.max(0, Math.min(1, state.secondsLeft / roundTime));
  el.timerFill.style.width = `${(fraction * 100).toFixed(1)}%`;
  el.timerFill.classList.toggle('timer-low', state.secondsLeft <= 5 && state.screen === 'playing');
  el.timerText.textContent = String(Math.ceil(state.secondsLeft));

  if (state.screen === 'playing' && state.pair) {
    el.wordA.textContent = state.pair.a.toUpperCase();
    el.wordB.textContent = state.pair.b.toUpperCase();
    if (document.activeElement !== el.guessInput) el.guessInput.value = state.guess;
  }

  if (state.screen === 'feedback' && state.pair && state.lastResult) {
    const result = state.lastResult;
    el.feedbackTitle.textContent = FEEDBACK_TITLES[result.kind] ?? 'ROUND OVER';
    el.feedbackTitle.className = `feedback-title feedback-${result.kind}`;
    el.feedbackReason.textContent = result.reason;
    paintWord(el.feedbackWord, state.pair.blend, state.pair);
    if (result.guess) {
      el.feedbackGuess.textContent = `Your guess: ${result.guess.toUpperCase()}`;
    } else {
      el.feedbackGuess.textContent = 'Your guess: — (the clock beat you)';
    }
    el.feedbackNote.textContent = state.pair.note;
    el.feedbackPoints.textContent = result.points > 0
      ? `+${result.points} points`
      : 'No points this round';
    el.nextButton.textContent = state.hearts <= 0 || state.roundIndex + 1 >= WORDMASH_CONFIG.roundsPerGame
      ? 'SEE MY SCORE →'
      : 'NEXT WORD →';
  }

  if (state.screen === 'over') {
    el.finalRank.textContent = finalRank;
    el.finalScore.textContent = `${state.score} points`;
    el.finalStats.replaceChildren();
    const stats = [
      ['Rounds played', String(Math.min(state.roundIndex + 1, WORDMASH_CONFIG.roundsPerGame))],
      ['Exact mashes', String(state.exactCount)],
      ['Clever mashes', String(state.cleverCount)],
      ['Misses', String(state.missCount)],
      ['Best streak', `×${state.bestStreak}`],
    ];
    for (const [label, value] of stats) {
      const row = document.createElement('div');
      row.className = 'stat-row';
      const labelSpan = document.createElement('span');
      labelSpan.textContent = label;
      const valueSpan = document.createElement('span');
      valueSpan.className = 'stat-value';
      valueSpan.textContent = value;
      row.append(labelSpan, valueSpan);
      el.finalStats.appendChild(row);
    }
  }
}
