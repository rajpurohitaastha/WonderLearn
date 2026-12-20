
package com.example.wonder.wonderlern.service;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;

import com.example.wonder.wonderlern.dto.GeneratedQuestion;
import com.example.wonder.wonderlern.dto.QuizResponse;
import com.example.wonder.wonderlern.entity.QuizQuestion;
import com.example.wonder.wonderlern.repository.QuizQuestionRepository;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.fasterxml.jackson.databind.node.ObjectNode;

@Service
public class AIQuizService {

    private final QuizQuestionRepository quizQuestionRepository;
    private final ObjectMapper objectMapper;

    private final HttpClient httpClient = HttpClient.newBuilder()
            .connectTimeout(Duration.ofSeconds(30))
            .build();

    public AIQuizService(
            QuizQuestionRepository quizQuestionRepository,
            ObjectMapper objectMapper) {

        this.quizQuestionRepository = quizQuestionRepository;
        this.objectMapper = objectMapper;
    }

    public QuizResponse generateQuestions(
            String topic,
            String difficulty,
            int numberOfQuestions) {

        String apiKey = System.getenv("GROQ_API_KEY");

        if (apiKey == null || apiKey.isBlank()) {
            throw new IllegalStateException(
                    "GroqCloud API key is not configured.");
        }

        if (topic == null || topic.isBlank()) {
            throw new IllegalArgumentException("Topic is required.");
        }

        if (difficulty == null || difficulty.isBlank()) {
            throw new IllegalArgumentException("Difficulty is required.");
        }

        if (numberOfQuestions < 1 || numberOfQuestions > 20) {
            throw new IllegalArgumentException(
                    "Generate between 1 and 20 questions.");
        }

        try {

            ObjectNode body = objectMapper.createObjectNode();

            body.put("model", "openai/gpt-oss-120b");
            body.put("max_completion_tokens", 3000);

            ObjectNode responseFormat =
                    body.putObject("response_format");

            responseFormat.put("type", "json_object");

            ArrayNode messages = body.putArray("messages");

            ObjectNode systemMessage = messages.addObject();

            systemMessage.put("role", "system");

            systemMessage.put("content", """
                    You are WonderLearn AI Quiz Generator.

                    Create educational multiple-choice questions
                    for children aged 2 to 12.

                    Follow these difficulty guidelines:

                    Beginner:
                    Suitable for ages 2 to 4.
                    Use very simple words and basic concepts.

                    Easy:
                    Suitable for ages 5 to 7.
                    Use simple questions and familiar concepts.

                    Medium:
                    Suitable for ages 8 to 10.
                    Use age-appropriate reasoning and knowledge.

                    Advanced:
                    Suitable for ages 11 to 12.
                    Use more challenging concepts and reasoning.

                    Rules:
                    1. Generate exactly the requested number of questions.
                    2. Every question must have exactly four options.
                    3. Every question must have one correct answer.
                    4. The correctAnswer must exactly match one option.
                    5. Questions must be educational and factually accurate.
                    6. Do not repeat questions.
                    7. Use simple, child-friendly language.
                    8. Do not include harmful or inappropriate content.
                    9. Do not include explanations or extra fields.

                    Return ONLY valid JSON in this format:

                    {
                      "questions": [
                        {
                          "question": "Question text",
                          "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
                          "correctAnswer": "Option 1"
                        }
                      ]
                    }
                    """);

            ObjectNode userMessage = messages.addObject();

            userMessage.put("role", "user");

            userMessage.put("content",
                    "Generate " + numberOfQuestions
                    + " questions for the topic: " + topic
                    + ". Difficulty level: " + difficulty + ".");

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

            if (response.statusCode() < 200
                    || response.statusCode() >= 300) {

                throw new RuntimeException(
                        "GroqCloud API error: "
                        + response.statusCode()
                        + " - " + response.body()
                );
            }

            JsonNode apiResult =
                    objectMapper.readTree(response.body());

            String generatedText = apiResult
                    .path("choices")
                    .path(0)
                    .path("message")
                    .path("content")
                    .asText("");

            if (generatedText.isBlank()) {
                throw new IllegalStateException(
                        "GroqCloud returned an empty response.");
            }

            JsonNode root = objectMapper.readTree(generatedText);

            JsonNode questionsArray = root.path("questions");

            if (!questionsArray.isArray()
                    || questionsArray.size() != numberOfQuestions) {

                throw new IllegalStateException(
                        "AI did not generate the requested number of questions.");
            }

            List<GeneratedQuestion> generatedQuestions =
                    new ArrayList<>();

            for (JsonNode item : questionsArray) {

                String questionText =
                        item.path("question").asText("").trim();

                JsonNode optionsNode = item.path("options");

                String correctAnswer =
                        item.path("correctAnswer").asText("").trim();

                if (questionText.isBlank()
                        || !optionsNode.isArray()
                        || optionsNode.size() != 4
                        || correctAnswer.isBlank()) {

                    throw new IllegalStateException(
                            "AI generated an invalid question.");
                }

                List<String> options = new ArrayList<>();

                for (JsonNode option : optionsNode) {

                    String optionText = option.asText("").trim();

                    if (optionText.isBlank()) {
                        throw new IllegalStateException(
                                "AI generated an empty option.");
                    }

                    options.add(optionText);
                }

                if (!options.contains(correctAnswer)) {
                    throw new IllegalStateException(
                            "Correct answer does not match any option.");
                }

                GeneratedQuestion generatedQuestion =
                        new GeneratedQuestion();

                generatedQuestion.setQuestion(questionText);
                generatedQuestion.setOptions(options);
                generatedQuestion.setCorrectAnswer(correctAnswer);

                QuizQuestion quizQuestion = new QuizQuestion();

                quizQuestion.setTopic(topic);
                quizQuestion.setDifficulty(difficulty);
                quizQuestion.setQuestion(questionText);

                quizQuestion.setOptions(
                        objectMapper.writeValueAsString(options));

                quizQuestion.setCorrectAnswer(correctAnswer);

                quizQuestionRepository.save(quizQuestion);

                generatedQuestions.add(generatedQuestion);
            }

            return new QuizResponse(
                    topic,
                    difficulty,
                    generatedQuestions
            );

        } catch (Exception e) {

            throw new IllegalStateException(
                    "Failed to generate or save AI quiz questions: "
                    + e.getMessage(),
                    e
            );
        }
    }
}
