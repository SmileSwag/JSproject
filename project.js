let currentPosition = 1;
let rollCount = 0;
const winningSquare = 30;

const teleports = {
  15: 5,
  29: 2,
  8: 27,
};
const gameOverSquares = [19, 28, 11];

function nameupdate(customName) {
  const playerDisplay = document.querySelector(".player p");
  if (!playerDisplay) return;

  const savedName = (
    customName ??
    localStorage.getItem("goldRushPlayerName") ??
    ""
  ).trim();
  playerDisplay.textContent = savedName ? savedName.toUpperCase() : "PLAYER 1";
}

function saveScoreToLeaderboard(playerName, totalMoves) {
  const cleanName = (playerName || "PLAYER 1").trim().toUpperCase();
  const scoreboard = JSON.parse(
    localStorage.getItem("goldRushScoreboard") || "[]",
  );

  scoreboard.push({
    name: cleanName,
    moves: totalMoves,
  });

  scoreboard.sort((a, b) => a.moves - b.moves);
  localStorage.setItem("goldRushScoreboard", JSON.stringify(scoreboard));
}

function initGame() {
  const rollButton = document.getElementById("roll-dice");
  const rollDisplay = document.querySelector(".points p");
  const diceSprite = document.getElementById("dice-sprite");
  const allBoxes = document.querySelectorAll(".boxes");

  if (!rollButton || allBoxes.length === 0) return;

  const TILE_SIZE = 48;
  const GOLD_ROW_Y = -(10 * TILE_SIZE);
  const SPIN_ROW_Y = -(14 * TILE_SIZE);
  let isRolling = false;

  function showDiceFace(faceNumber) {
    if (!diceSprite) return;
    const colX = -((faceNumber - 1) * TILE_SIZE);
    diceSprite.style.backgroundPosition = `${colX}px ${GOLD_ROW_Y}px`;
  }

  function animateDiceRoll(finalRoll, onComplete) {
    if (!diceSprite) {
      onComplete();
      return;
    }

    let frame = 0;
    const totalFrames = 10;

    const interval = setInterval(() => {
      const colX = -((frame % 6) * TILE_SIZE);
      diceSprite.style.backgroundPosition = `${colX}px ${SPIN_ROW_Y}px`;
      frame++;

      if (frame >= totalFrames) {
        clearInterval(interval);
        showDiceFace(finalRoll);
        onComplete();
      }
    }, 65);
  }

  function updateBoardUI() {
    allBoxes.forEach((box) => {
      const boxNumber = parseInt(box.textContent, 10);
      const isCurrent = boxNumber === currentPosition;

      box.classList.toggle("active-player", isCurrent);
      const existingToken = box.querySelector(".player-token");
      if (existingToken) {
        existingToken.remove();
      }

      if (isCurrent) {
        const token = document.createElement("img");
        token.className = "player-token";
        token.src = "assets/Warrior_Idle_01.png";
        token.alt = "Player character";
        box.appendChild(token);
      }
    });
  }

  function resetGame() {
    currentPosition = 1;
    rollCount = 0;
    if (rollDisplay) {
      rollDisplay.textContent = "Roll number";
    }
    showDiceFace(1);
    updateBoardUI();
  }

  showDiceFace(1);
  updateBoardUI();

  rollButton.addEventListener("click", () => {
    if (isRolling) return;
    isRolling = true;
    rollButton.disabled = true;

    const diceRoll = Math.floor(Math.random() * 6) + 1;

    animateDiceRoll(diceRoll, () => {
      isRolling = false;
      rollButton.disabled = false;
      rollCount += 1;

      if (rollDisplay) {
        rollDisplay.textContent = `Rolled: ${diceRoll} (Moves: ${rollCount})`;
      }

      const nextPosition = currentPosition + diceRoll;

      if (nextPosition > winningSquare) {
        if (rollDisplay) {
          rollDisplay.textContent = `Rolled: ${diceRoll} (Need exact roll!) | Moves: ${rollCount}`;
        }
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
        if (rollDisplay) {
          rollDisplay.textContent = `Rolled: ${diceRoll} | Teleported ${currentPosition} ➔ ${destination}! | Moves: ${rollCount}`;
        }
        currentPosition = destination;
      }

      updateBoardUI();

      if (currentPosition === winningSquare) {
        const finalMoves = rollCount;
        const currentPlayer =
          localStorage.getItem("goldRushPlayerName") || "PLAYER 1";

        localStorage.setItem("goldRushLastMoves", String(finalMoves));
        saveScoreToLeaderboard(currentPlayer, finalMoves);

        setTimeout(() => {
          resetGame();
          window.location.href = "winning.html";
        }, 300);
      }
    });
  });
}

function renderScoreboard() {
  const table = document.getElementById("leaderboard-table");
  if (!table) return;

  const scoreboard = JSON.parse(
    localStorage.getItem("goldRushScoreboard") || "[]",
  );

  for (let i = 1; i <= 3; i++) {
    const rankCell = document.getElementById(`rank-${i}`);
    const playerCell = document.getElementById(`player-${i}`);
    const movesCell = document.getElementById(`moves-${i}`);

    const entry = scoreboard[i - 1];
    rankCell.textContent = `#${i}`;
    playerCell.textContent = entry ? entry.name : "-";
    movesCell.textContent = entry ? entry.moves : "-";
  }
}

function displayTotalMoves() {
  const movesElement = document.getElementById("moves");
  if (!movesElement) return;

  const lastMoves = localStorage.getItem("goldRushLastMoves");
  movesElement.textContent = lastMoves !== null ? lastMoves : "0";
}

document.addEventListener("DOMContentLoaded", () => {
  nameupdate();
  initGame();
  renderScoreboard();
  displayTotalMoves();
});
