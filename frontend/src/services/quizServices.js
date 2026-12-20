
const API_URL = "http://localhost:8080/api/quiz";

// Fetch saved quiz questions from MySQL
export const getQuizQuestions = async (topic, difficulty) => {
    const response = await fetch(
        `${API_URL}/questions?topic=${encodeURIComponent(topic)}&difficulty=${encodeURIComponent(difficulty)}`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch quiz questions");
    }

    return await response.json();
};

// Generate new quiz questions using AI
export const generateQuizQuestions = async (
    topic,
    difficulty,
    numberOfQuestions = 10
) => {
    const response = await fetch(`${API_URL}/generate`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            topic,
            difficulty,
            numberOfQuestions
        })
    });

    if (!response.ok) {
        const errorMessage = await response.text();
        throw new Error(
            errorMessage || "Failed to generate AI quiz questions"
        );
    }

    return await response.json();
};
