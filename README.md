# Tic-Tac-Toe

A lightweight browser-based, two-player Tic-Tac-Toe game built with vanilla JavaScript, HTML and CSS.

## Features

- Alternating X and O turns.
- Win detection across rows, columns and diagonals.
- Draw detection when the board is full.
- Prevents moves after a completed game.
- Restart flow for a new round.

## Run locally

No build step or package installation is required.

1. Clone the repository.
2. Open `index.html` in a modern browser.
3. Select an empty cell to make a move.
4. Use the restart control after a win or draw.

For a local HTTP server, run:

```bash
python -m http.server 8000
```

Then open http://localhost:8000.

## Project structure

- `index.html` — page structure and game board.
- `style.css` — layout and visual styling.
- `script.js` — turn state, board updates, winner detection and reset behavior.

## Engineering notes

The game is a client-side learning project. It has no server, online multiplayer, persistent scores, AI opponent or automated test suite. Game state is held in browser memory and resets when the page is reloaded.

When changing game logic, validate:
- X wins and O wins on every winning line.
- A full-board draw.
- Repeated clicks on occupied cells.
- Attempts to play after a terminal state.
- Reset after both wins and draws.

## License

No license is declared unless a separate LICENSE file is present.