let currentPlayer = 'X';
let gameBoard = Array(9).fill('');

const winningCombinations = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

function getWinner() {
  for (const [a, b, c] of winningCombinations) {
    if (gameBoard[a] && gameBoard[a] === gameBoard[b] && gameBoard[a] === gameBoard[c]) {
      return gameBoard[a];
    }
  }
  return null;
}

function displayResult(message) {
  document.querySelector('.result-message').textContent = message;
  document.querySelector('.result-screen').style.display = 'flex';
  document.getElementById('status').textContent = message;
}

function makeMove(cell) {
  const cells = Array.from(document.querySelectorAll('.cell'));
  const index = cells.indexOf(cell);
  if (index < 0 || gameBoard[index] !== '' || getWinner() || !gameBoard.includes('')) return;

  gameBoard[index] = currentPlayer;
  cell.textContent = currentPlayer;

  const winner = getWinner();
  if (winner) {
    displayResult(`Player ${winner} wins!`);
    return;
  }
  if (!gameBoard.includes('')) {
    displayResult("It's a draw!");
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  document.getElementById('status').textContent = `Player ${currentPlayer}'s turn`;
}

function resetGame() {
  currentPlayer = 'X';
  gameBoard = Array(9).fill('');
  document.querySelectorAll('.cell').forEach((cell) => { cell.textContent = ''; });
  document.getElementById('status').textContent = "Player 1's turn (X)";
  document.querySelector('.result-screen').style.display = 'none';
}
