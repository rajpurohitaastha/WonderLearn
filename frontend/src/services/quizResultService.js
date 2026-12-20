
const API_URL = "http://localhost:8080/api/quiz-results";

export const saveQuizResult = async (resultData) => {
    const response = await fetch(`${API_URL}/save`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(resultData)
    });

    if (!response.ok) {
        throw new Error("Failed to save quiz result");
    }

    return await response.json();
};

// Get quiz history of a student
export const getQuizHistory = async (userId) => {
    const response = await fetch(`${API_URL}/user/${userId}`);

    if (!response.ok) {
        throw new Error("Failed to fetch quiz history");
    }

    return await response.json();
};
