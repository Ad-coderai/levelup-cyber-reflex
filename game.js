const cells = document.querySelectorAll('.cell');
const scoreEl = document.getElementById('score');
const comboEl = document.getElementById('combo');
const timerEl = document.getElementById('timer');
const bestEl = document.getElementById('best');
const statusEl = document.getElementById('status');
const startBtn = document.getElementById('startBtn');

let score = 0;
let combo = 1;
let timeLeft = 30;
let bestScore = Number(localStorage.getItem('cyberBest')) || 0;
let activeCell = null;
let activeType = null;
let gameLoop = null;
let countdown = null;
let isPlaying = false;

bestEl.textContent = bestScore;

function clearBoard() {
  cells.forEach(c => c.className = 'cell');
  activeCell = null;
  activeType = null;
}

function spawnNode() {
  clearBoard();
  const randomIdx = Math.floor(Math.random() * cells.length);
  const roll = Math.random();

  if (roll < 0.65) activeType = 'cyan';
  else if (roll < 0.85) activeType = 'gold';
  else activeType = 'trap';

  activeCell = cells[randomIdx];
  activeCell.classList.add(activeType);
}

function handleCellClick(e) {
  if (!isPlaying) return;
  const clicked = e.target;

  if (clicked !== activeCell) {
    combo = 1;
    comboEl.textContent = `x${combo}`;
    return;
  }

  if (activeType === 'cyan') {
    score += 10 * combo;
    combo = Math.min(combo + 1, 5);
    statusEl.textContent = `Nice! +${10 * (combo - 1 || 1)} pts`;
  } else if (activeType === 'gold') {
    score += 30 * combo;
    combo = Math.min(combo + 1, 5);
    statusEl.textContent = `BONUS GOLD! +${30 * (combo - 1 || 1)} pts`;
  } else if (activeType === 'trap') {
    score = Math.max(0, score - 15);
    combo = 1;
    statusEl.textContent = 'TRAP HIT! -15 pts & combo reset!';
  }

  scoreEl.textContent = score;
  comboEl.textContent = `x${combo}`;
  clearBoard();
}

function endGame() {
  isPlaying = false;
  clearInterval(gameLoop);
  clearInterval(countdown);
  clearBoard();
  startBtn.disabled = false;
  startBtn.textContent = 'PLAY AGAIN';

  if (score > bestScore) {
    bestScore = score;
    localStorage.setItem('cyberBest', bestScore);
    bestEl.textContent = bestScore;
    statusEl.textContent = `NEW HIGH SCORE: ${score}!`;
  } else {
    statusEl.textContent = `Time's up! Final Score: ${score}`;
  }
}

function startGame() {
  score = 0;
  combo = 1;
  timeLeft = 30;
  isPlaying = true;

  scoreEl.textContent = '0';
  comboEl.textContent = 'x1';
  timerEl.textContent = '30s';
  statusEl.textContent = 'GO! Hit Cyan & Gold, avoid Red!';
  startBtn.disabled = true;

  spawnNode();
  gameLoop = setInterval(spawnNode, 750);

  countdown = setInterval(() => {
    timeLeft--;
    timerEl.textContent = `${timeLeft}s`;
    if (timeLeft <= 0) endGame();
  }, 1000);
}

cells.forEach(cell => cell.addEventListener('click', handleCellClick));
startBtn.addEventListener('click', startGame);