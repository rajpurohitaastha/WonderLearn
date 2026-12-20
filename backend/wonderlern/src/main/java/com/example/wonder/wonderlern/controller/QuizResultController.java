
package com.example.wonder.wonderlern.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.wonder.wonderlern.entity.QuizResult;
import com.example.wonder.wonderlern.repository.QuizResultRepository;
import com.example.wonder.wonderlern.service.QuizResultService;

@RestController
@RequestMapping("/api/quiz-results")
@CrossOrigin(origins = "http://localhost:5173")
public class QuizResultController {

    private final QuizResultService quizResultService;
    private final QuizResultRepository quizResultRepository;

    public QuizResultController(
            QuizResultService quizResultService,
            QuizResultRepository quizResultRepository) {

        this.quizResultService = quizResultService;
        this.quizResultRepository = quizResultRepository;
    }

    @PostMapping("/save")
    public ResponseEntity<QuizResult> saveResult(
            @RequestBody QuizResult result) {

        QuizResult savedResult = quizResultService.saveResult(
                result.getUserId(),
                result.getTopic(),
                result.getDifficulty(),
                result.getTotalQuestions(),
                result.getCorrectAnswers(),
                result.getScore()
        );

        return ResponseEntity.ok(savedResult);
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<QuizResult>> getQuizHistory(
            @PathVariable Long userId) {

        List<QuizResult> history =
                quizResultRepository
                .findByUserIdOrderByAttemptedAtDesc(userId);

        return ResponseEntity.ok(history);
    }
}
