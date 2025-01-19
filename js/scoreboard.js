const API_URL = "http://localhost:8080/api/scores";
const SCORES_PER_PAGE = 5;

export async function submitScore(name, score, timeElapsed) {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        score,
        time: formatTime(timeElapsed),
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to submit score");
    }

    return await response.json();
  } catch (error) {
    console.error("Error submitting score:", error);
    return null;
  }
}

export async function getScores(page = 1) {
  try {
    const response = await fetch(
      `${API_URL}?page=${page}&limit=${SCORES_PER_PAGE}`
    );
    if (!response.ok) {
      throw new Error("Failed to fetch scores");
    }
    return await response.json();
  } catch (error) {
    console.error("Error fetching scores:", error);
    return null;
  }
}

export function showNameInputModal(state) {
  const modal = document.getElementById("name-input-modal");
  const input = document.getElementById("player-name");
  const submitBtn = document.getElementById("submit-score");

  modal.classList.remove("hidden");
  input.focus();

  submitBtn.onclick = async () => {
    const name = input.value.trim();
    if (name) {
      modal.classList.add("hidden");
      const result = await submitScore(name, state.score, state.timeElapsed);
      if (result) {
        showScoreboard(result.rank, result.percentile);
      }
    }
  };
}

export async function showScoreboard(playerRank, percentile) {
  const modal = document.getElementById("scoreboard-modal");
  const tbody = document.querySelector("#high-scores tbody");
  const playerRankDiv = document.getElementById("player-rank");
  const pageInfo = document.getElementById("page-info");
  const prevBtn = document.getElementById("prev-page");
  const nextBtn = document.getElementById("next-page");

  let currentPage = 1;
  let totalPages = 1;

  async function updateScoreboard(page) {
    const data = await getScores(page);
    if (!data) return;

    totalPages = Math.ceil(data.total / SCORES_PER_PAGE);
    pageInfo.textContent = `Page ${page}/${totalPages}`;

    tbody.innerHTML = "";
    data.scores.forEach((score, index) => {
      const row = tbody.insertRow();
      row.innerHTML = `
                <td>${score.rank}</td>
                <td>${score.name}</td>
                <td>${score.score}</td>
                <td>${score.time}</td>
            `;
    });
  }

  // Set up pagination
  prevBtn.onclick = () => {
    if (currentPage > 1) {
      currentPage--;
      updateScoreboard(currentPage);
    }
  };

  nextBtn.onclick = () => {
    if (currentPage < totalPages) {
      currentPage++;
      updateScoreboard(currentPage);
    }
  };

  // Show player's rank and percentile
  if (playerRank) {
    playerRankDiv.textContent = `Congrats! You are in the top ${percentile}%, on the ${playerRank}${getRankSuffix(
      playerRank
    )} position.`;
  }

  modal.classList.remove("hidden");
  await updateScoreboard(1);
}

function getRankSuffix(rank) {
  if (rank % 10 === 1 && rank !== 11) return "st";
  if (rank % 10 === 2 && rank !== 12) return "nd";
  if (rank % 10 === 3 && rank !== 13) return "rd";
  return "th";
}

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, "0")}:${secs
    .toString()
    .padStart(2, "0")}`;
}
