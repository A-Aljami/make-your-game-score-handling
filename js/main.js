import { initializeState } from "./state.js";
import { createBoard } from "./board.js";
import { initializePacman } from "./pacman.js";
import { initializeGhosts } from "./ghosts.js";
import { setupGameplayListeners } from "./gameplay.js";
import { showStoryModal } from "./story.js";

document.addEventListener("DOMContentLoaded", async () => {
  // Show intro story before starting the game
  await showStoryModal("intro");

  // Initialize global state
  const state = initializeState();

  // Create the game board
  createBoard(state);

  // Initialize characters
  initializePacman(state);
  initializeGhosts(state);

  // Setup game listeners and mechanics
  setupGameplayListeners(state);
});
