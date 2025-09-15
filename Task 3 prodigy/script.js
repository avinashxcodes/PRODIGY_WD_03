// Game state
let board = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = 'X';
let gameActive = true;
let gameMode = 'pvp'; // 'pvp' or 'pvc'

// DOM elements
const cells = document.querySelectorAll('.cell');
const statusDisplay = document.getElementById('status');
const resetButton = document.getElementById('reset');
const pvpButton = document.getElementById('pvp');
const pvcButton = document.getElementById('pvc');

// Winning conditions
const winningConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
    [0, 4, 8], [2, 4, 6]             // diagonals
];

// Initialize game
function initGame() {
    board = ['', '', '', '', '', '', '', '', ''];
    currentPlayer = 'X';
    gameActive = true;
    statusDisplay.textContent = `Player ${currentPlayer}'s Turn`;
    
    cells.forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('x', 'o', 'win');
    });
}

// Handle cell click
function handleCellClick(e) {
    const clickedCell = e.target;
    const clickedCellIndex = parseInt(clickedCell.getAttribute('data-index'));
    
    // If cell already used or game not active, ignore
    if (board[clickedCellIndex] !== '' || !gameActive) return;
    
    // Process the move
    makeMove(clickedCell, clickedCellIndex);
    
    // If playing against computer and game is still active
    if (gameMode === 'pvc' && gameActive && currentPlayer === 'O') {
        setTimeout(makeComputerMove, 500);
    }
}

// Make a move
function makeMove(cell, index) {
    board[index] = currentPlayer;
    cell.textContent = currentPlayer;
    cell.classList.add(currentPlayer.toLowerCase());
    
    // Check for win or draw
    if (checkWin()) {
        statusDisplay.textContent = `Player ${currentPlayer} Wins!`;
        gameActive = false;
        highlightWinningCells();
        return;
    }
    
    if (checkDraw()) {
        statusDisplay.textContent = "Game Ended in a Draw!";
        gameActive = false;
        return;
    }
    
    // Switch player
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    statusDisplay.textContent = `Player ${currentPlayer}'s Turn`;
}

// Computer move (simple AI)
function makeComputerMove() {
    if (!gameActive) return;
    
    // Try to win if possible
    for (let i = 0; i < board.length; i++) {
        if (board[i] === '') {
            board[i] = 'O';
            if (checkWin(true)) {
                makeMove(document.querySelector(`[data-index="${i}"]`), i);
                return;
            }
            board[i] = '';
        }
    }
    
    // Block player from winning
    for (let i = 0; i < board.length; i++) {
        if (board[i] === '') {
            board[i] = 'X';
            if (checkWin(true)) {
                board[i] = 'O';
                makeMove(document.querySelector(`[data-index="${i}"]`), i);
                return;
            }
            board[i] = '';
        }
    }
    
    // Take center if available
    if (board[4] === '') {
        makeMove(document.querySelector('[data-index="4"]'), 4);
        return;
    }
    
    // Take a random available spot
    const availableSpots = board.map((spot, index) => spot === '' ? index : null).filter(val => val !== null);
    if (availableSpots.length > 0) {
        const randomSpot = availableSpots[Math.floor(Math.random() * availableSpots.length)];
        makeMove(document.querySelector(`[data-index="${randomSpot}"]`), randomSpot);
    }
}

// Check for win
function checkWin(simulate = false) {
    for (let i = 0; i < winningConditions.length; i++) {
        const [a, b, c] = winningConditions[i];
        if (board[a] !== '' && board[a] === board[b] && board[a] === board[c]) {
            if (!simulate) {
                winningCells = [a, b, c];
            }
            return true;
        }
    }
    return false;
}

// Highlight winning cells
function highlightWinningCells() {
    for (let i = 0; i < winningConditions.length; i++) {
        const [a, b, c] = winningConditions[i];
        if (board[a] !== '' && board[a] === board[b] && board[a] === board[c]) {
            document.querySelector(`[data-index="${a}"]`).classList.add('win');
            document.querySelector(`[data-index="${b}"]`).classList.add('win');
            document.querySelector(`[data-index="${c}"]`).classList.add('win');
            break;
        }
    }
}

// Check for draw
function checkDraw() {
    return !board.includes('');
}

// Change game mode
function changeGameMode(mode) {
    gameMode = mode;
    if (mode === 'pvp') {
        pvpButton.classList.add('active');
        pvcButton.classList.remove('active');
    } else {
        pvpButton.classList.remove('active');
        pvcButton.classList.add('active');
    }
    initGame();
}

// Event listeners
cells.forEach(cell => cell.addEventListener('click', handleCellClick));
resetButton.addEventListener('click', initGame);
pvpButton.addEventListener('click', () => changeGameMode('pvp'));
pvcButton.addEventListener('click', () => changeGameMode('pvc'));

// Initialize game
initGame();