// WORDMASH — keyboard and mouse, wired to the game.
//
// Buttons and keys only ever call the game's own methods: START starts a
// game, the form submits a guess, NEXT moves on, PLAY AGAIN starts over, M
// mutes, and Enter advances past feedback. Nothing here holds game state.

import { playClickSound, toggleMute } from './sound.js';

/** Wire every control on the page to the game. `el` is bindElements(). */
export function bindInput(game, el) {
  el.startButton.addEventListener('click', () => {
    playClickSound();
    game.startGame();
    window.setTimeout(() => el.guessInput.focus(), 0);
  });

  el.guessForm.addEventListener('submit', (event) => {
    event.preventDefault();
    game.submitGuess(el.guessInput.value);
    el.guessInput.value = '';
  });

  el.guessInput.addEventListener('input', () => {
    game.state.guess = el.guessInput.value;
  });

  el.nextButton.addEventListener('click', () => {
    playClickSound();
    game.nextRound();
    window.setTimeout(() => el.guessInput.focus(), 0);
  });

  el.againButton.addEventListener('click', () => {
    playClickSound();
    game.startGame();
    window.setTimeout(() => el.guessInput.focus(), 0);
  });

  el.titleButton.addEventListener('click', () => {
    playClickSound();
    game.showTitle();
  });

  el.muteButton.addEventListener('click', () => {
    const nowMuted = toggleMute();
    el.muteButton.textContent = nowMuted ? 'SOUND: OFF' : 'SOUND: ON';
    el.muteButton.setAttribute('aria-pressed', String(nowMuted));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'm' || event.key === 'M') {
      const nowMuted = toggleMute();
      el.muteButton.textContent = nowMuted ? 'SOUND: OFF' : 'SOUND: ON';
      el.muteButton.setAttribute('aria-pressed', String(nowMuted));
      return;
    }
    if (event.key === 'Enter' && game.state.screen === 'feedback') {
      event.preventDefault();
      playClickSound();
      game.nextRound();
      window.setTimeout(() => el.guessInput.focus(), 0);
    }
  });
}
