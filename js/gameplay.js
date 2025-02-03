import { updateScoreboard } from "./utils.js";
import { restartLevel, restartGame } from "./state.js";
import { startFlashing, moveGhost } from "./ghosts.js";
import { movePacman, handleDirectionInput } from "./pacman.js";
import { showNameInputModal } from "./scoreboard.js";
import { showStoryModal } from "./story.js";

export function setupGameplayListeners(state) {
  const continueButton = document.getElementById("continue");
  const restartButton = document.getElementById("restart");

  // Show the intro story when the game starts
  showStoryModal("intro").then(() => {
    // Start the timer when game initializes
    startTimer(state);
  });

  // Listen for pause and continue buttons
  continueButton.addEventListener("click", () => {
    console.log("Continue button clicked");
    resumeGame(state);
  });
  restartButton.addEventListener("click", () => restartGame(state));

  // Listen for keyboard inputs
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (state.isPaused) {
        resumeGame(state);
      } else {
        pauseGame(state);
      }
    } else {
      handleDirectionInput(state, e); // Handle Pac-Man's movement direction
    }
  });
}

// Initialize Pac-Man's movement
function initializePacmanMovement(state) {
  if (state.movementInterval) return;
  state.movementInterval = setInterval(() => {
    if (!state.isPaused && state.currentDirection) {
      movePacman(state);
    }
  }, state.movementSpeed);
}

// Pause the game
export function pauseGame(state) {
  if (state.isPaused) return;
  state.isPaused = true;
  clearInterval(state.timerInterval);
  clearInterval(state.flashInterval);
  state.ghosts.forEach((ghost) => clearInterval(ghost.timerId));
  clearInterval(state.movementInterval); // Stop Pac-Man's movement
  document.getElementById("pause-menu").classList.remove("hidden");
}

// Resume the game
export function resumeGame(state) {
  if (!state.isPaused) return;
  state.isPaused = false;
  startFlashing(state); // Resume ghost flashing
  startTimer(state); // Resume the timer
  state.ghosts.forEach((ghost) => moveGhost(state, ghost)); // Restart ghost movements
  restartPacmanMovement(state); // Resume Pac-Man's movement
  document.getElementById("pause-menu").classList.add("hidden");
}

// Timer logic
export function startTimer(state) {
  // Clear any existing timer first
  clearInterval(state.timerInterval);
  state.timerInterval = null;
  state.timerInterval = setInterval(() => {
    if (!state.isPaused) {
      state.timeElapsed++;
      updateScoreboard(state);
    }
  }, 1000);
}

// Restart Pac-Man's movement after resuming
function restartPacmanMovement(state) {
  clearInterval(state.movementInterval);
  state.movementInterval = null; // Reset the interval reference
  initializePacmanMovement(state);
}

// Check for game over
export function checkForGameOver(state) {
  state.ghosts.forEach((ghost) => {
    if (state.pacmanCurrentIndex === ghost.currentIndex) {
      if (ghost.state !== "scared") {
        state.lives--;
        updateScoreboard(state);
        if (state.lives <= 0) {
          state.ghosts.forEach((ghost) => clearInterval(ghost.timerId));
          clearInterval(state.timerInterval);
          clearInterval(state.movementInterval);
          // Show defeat story modal
          showStoryModal("defeat").then(() => {
            showNameInputModal(state);
          });
        } else {
          // Show life lost story modal
          showStoryModal("lifeLost", state.lives).then(() => {
            // Reset ghost states when losing a life
            state.ghosts.forEach((ghost) => {
              ghost.state = "normal";
              clearInterval(state.flashInterval);
              state.squares[ghost.currentIndex].classList.remove(
                "scared-ghost",
                "flashing"
              );
            });
            restartLevel(state);
          });
        }
      } else {
        eatGhost(state, ghost);
      }
    }
  });
}

// Check for win
export function checkForWin(state) {
  const remainingPacDots = state.squares.filter((square) =>
    square.classList.contains("pac-dot")
  );
  if (remainingPacDots.length === 0) {
    state.ghosts.forEach((ghost) => clearInterval(ghost.timerId));
    clearInterval(state.timerInterval);
    clearInterval(state.movementInterval);
    // Show victory story modal
    showStoryModal("victory").then(() => {
      showNameInputModal(state);
    });
  }
}

// What happens when Pac-Man eats a ghost
export function eatGhost(state, ghost) {
  state.score += 200;
  updateScoreboard(state);
  state.squares[ghost.currentIndex].classList.remove(
    ghost.className,
    "ghost",
    "scared-ghost"
  );
  ghost.currentIndex = ghost.startIndex;
  state.squares[ghost.currentIndex].classList.add(ghost.className, "ghost");
  ghost.state = "normal";
}
