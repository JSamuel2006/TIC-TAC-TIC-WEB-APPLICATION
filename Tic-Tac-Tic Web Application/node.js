const board = document.getElementById('board');
const info = document.getElementById('info');
const modeSelect = document.querySelectorAll('input[name="mode"]');
let squares = [];
let currentPlayer = 'X';
let gameActive = true;
let mode = 'player';

function createBoard() {
    board.innerHTML = '';
    squares = new Array(9).fill('');
    for (let i = 0; i < 9; i++) {
        const btn = document.createElement('button');
        btn.classList.add('square');
        btn.dataset.index = i;
        btn.onclick = () => handleMove(i);
        board.appendChild(btn);
    }
    updateInfo("Player X's turn.");
}

function handleMove(idx) {
    if (!gameActive || squares[idx] !== '') return;
    squares[idx] = currentPlayer;
    board.children[idx].textContent = currentPlayer;
    board.children[idx].style.cursor = 'not-allowed';
    const winner = checkWinner();
    if (winner || isBoardFull()) {
        gameActive = false;
        updateInfo(winner ? `Player ${winner} wins!` : "It's a draw!");
        return;
    }
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    updateInfo(`Player ${currentPlayer}'s turn.`);
    if (mode === 'computer' && currentPlayer === 'O' && gameActive) {
        setTimeout(() => computerMove(), 600);
    }
}

function computerMove() {
    let emptyIndices = squares.map((val, i) => val === '' ? i : null).filter(i => i !== null);
    if (gameActive && emptyIndices.length > 0) {
        const idx = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
        handleMove(idx);
    }
}

function checkWinner() {
    const wins = [
        [0,1,2],[3,4,5],[6,7,8], // rows
        [0,3,6],[1,4,7],[2,5,8], // cols
        [0,4,8],[2,4,6]          // diags
    ];
    for (const line of wins) {
        const [a, b, c] = line;
        if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
            return squares[a];
        }
    }
    return null;
}

function isBoardFull() {
    return squares.every(s => s !== '');
}

function restartGame() {
    currentPlayer = 'X';
    gameActive = true;
    createBoard();
}

function updateInfo(msg) {
    info.textContent = msg;
}

modeSelect.forEach(radio => {
    radio.addEventListener('change', function() {
        mode = this.value;
        restartGame();
    });
});

// Initial board setup
createBoard();