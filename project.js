let currentPosition = 1;
const winningSquare = 30;

const teleports = {
    15: 5,
    29: 2,
    8: 27
};
const gameOverSquares = [28, 19];

const rollButton = document.getElementById('roll-dice');
const rollDisplay = document.querySelector('.points p');
const allBoxes = document.querySelectorAll('.boxes');

updateBoardUI();

rollButton.addEventListener('click', () => {

    const diceRoll = Math.floor(Math.random() * 6) + 1;
    rollDisplay.textContent = `Rolled: ${diceRoll}`;

    let nextPosition = currentPosition + diceRoll;

    if (nextPosition > winningSquare) {
        rollDisplay.textContent = `Rolled: ${diceRoll} (Need exact roll!)`;
        return;
    }

    currentPosition = nextPosition;


    if (gameOverSquares.includes(currentPosition)) {
        updateBoardUI();
        setTimeout(() => {
            window.location.href = "gameover.html";
        }, 400);
        return;
    }

    if (teleports[currentPosition]) {
        const destination = teleports[currentPosition];
        rollDisplay.textContent = `Rolled: ${diceRoll} | Teleported ${currentPosition} ➔ ${destination}!`;
        currentPosition = destination;
    }

    updateBoardUI();

    if (currentPosition === winningSquare) {
        setTimeout(() => {
            alert("🎉 Congratulations! You found the Gold Rush treasure!");
            resetGame();
        }, 300);
    }
});

function updateBoardUI() {
    allBoxes.forEach(box => {
        const boxNumber = parseInt(box.textContent, 10);
        const isCurrent = boxNumber === currentPosition;

        box.classList.toggle('active-player', isCurrent);
        const existingToken = box.querySelector('.player-token');
        if (existingToken) {
            existingToken.remove();
        }

        if (isCurrent) {
            const token = document.createElement('span');
            token.className = 'player-token';
            token.textContent = 'P';
            box.appendChild(token);
        }
    });
}

function resetGame() {
    currentPosition = 1;
    rollDisplay.textContent = "Roll number";
    updateBoardUI();
}
