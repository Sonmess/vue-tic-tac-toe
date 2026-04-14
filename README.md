# Vue Tic-Tac-Toe

A modern, mobile-first Tic-Tac-Toe game built with **Vue 3 (Composition API)** and **Pure CSS**. No external UI frameworks or utility libraries (like Tailwind) are used, ensuring a lightweight and clean codebase.

## 🚀 Features

- **Multiple Game Modes:**
  - Single Player (vs CPU)
  - Two Players (PvP)
- **Board Variants:**
  - Small (3x3)
  - Medium (4x4)
  - Big (5x5)
- **Persistent Progress:**
  - Optional nickname saving.
  - Score tracking (Wins and Draws) stored in `LocalStorage`.
- **Responsive Design:**
  - Mobile-first approach, fully responsive on desktop and mobile.
  - Clean light mode interface.

## 🛠️ Technology Stack

- **Framework:** [Vue 3](https://vuejs.org/) (Composition API with `<script setup>`)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Styling:** Pure CSS (CSS Variables)

## 📁 Project Structure

```text
src/
├── assets/
│   └── style.css       # Global styles and CSS variables
├── components/
│   ├── GameBoard.vue   # The interactive grid
│   ├── GameMenu.vue    # Settings and configuration screen
│   └── GameOverlay.vue # Game results and restart actions
├── composables/
│   ├── useGame.js      # Core game logic (win detection, CPU AI)
│   └── useStorage.js   # LocalStorage data persistence
├── App.vue             # Main application entry and state management
└── main.js             # Vue initialization
```

## ⚙️ Installation & Usage

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run in development mode:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **Preview production build:**
   ```bash
   npm run preview
   ```

## 🎮 How to Play

1. On the main menu, choose your **Board Size** (3x3, 4x4, or 5x5).
2. Select the **Game Mode** (vs CPU or 2 Player).
3. If you want to track your score, check the "Save my data" box and enter your **Nickname**.
4. Click **Start Game** and enjoy!
5. After a game ends, you can restart or go back to the menu to change settings.

---

### 📝 Base Prompt Reference

This project was built following these requirements:
- Use only Vue.js newest version, composition API, no unnecessary libraries. 
- No tailwind or other frontend framework, just pure CSS.
- Mobile first approach, light mode first.
- Support 3x3, 4x4, 5x5 variants.
- Support CPU opponent and 2 player mode.
- Local storage for nickname and scores.