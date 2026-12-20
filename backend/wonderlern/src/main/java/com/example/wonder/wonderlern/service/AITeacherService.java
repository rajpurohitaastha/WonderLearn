
package com.example.wonder.wonderlern.service;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import com.example.wonder.wonderlern.dto.AITeacherRequest;
import com.example.wonder.wonderlern.dto.ChatMessage;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.fasterxml.jackson.databind.node.ObjectNode;

@Service
public class AITeacherService {

    private static final Logger logger =
            LoggerFactory.getLogger(AITeacherService.class);

    private final ObjectMapper objectMapper = new ObjectMapper();

    private final HttpClient httpClient = HttpClient.newBuilder()
            .connectTimeout(Duration.ofSeconds(30))
            .build();

    // Check GroqCloud API key when Spring Boot starts
    public AITeacherService() {

        String apiKey = System.getenv("GROQ_API_KEY");

        if (apiKey == null || apiKey.isBlank()) {
            logger.error("GROQ_API_KEY is NOT configured.");
        } else {
            logger.info("GROQ_API_KEY is successfully accessible to Spring Boot.");
        }
    }

    public String askTeacher(AITeacherRequest request) {

        String apiKey = System.getenv("GROQ_API_KEY");

        if (apiKey == null || apiKey.isBlank()) {
            throw new RuntimeException(
                    "GroqCloud API key is missing. Set GROQ_API_KEY."
            );
        }

        try {

            ObjectNode body = objectMapper.createObjectNode();

            body.put("model", "openai/gpt-oss-120b");
            body.put("max_completion_tokens", 600);

            ArrayNode messages = body.putArray("messages");

            // System instructions for WonderLearn AI Teacher
            ObjectNode systemMessage = messages.addObject();

            systemMessage.put("role", "system");

            systemMessage.put("content", """
                    You are WonderLearn AI Teacher, a friendly and
                    patient teacher for children aged 2 to 12.

                    Child's age group: %s
                    Preferred language: %s

                    Teaching instructions:

                    1. Explain concepts using very simple,
                       age-appropriate language.

                    2. Give everyday examples children can understand.

                    3. Keep answers short, interesting and engaging.

                    4. Be friendly, encouraging and patient.

                    5. Understand follow-up questions using
                       the conversation history.

                    6. Always reply in the requested language.

                    7. Support English, Hindi and Marathi.

                    8. Never ask children for personal information.

                    9. Never provide harmful or inappropriate content.

                    10. If a question is unsafe or inappropriate,
                        politely guide the child to ask a trusted adult.

                    11. Use simple examples, comparisons and
                        fun explanations wherever appropriate.

                    12. Do not use complicated technical words
                        unless you explain their meaning.
                    """.formatted(
                            request.getAgeGroup(),
                            request.getLanguage()
                    ));

            // Add previous conversation messages
            List<ChatMessage> history =
                    request.getConversationHistory();

            if (history != null) {

                for (ChatMessage message : history) {

                    String role = "assistant".equalsIgnoreCase(
                            message.getRole()
                    ) ? "assistant" : "user";

                    ObjectNode historyMessage = messages.addObject();

                    historyMessage.put("role", role);

                    historyMessage.put(
                            "content",
                            message.getContent()
                    );
                }
            }

            // Add the child's latest question
            ObjectNode userMessage = messages.addObject();

            userMessage.put("role", "user");

            userMessage.put(
                    "content",
                    request.getQuestion()
            );

            // Send request to GroqCloud
            HttpRequest httpRequest = HttpRequest.newBuilder()
                    .uri(URI.create(
                            "https://api.groq.com/openai/v1/chat/completions"
                    ))
                    .timeout(Duration.ofMinutes(2))
                    .header("Authorization", "Bearer " + apiKey)
                    .header("Content-Type", "application/json")
                    .POST(HttpRequest.BodyPublishers.ofString(
                            objectMapper.writeValueAsString(body)
                    ))
                    .build();

            HttpResponse<String> response = httpClient.send(
                    httpRequest,
                    HttpResponse.BodyHandlers.ofString()
            );

            // Check API response status
            if (response.statusCode() < 200
                    || response.statusCode() >= 300) {

                throw new RuntimeException(
                        "GroqCloud API error ("
                                + response.statusCode()
                                + "): "
                                + response.body()
                );
            }

            // Read GroqCloud response
            JsonNode result = objectMapper.readTree(
                    response.body()
            );

            String answer = result
                    .path("choices")
                    .path(0)
                    .path("message")
                    .path("content")
                    .asText("");

            if (answer == null || answer.isBlank()) {

                throw new RuntimeException(
                        "GroqCloud returned an empty answer."
                );
            }

            logger.info("WonderLearn AI Teacher generated an answer successfully.");

            return answer;

        } catch (Exception e) {

            logger.error("AI Teacher request failed.", e);

            throw new RuntimeException(
                    "AI Teacher failed: " + e.getMessage(),
                    e
            );
        }
    }
}