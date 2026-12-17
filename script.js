let highscore = 0;
let score = 20;
let secretNumber = generateSecretNumber();
let isGameOver = false;
let guesses = [];

const numberEl = document.querySelector('.number');
const guessInput = document.querySelector('.guess');
const checkBtn = document.querySelector('.check');
const againBtn = document.querySelector('.again');
const scoreEl = document.querySelector('.score');
const highscoreEl = document.querySelector('.highscore');
const scoreBarEl = document.querySelector('.score-bar');
const statusBoxEl = document.querySelector('.status-box');
const messageEl = document.querySelector('.message');
const gameCardEl = document.querySelector('.game-card');
const glowPrimaryEl = document.querySelector('.glow-primary');
const glowSecondaryEl = document.querySelector('.glow-secondary');
const guessHistoryEl = document.querySelector('.guess-history');

const STATUS_VARIANTS = {
  default: {
    box: 'border-white/10 bg-white/[0.03]',
    text: 'text-slate-200',
  },
  hint: {
    box: 'border-cyan-400/25 bg-cyan-500/10',
    text: 'text-cyan-200',
  },
  warn: {
    box: 'border-amber-400/30 bg-amber-500/10',
    text: 'text-amber-200',
  },
  win: {
    box: 'border-emerald-400/40 bg-emerald-500/15',
    text: 'text-emerald-200',
  },
  loss: {
    box: 'border-rose-400/40 bg-rose-500/15',
    text: 'text-rose-200',
  },
};

function generateSecretNumber() {
  return Math.trunc(Math.random() * 20) + 1;
}

function setStatus(message, variant = 'default') {
  const styles = STATUS_VARIANTS[variant];
  messageEl.textContent = message;
  statusBoxEl.className = `status-box rounded-2xl border px-4 py-3.5 transition-colors duration-300 ${styles.box}`;
  messageEl.className = `message text-base font-semibold ${styles.text}`;
}

function triggerAnimation(el, animationClass) {
  el.classList.remove(animationClass);
  void el.offsetWidth;
  el.classList.add(animationClass);
}

function updateScoreUI() {
  scoreEl.textContent = score;
  scoreBarEl.style.width = `${(score / 20) * 100}%`;

  let barColor = 'from-cyan-400 to-blue-500';
  if (score <= 5) {
    barColor = 'from-rose-500 to-orange-500';
  } else if (score <= 10) {
    barColor = 'from-amber-400 to-orange-500';
  }
  scoreBarEl.className = `score-bar h-full rounded-full bg-gradient-to-r transition-all duration-300 ${barColor}`;
}

function renderGuessHistory() {
  if (guesses.length === 0) {
    guessHistoryEl.innerHTML = '<span class="text-slate-600">—</span>';
    return;
  }

  guessHistoryEl.innerHTML = guesses
    .slice(-5)
    .map(item => {
      const badgeColor =
        item.dir === 'high'
          ? 'border-rose-400/25 bg-rose-500/10 text-rose-300'
          : 'border-cyan-400/25 bg-cyan-500/10 text-cyan-300';
      const arrow = item.dir === 'high' ? '↓' : '↑';
      return `<span class="inline-flex items-center gap-0.5 rounded-md border px-1.5 py-0.5 ${badgeColor}">${item.value}${arrow}</span>`;
    })
    .join('');
}

