# Tic Tac Toe

A clean, mobile-first Tic Tac Toe game built with Vue 3 (Composition API) and pure CSS — no UI frameworks.

## Features

- **Two game modes** — play against the CPU or a second player locally
- **Three grid sizes** — 3×3, 4×4, and 5×5 (win condition is always 3 in a row)
- **Score tracking** — scores persist across rounds within the same session
- **Optional score saving** — enter a nickname and your scores are stored in localStorage per grid size and mode combination
- **CPU opponent** — heuristic AI that wins and blocks when it can, but is beatable
- **Mobile-first design** — responsive layout that works great on phones and scales up to desktop

## Tech Stack

- [Vue 3](https://vuejs.org/) — Composition API (`<script setup>`)
- [Vite](https://vitejs.dev/) — build tool and dev server
- Pure CSS — no Tailwind, no component libraries

## Project Structure

```
src/
├── App.vue                   # Root component, manages screen routing
├── main.js                   # App entry point
├── style.css                 # Global styles (mobile-first, light mode)
├── components/
│   ├── StartScreen.vue       # Game setup (mode, grid size, save data)
│   ├── GameBoard.vue         # Main game view with board and scoreboard
│   └── WinnerModal.vue       # End-of-game result popup
└── composables/
    ├── useGame.js            # Board state, move logic, win detection
    ├── useCpu.js             # CPU heuristic AI
    └── useStorage.js         # localStorage read/write for scores
```

## Getting Started

```bash
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

### Other commands

```bash
npm run build     # Production build → dist/
npm run preview   # Preview the production build locally
```

## Game Rules

- Player 1 is always **X**, Player 2 / CPU is always **O**
- First to get **3 in a row** (horizontally, vertically, or diagonally) wins — regardless of grid size
- If all cells are filled with no winner, it's a draw
- Scores carry over between rounds within the same session
- If score saving is enabled, scores are stored in localStorage keyed by `nickname_size_mode`

## CPU Behaviour

The CPU uses a heuristic strategy:

1. Take a winning move if available
2. Block the opponent's winning move
3. With a 20% chance, make a random move (keeps it beatable)
4. Otherwise, pick the highest-scoring strategic position (center → corners → edges)

## Roadmap

- [ ] Dark mode
- [ ] Sound effects
- [ ] Difficulty levels for CPU (easy / medium / hard)
- [ ] Animation improvements
