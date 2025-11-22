const grid = document.getElementById('grid');
const startBtn = document.getElementById('startBtn');
const message = document.getElementById('message');

let pattern = [];
let userSequence = [];
let clickable = false;

// Crear la cuadrícula 4x4
for (let i = 0; i < 16; i++) {
    const cell = document.createElement('div');
    cell.classList.add('cell');
    cell.dataset.index = i;
    grid.appendChild(cell);

    cell.addEventListener('click', () => {
        if (!clickable) return;

        const index = parseInt(cell.dataset.index);
        userSequence.push(index);

        if (index === pattern[userSequence.length - 1]) {
            cell.classList.add('correct');
            if (userSequence.length === pattern.length) {
                message.textContent = '¡Ganaste!';
                clickable = false;
            }
        } else {
            cell.classList.add('wrong');
            message.textContent = '¡Error! Intenta de nuevo.';
            clickable = false;
            setTimeout(resetGame, 1000);
        }
    });
}

// Función para mostrar el patrón
startBtn.addEventListener('click', async () => {
    resetGame();
    pattern = generatePattern(3);
    await showPattern(pattern);
    clickable = true;
});

// Generar patrón aleatorio
function generatePattern(length) {
    const arr = [];
    while (arr.length < length) {
        const rand = Math.floor(Math.random() * 16);
        if (!arr.includes(rand)) arr.push(rand);
    }
    return arr;
}

// Mostrar patrón visualmente
async function showPattern(arr) {
    for (const index of arr) {
        const cell = grid.children[index];
        cell.classList.add('lit');
        await new Promise(r => setTimeout(r, 1000));
        cell.classList.remove('lit');
        await new Promise(r => setTimeout(r, 300));
    }
}

// Reiniciar el juego
function resetGame() {
    userSequence = [];
    pattern = [];
    message.textContent = '';
    clickable = false;

    for (const cell of grid.children) {
        cell.classList.remove('correct', 'wrong', 'lit');
    }
}
