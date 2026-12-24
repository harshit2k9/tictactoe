# Tic-Tac-Toe

A lightweight, browser-based two-player Tic-Tac-Toe game built with **HTML, CSS and vanilla JavaScript**. The project demonstrates turn-based state management, win-condition evaluation and a simple restartable game loop.

## Features

- Alternating X and O turns.
- Win detection across rows, columns and diagonals.
- Draw detection when all cells are occupied.
- Prevents moves on occupied cells and after a game has ended.
- Restart flow for a fresh round.

## Run locally

No package installation or build step is required.

```bash
git clone https://github.com/harshit2k9/tictactoe.git
cd tictactoe
python -m http.server 8000
```

Open `http://localhost:8000` in a modern browser. You can also open `index.html` directly.

## Project structure

- `index.html` — page structure and game board.
- `style.css` — layout and visual styling.
- `script.js` — turn state, board updates, winner detection and reset behavior.

## Validation checklist

When modifying game logic, verify:
- X and O wins on each row, column and diagonal.
- A full-board draw.
- Clicks on occupied cells.
- Attempts to play after a terminal state.
- Restart after both a win and a draw.

## Scope and limitations

This is a client-side learning project. It does not include online multiplayer, an AI opponent, persistent scores, a backend or an automated test suite. Game state is held in browser memory and resets on reload.

## License

No license is currently declared.