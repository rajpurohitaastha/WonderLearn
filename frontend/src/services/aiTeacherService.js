
const API_URL = "http://localhost:8080/api/ai-teacher";

// Ask AI Teacher
export const askAITeacher = async (requestData) => {
  const response = await fetch(`${API_URL}/ask`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(requestData),
  });

  const responseText = await response.text();

  console.log("AI Teacher Status:", response.status);
  console.log("AI Teacher Response:", responseText);

  let data;

  try {
    data = JSON.parse(responseText);
  } catch (error) {
    throw new Error("Backend returned an invalid response. Check Eclipse console.");
  }

  if (!response.ok) {
    throw new Error(data.message || data.error || "AI request failed");
  }

  return data;
};

// Save chat message
export const saveChatMessage = async (messageData) => {
  const response = await fetch(`${API_URL}/history/save`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(messageData),
  });

  if (!response.ok) {
    throw new Error("Failed to save chat message");
  }

  return await response.json();
};

// Get one conversation
export const getChatHistory = async (userId, conversationId) => {
  const response = await fetch(
    `${API_URL}/history/${encodeURIComponent(conversationId)}?userId=${encodeURIComponent(userId)}`
  );

  if (!response.ok) {
    throw new Error("Failed to load chat history");
  }

  return await response.json();
};

// Get all conversations
export const getAllConversations = async (userId) => {
  const response = await fetch(
    `${API_URL}/history/all?userId=${encodeURIComponent(userId)}`
  );

  if (!response.ok) {
    throw new Error("Failed to load conversations");
  }

  return await response.json();
};
