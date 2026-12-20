
const API_URL = "http://localhost:8080/api/rewards";

export const awardQuizReward = async (userId, quizResultId) => {
  const response = await fetch(
    `${API_URL}/award?userId=${userId}&quizResultId=${quizResultId}`,
    { method: "POST" }
  );

  if (!response.ok) {
    throw new Error("Failed to award quiz stars");
  }

  return await response.json();
};

export const getUserRewards = async (userId) => {
  const response = await fetch(`${API_URL}/user/${userId}`);

  if (!response.ok) {
    throw new Error("Failed to fetch rewards");
  }

  return await response.json();
};

export const awardMemoryGameReward = async (userId, gameSessionId) => {
  const response = await fetch(
    `${API_URL}/memory-game/complete?userId=${userId}&gameSessionId=${gameSessionId}`,
    { method: "POST" }
  );

  if (!response.ok) {
    throw new Error("Failed to award Memory Game stars");
  }

  return await response.json();
};
