// Whack-a-Mole — main game logic (Updated 3x3 grid + slower speed)

const gameConfig = {
  moleCount: 9,
  scorePerHit: 10,
  scorePerMiss: -2,
  durations: { 
    easy: 1200, 
    medium: 900, 
    hard: 700 
  },
};

let state = {
  score: 0,
  timeLeft: 30,
  isPlaying: false,
  activeHole: null,
  spawnTimer: null,
  countdownTimer: null,
  difficulty: 'easy',
  holes: [],
  lastClicked: null,
};

const startScreen = document.getElementById('start-screen');
const gameScreen = document.getElementById('game-screen');
const gameoverScreen = document.getElementById('gameover-screen');
const board = document.getElementById('board');
const scoreEl = document.getElementById('score');
const timeEl = document.getElementById('time');
const diffLabel = document.getElementById('diff-label');

const startBtn = document.getElementById('start-btn');
const instructionsBtn = document.getElementById('instructions-btn');
const howto = document.getElementById('howto');
const pauseBtn = document.getElementById('pause-btn');
const endBtn = document.getElementById('end-btn');
const replayBtn = document.getElementById('replay-btn');
const backBtn = document.getElementById('back-btn');

const difficultySelect = document.getElementById('difficulty');
const durationInput = document.getElementById('duration');

function randInt(max){ return Math.floor(Math.random()*max); }

function beep(f=440, d=0.06, type='sine'){
  try{
    const ctx = new (window.AudioContext||window.webkitAudioContext)();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.value = f;
    o.connect(g); g.connect(ctx.destination);
    g.gain.setValueAtTime(0.0001, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.2, ctx.currentTime+0.01);
    o.start();
    setTimeout(()=>{ 
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime+d); 
      o.stop(ctx.currentTime+d+0.02); 
      ctx.close(); 
    }, d*1000);
  }catch(e){}
}

function updateHUD(){
  scoreEl.textContent = state.score;
  timeEl.textContent = state.timeLeft;
  diffLabel.textContent = state.difficulty;
}

function createBoard(){
  board.innerHTML = "";
  state.holes = [];
  for(let i=0;i<9;i++){
    const hole = document.createElement('div');
    hole.className = 'hole';
    hole.dataset.index = i;
    hole.innerHTML = '<div class="mole"><div class="face">🐹</div></div>';
    hole.addEventListener('click', onHoleClick);
    board.appendChild(hole);
    state.holes.push(hole);
  }
}

function popMole(){
  if(!state.isPlaying) return;
  let idx;
  do{
    idx = randInt(9);
  } while(idx === state.activeHole);

  const hole = state.holes[idx];
  state.activeHole = idx;

  hole.classList.add('up');
  beep(600,0.06,'square');

  const visibleDuration = gameConfig.durations[state.difficulty];

  setTimeout(()=>{
    hole.classList.remove('up');
    if(state.activeHole === idx) state.activeHole = null;
  }, visibleDuration);
}

function startSpawning(){
  clearInterval(state.spawnTimer);
  const interval = gameConfig.durations[state.difficulty] * 1.1;
  state.spawnTimer = setInterval(popMole, interval);
}

function onHoleClick(e){
  if(!state.isPlaying) return;
  const hole = e.currentTarget;
  const up = hole.classList.contains('up');

  if(up){
    state.score += 10;
    hole.classList.remove('up');
    state.activeHole = null;
    beep(900,0.07,'sine');
  } else {
    state.score -= 2;
    beep(180,0.08,'sine');
  }
  updateHUD();
}

function startCountdown(){
  clearInterval(state.countdownTimer);
  state.countdownTimer = setInterval(()=>{
    if(!state.isPlaying) return;
    state.timeLeft--;
    updateHUD();
    if(state.timeLeft <= 0){
      endGame();
    }
  },1000);
}

function startGame(){
  state.score = 0;
  state.timeLeft = Number(durationInput.value) || 30;
  state.isPlaying = true;
  state.difficulty = difficultySelect.value;
  updateHUD();

  startScreen.classList.remove('active');
  gameoverScreen.classList.remove('active');
  gameScreen.classList.add('active');

  createBoard();
  popMole();
  startSpawning();
  startCountdown();
}

function endGame(){
  state.isPlaying = false;
  clearInterval(state.spawnTimer);
  clearInterval(state.countdownTimer);
  state.holes.forEach(h=>h.classList.remove('up'));
  gameScreen.classList.remove('active');
  gameoverScreen.classList.add('active');
  document.getElementById('final-score').textContent = `Your final score: ${state.score}`;
  beep(260,0.18,'sawtooth');
}

startBtn.addEventListener('click', startGame);
instructionsBtn.addEventListener('click', ()=> howto.classList.toggle('hidden'));
pauseBtn.addEventListener('click', ()=>{});
endBtn.addEventListener('click', endGame);
replayBtn.addEventListener('click', startGame);
backBtn.addEventListener('click', ()=>{
  state.isPlaying = false;
  clearInterval(state.spawnTimer);
  clearInterval(state.countdownTimer);
  gameScreen.classList.remove('active');
  gameoverScreen.classList.remove('active');
  startScreen.classList.add('active');
});

updateHUD();
createBoard();
