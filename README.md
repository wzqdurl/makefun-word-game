[![make.fun](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/wzqdurl/makefun-word-game/rank.svg)](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/wzqdurl/makefun-word-game/reward.svg)](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

# WORDMASH — smash two words into one

A small, complete word game with a twist nobody else is playing: two everyday
words appear — **SMOKE** + **FOG** — and you have 20 seconds to type the one
real word they hide inside. That word is a *portmanteau*, and the game is
built entirely around the joy of finding it: **SMOG**.

Built for the [Build a Word Game People Want to Play bounty](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
on [make.fun](https://make.fun).

## How to play

- **Two words appear.** They hide inside one real word — a portmanteau.
- **Type the mash** and hit **MASH IT!** (or press Enter). SMOKE + FOG = SMOG.
- **Score big, stay alive.** An exact mash earns 100 points plus a time
  bonus; a streak of exact mashes adds +25 each. A clever-but-wrong blend —
  one that honestly borrows letters from *both* words — still earns 40.
  A miss costs a heart. You have 3 hearts across 10 rounds.
- **Every reveal teaches you the trick.** The real word is shown letter by
  letter: coral for letters from the first word, teal for the second,
  purple for letters both share — plus a one-line note about the word.

## The twist

Most word games ask you to *find* a hidden word. WORDMASH asks you to
*invent* one — and then tells you whether the language already did. A wrong
guess is never wasted: if it borrows honestly from both parents, it scores.
That makes every round a little act of wordplay, not a spelling test.

## Controls

- **Type** your guess · **Enter** to mash · **Enter** again for the next word
- **M** — mute · speaker button top-right does the same
- **Mouse** — every button works by click too

## Play it

No install, no network, no build step. Serve `game/` with any static server
and open `game/index.html` in a desktop browser:

```sh
node serve.ts
# open http://localhost:8080
```

Sounds are synthesised in the browser with WebAudio — no audio files ship
with the game. The 48-word deck is hand-written in `game/src/words.js`.

## Files

- `game/index.html` — the page: title, HUD, play, feedback and game-over screens
- `game/styles.css` — the whole look: warm paper, chunky tiles, hard shadows
- `game/src/config.js` — every tuning number (rounds, clock, points, ranks)
- `game/src/words.js` — the 48 real portmanteaus and their notes
- `game/src/scoring.js` — judging a guess: exact, clever, or miss
- `game/src/game.js` — the state machine: screens, deck, score, hearts, clock
- `game/src/render.js` — everything the player sees
- `game/src/input.js` — keyboard and mouse
- `game/src/sound.js` — synthesised blips, no audio files
- `game/src/random.js` — the seeded shuffle (fixed decks for screenshots)
- `game/src/main.js` — bootstrap, plus `?shot=` states for screenshots
- `main.ts` — the make.fun hand-in program (copies `game/` + `screenshots/`,
  writes `dossier.json` with the vendored library)
- `vendor/makefun-game.ts` — the kit's dossier library, unchanged
- `screenshots/` — four real renders of the game's own code

## License

MIT — see [LICENSE](LICENSE).
