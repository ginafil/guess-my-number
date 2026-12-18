# Guess My Number

A modern, dark-mode number guessing game built with **Vanilla JavaScript**, **Vite**, and **Tailwind CSS v4**.

## Features

- **1–20 Guessing Challenge:** Try to guess the hidden secret number before your score drops from `20` to `0`.
- **Live Feedback & Validation:** Instant hints (`Too high` / `Too low`), input validation for empty or out-of-range guesses, and subtle shake/pop animations.
- **Score Bar & Highscore:** Visual progress bar that shifts color as attempts run low, plus session highscore tracking.
- **Guess History:** Tracks recent attempts with `↑` / `↓` direction badges so you never repeat a guess.
- **Keyboard Support:** Press `Enter` to submit a guess and click **Again!** anytime to start a fresh round.
- **Dynamic Win/Loss Themes:** Smoothly transitions the UI glow and number badge for victory and game-over states.

## Tech Stack

- **HTML5**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **JavaScript (ES Modules)**
- **Vite**

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **Preview the production build:**
   ```bash
   npm run preview
   ```

## Project Structure

```text
├── index.html       # Game layout and Tailwind UI markup
├── style.css        # Tailwind CSS v4 import, @theme tokens, and keyframes
├── script.js        # Game logic, state management, and UI updates
├── vite.config.js   # Vite + @tailwindcss/vite configuration
└── package.json     # Project scripts and dependencies
```
