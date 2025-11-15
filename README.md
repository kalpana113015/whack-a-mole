# Whack-a-Mole — Frontend Fundamentals Project

## Team & Roles
- Member 1 — HTML & CSS (structure and styling)
- Member 2 — JavaScript & Game Logic (core functions, timers)
- Member 3 — DOM / Events / Testing (event handling, accessibility)

## Game Description
Whack-a-Mole is a simple reflex-testing browser game. Moles randomly appear from holes; the player must click them to score points within a time limit.

### How to Play
1. Open `index.html`.
2. Select difficulty (Easy / Medium / Hard).
3. Set game duration (default 30 seconds).
4. Click **Start Game**.
5. Click moles as they pop up to earn points. Each hit = +10, each miss = -2.
6. Game ends when the timer reaches zero. Use **Play Again** to retry.

## Features Implemented
- Start menu with difficulty selection and instructions.
- Dynamic board creation (grid of holes).
- Random mole spawning and pop-up/down animation.
- Scoring system with visual and audio feedback.
- Pause/Resume, End game, Replay and keyboard support (Spacebar hits the first up mole).
- Game states: Start, Playing, Game Over.
- Graceful handling of timers and state to avoid console errors.

## Programming Concepts Demonstrated
- **Variables & Data Types:** `score` (number), `isPlaying` (boolean), `holes` (array), `gameConfig` (object).
- **Operators:** used for scoring and comparisons.
- **Conditionals:** determining hit vs miss, game state checks.
- **Loops:** creating holes, choosing random holes.
- **Nested Loops:** (suggested extension — creating rows / columns).
- **Functions:** `startGame()`, `endGame()`, `popMole()`, `startSpawning()`, `onHoleClick()` and more.
- **DOM Manipulation:** dynamic creation of hole elements, class toggling.
- **Event Handling:** click, keydown events.

## Challenges & Solutions
- **Timing sync**: Ensured spawn interval and mole visible duration are independent and cleared on end to avoid race conditions.
- **Audio without assets**: Used WebAudio API to generate short beeps so no external files are needed.
- **Mobile responsiveness**: CSS grid adapts to smaller screens.

## Files
- `index.html` — game UI
- `styles.css` — styling and layout
- `script.js` — game logic
- `flowchart.txt` — game logic flow pseudocode

## Github Repository URL :

