const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart");

let currentPlayer = "X";
let board = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;

const winningCombinations = [
  [0,1,2], [3,4,5], [6,7,8], // rows
  [0,3,6], [1,4,7], [2,5,8], // columns
  [0,4,8], [2,4,6]           // diagonals
];

// Handle cell click
function cellClicked(e) {
  const index = e.target.dataset.index;

  if (board[index] !== "" || !gameActive) return;

  board[index] = currentPlayer;
  e.target.textContent = currentPlayer;
  e.target.classList.add("taken");

  checkWinner();
}

// Check winner
function checkWinner() {
  let roundWon = false;

  for (let combo of winningCombinations) {
    const [a, b, c] = combo;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      roundWon = true;
      break;
    }
  }

  if (roundWon) {
    if (statusText) {
      statusText.textContent = `🎉 Player ${currentPlayer} Wins!`;
    }
    gameActive = false;
    return;
  }

  if (!board.includes("")) {
    if (statusText) {
      statusText.textContent = "😐 It's a Draw!";
    }
    gameActive = false;
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  if (statusText) {
    statusText.textContent = `Player ${currentPlayer}'s Turn`;
  }
}

// Restart game
function restartGame() {
  currentPlayer = "X";
  board = ["", "", "", "", "", "", "", "", ""];
  gameActive = true;
  if (statusText) {
    statusText.textContent = "Player X's Turn";
  }
  cells.forEach(cell => {
    cell.textContent = "";
    cell.classList.remove("taken");
  });
}

// Add event listeners
cells.forEach(cell => cell.addEventListener("click", cellClicked));
if (restartBtn) {
  restartBtn.addEventListener("click", restartGame);
}