function setThemeState(state) {
  if (state === 'win') {
    gameCardEl.classList.remove('border-white/10', 'border-rose-400/30');
    gameCardEl.classList.add('border-emerald-400/40');
    glowPrimaryEl.className =
      'glow-primary pointer-events-none fixed -top-32 -left-32 h-96 w-96 rounded-full bg-emerald-500/25 blur-3xl transition-colors duration-700';
    glowSecondaryEl.className =
      'glow-secondary pointer-events-none fixed -right-32 -bottom-32 h-96 w-96 rounded-full bg-teal-400/25 blur-3xl transition-colors duration-700';
    numberEl.className =
      'number flex h-28 w-36 items-center justify-center rounded-2xl border border-emerald-400/50 bg-emerald-500/15 font-mono text-5xl font-bold text-emerald-300 shadow-lg shadow-emerald-500/25 ring-2 ring-emerald-400/30 transition-all duration-500 sm:h-32 sm:w-40 sm:text-6xl';
    return;
  }

  if (state === 'loss') {
    gameCardEl.classList.remove('border-white/10', 'border-emerald-400/40');
    gameCardEl.classList.add('border-rose-400/30');
    glowPrimaryEl.className =
      'glow-primary pointer-events-none fixed -top-32 -left-32 h-96 w-96 rounded-full bg-rose-500/25 blur-3xl transition-colors duration-700';
    glowSecondaryEl.className =
      'glow-secondary pointer-events-none fixed -right-32 -bottom-32 h-96 w-96 rounded-full bg-orange-500/20 blur-3xl transition-colors duration-700';
    numberEl.className =
      'number flex h-28 w-28 items-center justify-center rounded-2xl border border-rose-400/50 bg-rose-500/15 font-mono text-5xl font-bold text-rose-300 shadow-lg shadow-rose-500/20 ring-1 ring-rose-400/30 transition-all duration-500 sm:h-32 sm:w-32 sm:text-6xl';
    return;
  }

  gameCardEl.classList.remove('border-emerald-400/40', 'border-rose-400/30');
  gameCardEl.classList.add('border-white/10');
  glowPrimaryEl.className =
    'glow-primary pointer-events-none fixed -top-32 -left-32 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl transition-colors duration-700';
  glowSecondaryEl.className =
    'glow-secondary pointer-events-none fixed -right-32 -bottom-32 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl transition-colors duration-700';
  numberEl.className =
    'number flex h-28 w-28 items-center justify-center rounded-2xl border border-white/15 bg-slate-950/90 font-mono text-5xl font-bold text-slate-100 shadow-inner shadow-black/60 ring-1 ring-white/5 transition-all duration-500 sm:h-32 sm:w-32 sm:text-6xl';
}

function endGame(won) {
  isGameOver = true;
  guessInput.disabled = true;
  checkBtn.disabled = true;
  numberEl.textContent = secretNumber;
  setThemeState(won ? 'win' : 'loss');
  triggerAnimation(numberEl, 'animate-pop');
}

function handleCheck() {
  if (isGameOver) return;

  const rawValue = guessInput.value.trim();
  const guess = Number(rawValue);

  if (!rawValue || Number.isNaN(guess)) {
    setStatus('⛔️ Enter a number first!', 'warn');
    triggerAnimation(guessInput, 'animate-shake');
    guessInput.focus();
    return;
  }

  if (guess < 1 || guess > 20) {
    setStatus('⚠️ Pick a number between 1 and 20!', 'warn');
    triggerAnimation(guessInput, 'animate-shake');
    guessInput.select();
    return;
  }

  if (guess === secretNumber) {
    setStatus('🎉 Correct Number!', 'win');
    endGame(true);

    if (score > highscore) {
      highscore = score;
      highscoreEl.textContent = highscore;
    }
    return;
  }

  guesses.push({ value: guess, dir: guess > secretNumber ? 'high' : 'low' });
  renderGuessHistory();

  if (score > 1) {
    score--;
    updateScoreUI();
    setStatus(guess > secretNumber ? '📈 Too high!' : '📉 Too low!', 'hint');
    triggerAnimation(guessInput, 'animate-shake');
    guessInput.value = '';
    guessInput.focus();
  } else {
    score = 0;
    updateScoreUI();
    setStatus('💥 You lost the game!', 'loss');
    endGame(false);
  }
}

function cleanValues() {
  score = 20;
  secretNumber = generateSecretNumber();
  isGameOver = false;
  guesses = [];

  setThemeState('default');
  setStatus('Start guessing...', 'default');
  updateScoreUI();
  renderGuessHistory();

  numberEl.textContent = '?';
  guessInput.value = '';
  guessInput.disabled = false;
  checkBtn.disabled = false;
  guessInput.focus();
}

checkBtn.addEventListener('click', handleCheck);
againBtn.addEventListener('click', cleanValues);
guessInput.addEventListener('keydown', event => {
  if (event.key === 'Enter') handleCheck();
});
