const inputsContainer = document.getElementById('inputsContainer');
const startBtn = document.getElementById('startBtn');
const spinBtn = document.getElementById('spinBtn');
const autoBtn = document.getElementById('autoBtn');
const resetBtn = document.getElementById('resetBtn');
const playerList = document.getElementById('playerList');
const positionList = document.getElementById('positionList');
const resultAlert = document.getElementById('resultAlert');
const bracket = document.getElementById('bracket');

const defaultPlayers = [
  'Cristian',
  'Johan',
  'Pepe',
  'Geferson',
  'Kevin',
  'Philip',
  'Wilmer',
  'Luis',
  'Carlos',
  'Jean pierre',
  'Hector',
  'Stiven',
  'Juan rider',
  'Juan chefs',
  'Esteban',
  'Santiago'
];

let remainingPlayers = [];
let remainingPositions = [];
let assignments = {};
let spinning = false;

function createInputFields() {
  for (let i = 1; i <= 16; i += 1) {
    const field = document.createElement('div');
    field.className = 'input-group';
    const defaultValue = defaultPlayers[i - 1] || '';
    field.innerHTML = `
      <label for="player-${i}">Jugador ${i}</label>
      <input id="player-${i}" type="text" value="${defaultValue}" />
    `;
    inputsContainer.appendChild(field);
  }
}

function getParticipantNames() {
  const inputs = Array.from(document.querySelectorAll('#inputsContainer input'));
  return inputs.map((input) => input.value.trim()).filter(Boolean);
}

function renderRemaining() {
  playerList.innerHTML = '';
  positionList.innerHTML = '';

  remainingPlayers.forEach((player) => {
    const item = document.createElement('div');
    item.className = 'selection-item';
    item.textContent = player;
    playerList.appendChild(item);
  });

  remainingPositions.forEach((position) => {
    const item = document.createElement('div');
    item.className = 'selection-item';
    item.textContent = `Posición ${position}`;
    positionList.appendChild(item);
  });
}

function renderBracket() {
  bracket.innerHTML = '';
  const pairings = [];

  for (let match = 0; match < 8; match += 1) {
    const posA = match * 2 + 1;
    const posB = match * 2 + 2;
    pairings.push([assignments[posA], assignments[posB], posA, posB]);
  }

  pairings.forEach(([a, b, posA, posB], index) => {
    const matchCard = document.createElement('div');
    matchCard.className = 'match-card';
    matchCard.innerHTML = `
      <h3>Partido ${index + 1}</h3>
      <div class="player-item">${a || '<span class="no-match">Posición ' + posA + ' sin asignar</span>'}</div>
      <div class="player-item">${b || '<span class="no-match">Posición ' + posB + ' sin asignar</span>'}</div>
    `;
    bracket.appendChild(matchCard);
  });
}

function showResultAlert(player, position) {
  resultAlert.textContent = `Jugador seleccionado: ${player} — Posición octavos: ${position}`;
  resultAlert.classList.add('active');
  setTimeout(() => {
    resultAlert.classList.remove('active');
  }, 4200);
}

function startRoulette() {
  let names = getParticipantNames();
  if (names.length < 2) {
    alert('Agrega al menos 2 participantes para iniciar la selección.');
    return;
  }

  if (names.length > 16) {
    names = names.slice(0, 16);
    alert('Solo se usarán los primeros 16 participantes.');
  }

  remainingPlayers = [...names];
  remainingPositions = Array.from({ length: 16 }, (_, index) => index + 1);
  assignments = {};
  spinBtn.disabled = false;
  autoBtn.disabled = false;
  startBtn.disabled = true;
  renderRemaining();
  renderBracket();
  resultAlert.textContent = 'Listo. Gira siguiente o usa Generar todo.';
}

function chooseRandom(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function spinRoulette(auto = false) {
  if (spinning) return;
  if (remainingPlayers.length === 0 || remainingPositions.length === 0) {
    alert('No quedan participantes o posiciones disponibles. Reinicia para comenzar de nuevo.');
    spinBtn.disabled = true;
    autoBtn.disabled = true;
    return;
  }

  spinning = true;
  const duration = auto ? 1000 : 1600;
  const interval = 80;

  const intervalId = setInterval(() => {
    const currentPlayer = chooseRandom(remainingPlayers);
    const currentPosition = chooseRandom(remainingPositions);
    resultAlert.textContent = `Seleccionando... ${currentPlayer} - Posición ${currentPosition}`;
  }, interval);

  const finalPlayer = chooseRandom(remainingPlayers);
  const finalPosition = chooseRandom(remainingPositions);

  setTimeout(() => {
    clearInterval(intervalId);
    assignSelection(finalPlayer, finalPosition);
    spinning = false;

    if (remainingPlayers.length === 0 || remainingPositions.length === 0) {
      spinBtn.disabled = true;
      autoBtn.disabled = true;
      autoMode = false;
      resultAlert.textContent = 'Se completaron todas las asignaciones.';
      return;
    }

    if (auto) {
      setTimeout(() => spinRoulette(true), 400);
    }
  }, duration);
}

function assignSelection(player, position) {
  assignments[position] = player;
  remainingPlayers = remainingPlayers.filter((item) => item !== player);
  remainingPositions = remainingPositions.filter((item) => item !== position);
  renderRemaining();
  renderBracket();
  showResultAlert(player, position);
}

function autoSpinAll() {
  if (spinning) return;
  if (remainingPlayers.length === 0) return;
  autoMode = true;
  spinBtn.disabled = true;
  autoBtn.disabled = true;
  startBtn.disabled = true;
  spinRoulette(true);
}

function resetPage() {
  document.querySelectorAll('#inputsContainer input').forEach((input, index) => {
    input.value = defaultPlayers[index] || '';
  });
  remainingPlayers = [];
  remainingPositions = [];
  assignments = {};
  spinning = false;
  autoMode = false;
  playerList.innerHTML = '';
  positionList.innerHTML = '';
  bracket.innerHTML = '';
  startBtn.disabled = false;
  spinBtn.disabled = true;
  autoBtn.disabled = true;
  resultAlert.textContent = 'Presiona "Cargar jugadores" para comenzar.';
}

startBtn.addEventListener('click', startRoulette);
spinBtn.addEventListener('click', () => spinRoulette(false));
autoBtn.addEventListener('click', autoSpinAll);
resetBtn.addEventListener('click', resetPage);

createInputFields();
resetPage();
