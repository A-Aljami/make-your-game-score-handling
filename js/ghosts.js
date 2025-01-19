import { checkForGameOver } from "./gameplay.js"; // Only import what's needed

// Ghost class definition
export class Ghost {
  constructor(className, startIndex, speed) {
    this.className = className;
    this.startIndex = startIndex;
    this.speed = speed;
    this.currentIndex = startIndex;
    this.timerId = null;
    this.state = "normal"; // 'normal' or 'scared'
  }
}

// Initialize ghosts and add them to the grid
export function initializeGhosts(state) {
  const ghosts = [
    new Ghost("blinky", 348, 250),
    new Ghost("pinky", 376, 400),
    new Ghost("inky", 351, 300),
    new Ghost("clyde", 379, 500),
  ];

  state.ghosts = ghosts;

  ghosts.forEach((ghost) => {
    state.squares[ghost.currentIndex].classList.add(ghost.className, "ghost");
    moveGhost(state, ghost); // Start moving each ghost
  });
}

// Move a single ghost
export function moveGhost(state, ghost) {
  const directions = [-1, 1, state.width, -state.width];
  let direction = directions[Math.floor(Math.random() * directions.length)];

  ghost.timerId = setInterval(() => {
    if (
      !state.squares[ghost.currentIndex + direction].classList.contains(
        "wall"
      ) &&
      !state.squares[ghost.currentIndex + direction].classList.contains("ghost")
    ) {
      // Remove ghost's current appearance
      state.squares[ghost.currentIndex].classList.remove(
        ghost.className,
        "ghost",
        "scared-ghost",
        "flashing"
      );

      // Restore pac-dots or power-pellets if present
      if (state.layout[ghost.currentIndex] === 0) {
        state.squares[ghost.currentIndex].classList.add("pac-dot");
      } else if (state.layout[ghost.currentIndex] === 3) {
        state.squares[ghost.currentIndex].classList.add("power-pellet");
      }

      // Move ghost to the new position
      ghost.currentIndex += direction;

      // Add ghost classes in the correct order
      state.squares[ghost.currentIndex].classList.add("ghost");

      // Add either scared-ghost or normal ghost class based on state
      if (ghost.state === "scared") {
        state.squares[ghost.currentIndex].classList.add("scared-ghost");
      } else {
        state.squares[ghost.currentIndex].classList.add(ghost.className);
      }
    } else {
      direction = directions[Math.floor(Math.random() * directions.length)];
    }

    // Check if Pac-Man and ghost collide
    if (state.squares[ghost.currentIndex].classList.contains("pac-man")) {
      checkForGameOver(state);
    }
  }, ghost.speed);
}

// Start ghost flashing effect
export function startFlashing(state) {
  if (state.isPaused) return;

  clearInterval(state.flashInterval);

  // Set all ghosts to scared state
  state.ghosts.forEach((ghost) => {
    ghost.state = "scared";
    const ghostSquare = state.squares[ghost.currentIndex];
    ghostSquare.classList.remove(ghost.className);
    ghostSquare.classList.add("scared-ghost");
  });

  // Add timeout to return to normal after 10 seconds
  setTimeout(() => {
    unScareGhosts(state);
  }, 10000);
}

// Reset ghosts to normal state
export function unScareGhosts(state) {
  state.ghosts.forEach((ghost) => {
    ghost.state = "normal";
    const ghostSquare = state.squares[ghost.currentIndex];
    ghostSquare.classList.remove("scared-ghost", "flashing");
    ghostSquare.classList.add(ghost.className);
  });
}
