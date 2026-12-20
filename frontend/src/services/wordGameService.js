
const API_URL = "http://localhost:8080/api/word-game";

export const getWordQuestions = async (difficulty) => {
    const response = await fetch(
        `${API_URL}/questions?difficulty=${difficulty}`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch word questions");
    }

    return await response.json();
};
