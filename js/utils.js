// Format time from seconds to mm:ss
export function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, "0")}:${secs
    .toString()
    .padStart(2, "0")}`;
}

// Update the game scoreboard
export function updateScoreboard(state) {
  // Update current game stats
  state.timerDisplay.textContent = formatTime(state.timeElapsed);
  state.scoreDisplay.textContent = state.score;
  state.livesDisplay.textContent = state.lives;

  // Update live high scores
  updateLiveScores();
}

// Fetch and update live scores
async function updateLiveScores() {
  try {
    const response = await fetch(
      "http://localhost:8080/api/scores?page=1&limit=5"
    );
    const data = await response.json();

    const tbody = document.querySelector("#live-scores tbody");
    tbody.innerHTML = "";

    data.scores.forEach((score) => {
      const row = tbody.insertRow();
      row.innerHTML = `
        <td>${score.rank}</td>
        <td>${score.name}</td>
        <td>${score.score}</td>
        <td>${score.time}</td>
      `;
    });
  } catch (error) {
    console.error("Error updating live scores:", error);
  }
}

// Initial load of high scores
document.addEventListener("DOMContentLoaded", () => {
  updateLiveScores();
});
