import { createBoard } from "./board.js";
import { updateScoreboard } from "./utils.js";
import { moveGhost } from "./ghosts.js";
import { handleDirectionInput } from "./pacman.js";

export function initializeState() {
  return {
    // DOM Elements
    grid: document.querySelector(".grid"),
    timerDisplay: document.getElementById("timer"),
    scoreDisplay: document.getElementById("score"),
    livesDisplay: document.getElementById("lives"),
    pauseMenu: document.getElementById("pause-menu"),

    // Game constants
    width: 28, // Width of the grid
    layout: [
      // Board layout array (e.g., walls, pac-dots, etc.)
      1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1,
      1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0,
      0, 0, 0, 0, 0, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1,
      1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 3, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 0,
      1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 3, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0,
      1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0,
      0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 1, 1, 1, 1, 0,
      1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1,
      1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1,
      0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
      0, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1,
      1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 1,
      1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 4, 1, 1, 1, 2, 2, 1, 1,
      1, 4, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 4, 4, 2, 2, 2,
      2, 2, 2, 4, 4, 1, 1, 0, 1, 1, 1, 1, 1, 1, 4, 4, 4, 4, 4, 4, 0, 0, 0, 4, 1,
      2, 2, 2, 2, 2, 2, 1, 4, 0, 0, 0, 4, 4, 4, 4, 4, 4, 1, 1, 1, 1, 1, 1, 0, 1,
      1, 4, 1, 2, 2, 2, 2, 2, 2, 1, 4, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1,
      1, 0, 1, 1, 4, 1, 1, 1, 1, 1, 1, 1, 1, 4, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1,
      1, 1, 1, 1, 0, 1, 1, 4, 1, 1, 1, 1, 1, 1, 1, 1, 4, 1, 1, 0, 1, 1, 1, 1, 1,
      1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 0, 0, 0, 0, 0,
      0, 0, 0, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1,
      0, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1,
      1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 3, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0,
      0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 3, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1,
      1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1,
      0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0,
      0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 0, 1,
      1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1,
      1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1,
      1, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
      0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1,
      1, 1, 1, 1, 1, 1, 1, 1, 1,
    ],

    // Game state variables
    squares: [], // Array to store DOM nodes of grid squares
    isPaused: false,
    timerInterval: null,
    flashInterval: null,
    timeElapsed: 0,
    score: 0,
    lives: 3,
    pacmanCurrentIndex: 490, // Pac-Man's starting position
    currentDirection: null, // Current direction of Pac-Man's movement
    movementInterval: null, // Interval for Pac-Man's continuous movement
    movementSpeed: 500, // Movement speed in milliseconds
    ghosts: [], // Array to store ghost objects
  };
}

// Restart the current level
export function restartLevel(state) {
  // Clear movement interval
  if (state.movementInterval) {
    clearInterval(state.movementInterval);
    state.movementInterval = null;
  }

  // Reset direction
  state.currentDirection = null;

  // Clear Pac-Man and ghosts
  state.squares[state.pacmanCurrentIndex].classList.remove("pac-man");
  state.ghosts.forEach((ghost) => {
    // Clear all ghost-related classes from current position
    state.squares[ghost.currentIndex].classList.remove(
      ghost.className,
      "ghost",
      "scared-ghost",
      "flashing"
    );
    clearInterval(ghost.timerId);
    ghost.timerId = null;
  });

  // Reset Pac-Man's position
  state.pacmanCurrentIndex = 490;
  state.squares[state.pacmanCurrentIndex].classList.add("pac-man");

  // Reset ghost positions and restart their movement
  state.ghosts.forEach((ghost) => {
    ghost.currentIndex = ghost.startIndex;
    ghost.state = "normal"; // Reset ghost state
    state.squares[ghost.currentIndex].classList.add(ghost.className, "ghost");
    moveGhost(state, ghost);
  });

  // Remove old event listener and add new one
  document.removeEventListener("keydown", (e) =>
    handleDirectionInput(state, e)
  );
  document.addEventListener("keydown", (e) => handleDirectionInput(state, e));
}

// Restart the entire game
export function restartGame(state) {
  location.reload(); // Reloads the page to completely reset the game
  state.isPaused = false;
  state.score = 0;
  state.lives = 3;
  state.timeElapsed = 0;

  // Clear timers and intervals
  clearInterval(state.timerInterval);
  state.ghosts.forEach((ghost) => clearInterval(ghost.timerId));

  // Reinitialize the board and characters
  createBoard(state);
  state.pacmanCurrentIndex = 490;
  state.squares[state.pacmanCurrentIndex].classList.add("pac-man");
  state.ghosts.forEach((ghost) => {
    ghost.currentIndex = ghost.startIndex;
    state.squares[ghost.currentIndex].classList.add(ghost.className, "ghost");
  });

  // Update scoreboard and restart game logic
  updateScoreboard(state);
  state.pauseMenu.classList.add("hidden");
  document.addEventListener("keydown", (e) => handleDirectionInput(state, e));
}
