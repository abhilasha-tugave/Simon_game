# 🎮 Simon Game

A classic **Simon Memory Game** built using **HTML, CSS, and JavaScript**.  
The game tests the player’s memory by generating an increasing sequence of colors that must be repeated in the correct order.

---

## 🚀 Live Gameplay Rules

1. Press **any key** to start the game.
2. Watch the color sequence carefully.
3. Click the buttons in the **same order**.
4. Each correct round increases the level.
5. A wrong move ends the game.
6. Your **highest score is saved automatically** using `localStorage`.

---

## ✨ Features

- 🎯 Level-based progression
- 💡 Random color sequence generation
- 🎨 Button flash & user click animations
- 🔴 Game-over visual feedback
- 💾 **Highest score saved using localStorage**
- 🔄 Restart anytime by pressing a key

---

## 🛠️ Technologies Used

- **HTML** – Structure
- **CSS** – Styling & animations
- **JavaScript** – Game logic & DOM manipulation
- **localStorage** – Persistent high score storage

---

## 🧠 Game Logic Overview

- `gameseq[]` stores the generated color sequence
- `userseq[]` stores user clicks
- On every level:
  - A random color is added to `gameseq`
  - User input is validated step-by-step
- On failure:
  - Game resets
  - Highest score is updated and saved

---

## 💾 High Score Persistence

The highest score is stored in the browser using `localStorage`:

```js
localStorage.setItem("maxScore", maxScore);
