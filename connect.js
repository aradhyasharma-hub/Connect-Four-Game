const ROWS = 6;
const COLS = 7;

const boardElement = document.getElementById("board");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart");

let board = [];
let currentPlayer = "red";
let gameOver = false;

function createBoard() {
    board = [];

    boardElement.innerHTML = "";

    for (let row = 0; row < ROWS; row++) {
        board[row] = [];

        for (let col = 0; col < COLS; col++) {
            board[row][col] = "";

            const cell = document.createElement("div");
            cell.classList.add("cell");

            cell.dataset.row = row;
            cell.dataset.col = col;

            cell.addEventListener("click", () => dropPiece(col));

            boardElement.appendChild(cell);
        }
    }
}

function dropPiece(col) {
    if (gameOver) return;

    for (let row = ROWS - 1; row >= 0; row--) {

        if (board[row][col] === "") {

            board[row][col] = currentPlayer;

            updateBoard();

            if (checkWinner(row, col)) {
                statusText.textContent =
                    `${capitalize(currentPlayer)} Wins!`;
                gameOver = true;
                return;
            }

            if (isBoardFull()) {
                statusText.textContent = "It's a Draw!";
                gameOver = true;
                return;
            }

            currentPlayer =
                currentPlayer === "red"
                    ? "yellow"
                    : "red";

            statusText.textContent =
                `Player ${capitalize(currentPlayer)}'s Turn`;

            return;
        }
    }
}

function updateBoard() {
    const cells = document.querySelectorAll(".cell");

    cells.forEach(cell => {
        const row = cell.dataset.row;
        const col = cell.dataset.col;

        cell.classList.remove("red", "yellow");

        if (board[row][col]) {
            cell.classList.add(board[row][col]);
        }
    });
}

function countDirection(row, col, dr, dc) {

    let count = 0;
    let r = row + dr;
    let c = col + dc;

    while (
        r >= 0 &&
        r < ROWS &&
        c >= 0 &&
        c < COLS &&
        board[r][c] === currentPlayer
    ) {
        count++;
        r += dr;
        c += dc;
    }

    return count;
}

function checkWinner(row, col) {

    const directions = [
        [0, 1],
        [1, 0],
        [1, 1],
        [1, -1]
    ];

    for (let [dr, dc] of directions) {

        let total =
            1 +
            countDirection(row, col, dr, dc) +
            countDirection(row, col, -dr, -dc);

        if (total >= 4) return true;
    }

    return false;
}

function isBoardFull() {
    for (let row of board) {
        for (let cell of row) {
            if (cell === "") return false;
        }
    }
    return true;
}

function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

restartBtn.addEventListener("click", () => {
    currentPlayer = "red";
    gameOver = false;
    statusText.textContent = "Player Red's Turn";
    createBoard();
});

createBoard();