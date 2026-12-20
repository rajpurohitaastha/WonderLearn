
package com.example.wonder.wonderlern.controller;

import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.wonder.wonderlern.dto.QuizResponse;
import com.example.wonder.wonderlern.entity.QuizQuestion;
import com.example.wonder.wonderlern.repository.QuizQuestionRepository;
import com.example.wonder.wonderlern.service.AIQuizService;

@RestController
@RequestMapping("/api/quiz")
@CrossOrigin(origins = "http://localhost:5173")
public class QuizController {
	
	private final QuizQuestionRepository quizQuestionRepository;

    private final AIQuizService aiQuizService;

    public QuizController(
            AIQuizService aiQuizService,
            QuizQuestionRepository quizQuestionRepository) {

        this.aiQuizService = aiQuizService;
        this.quizQuestionRepository = quizQuestionRepository;
    }

    @PostMapping("/generate")
    public ResponseEntity<QuizResponse> generateQuiz(
            @RequestBody Map<String, Object> request) {

        String topic = (String) request.get("topic");
        String difficulty = (String) request.get("difficulty");

        int numberOfQuestions =
                ((Number) request.get("numberOfQuestions")).intValue();

        QuizResponse quiz = aiQuizService.generateQuestions(
                topic,
                difficulty,
                numberOfQuestions
        );

        return ResponseEntity.ok(quiz);
    }
    
    @GetMapping("/questions")
    public ResponseEntity<List<QuizQuestion>> getQuestions(
            @RequestParam String topic,
            @RequestParam String difficulty) {

        List<QuizQuestion> questions =
                quizQuestionRepository.findByTopicAndDifficulty(
                        topic,
                        difficulty
                );

        return ResponseEntity.ok(questions);
    }
}
