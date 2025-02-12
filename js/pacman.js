import { checkForGameOver, checkForWin } from "./gameplay.js";
import { startFlashing } from "./ghosts.js";

export function initializePacman(state) {
  state.pacmanCurrentIndex = 490; // Pac-Man's starting position
  state.squares[state.pacmanCurrentIndex].classList.add("pac-man");
}

// Move Pac-Man
export function movePacman(state) {
  if (state.isPaused || !state.currentDirection) return;

  const { width, squares, pacmanCurrentIndex, layout } = state;

  // Remove Pac-Man from the current square
  squares[pacmanCurrentIndex].classList.remove("pac-man");

  // Determine the new position based on the current direction
  let newIndex = pacmanCurrentIndex;
  switch (state.currentDirection) {
    case "left":
      if (
        pacmanCurrentIndex % width !== 0 &&
        !squares[pacmanCurrentIndex - 1].classList.contains("wall")
      ) {
        newIndex = pacmanCurrentIndex - 1;
      }
      if (pacmanCurrentIndex - 1 === 363) newIndex = 391; // Wrap around tunnel
      break;
    case "up":
      if (
        pacmanCurrentIndex - width >= 0 &&
        !squares[pacmanCurrentIndex - width].classList.contains("wall")
      ) {
        newIndex = pacmanCurrentIndex - width;
      }
      break;
    case "right":
      if (
        pacmanCurrentIndex % width < width - 1 &&
        !squares[pacmanCurrentIndex + 1].classList.contains("wall")
      ) {
        newIndex = pacmanCurrentIndex + 1;
      }
      if (pacmanCurrentIndex + 1 === 392) newIndex = 364; // Wrap around tunnel
      break;
    case "down":
      if (
        pacmanCurrentIndex + width < width * width &&
        !squares[pacmanCurrentIndex + width].classList.contains("wall")
      ) {
        newIndex = pacmanCurrentIndex + width;
      }
      break;
  }

  // Update Pac-Man's current position
  state.pacmanCurrentIndex = newIndex;

  // Add Pac-Man to the new square
  const pacmanSquare = squares[state.pacmanCurrentIndex];
  pacmanSquare.classList.add("pac-man");

  // Rotate Pac-Man for the current direction
  switch (state.currentDirection) {
    case "right":
      pacmanSquare.style.transform = "rotate(0deg)";
      break;
    case "down":
      pacmanSquare.style.transform = "rotate(90deg)";
      break;
    case "left":
      pacmanSquare.style.transform = "rotate(180deg)";
      break;
    case "up":
      pacmanSquare.style.transform = "rotate(270deg)";
      break;
  }

  // Handle gameplay interactions
  pacDotEaten(state);
  powerPelletEaten(state);
  checkForGameOver(state);
  checkForWin(state);
}

// Handle direction input
export function handleDirectionInput(state, e) {
  if (state.isPaused) return;

  switch (e.key) {
    case "ArrowLeft":
      startMovement(state, "left");
      break;
    case "ArrowUp":
      startMovement(state, "up");
      break;
    case "ArrowRight":
      startMovement(state, "right");
      break;
    case "ArrowDown":
      startMovement(state, "down");
      break;
  }
}

// Start continuous movement in the specified direction
function startMovement(state, direction) {
  // Only change direction if it's different from current direction
  //if (state.currentDirection === direction) return;

  state.currentDirection = direction;

  // Clear any existing interval before starting a new one
  if (state.movementInterval) {
    clearInterval(state.movementInterval);
    state.movementInterval = null;
  }

  movePacman(state); // Move immediately

  // Only create new interval if one doesn't exist
  // if (!state.movementInterval) {
  //   state.movementInterval = setInterval(
  //     () => movePacman(state),
  //     state.movementSpeed
  //   );
  // }
}

// Stop continuous movement
export function stopMovement(state) {
  clearInterval(state.movementInterval);
  state.movementInterval = null;
  state.currentDirection = null;
}

// Eat pac-dot
function pacDotEaten(state) {
  const { squares, pacmanCurrentIndex, layout } = state;
  if (squares[pacmanCurrentIndex].classList.contains("pac-dot")) {
    state.score++;
    state.scoreDisplay.textContent = state.score;

    // Remove pac-dot permanently
    layout[pacmanCurrentIndex] = 4; // Mark the square as empty
    squares[pacmanCurrentIndex].classList.remove("pac-dot");
  }
}

// Eat power pellet
function powerPelletEaten(state) {
  const { squares, pacmanCurrentIndex, layout, ghosts } = state;

  if (squares[pacmanCurrentIndex].classList.contains("power-pellet")) {
    state.score += 10;
    state.scoreDisplay.textContent = state.score;

    // Scare ghosts
    startFlashing(state);

    // Remove power pellet permanently
    layout[pacmanCurrentIndex] = 4;
    squares[pacmanCurrentIndex].classList.remove("power-pellet");
  }
}

export { startMovement };
