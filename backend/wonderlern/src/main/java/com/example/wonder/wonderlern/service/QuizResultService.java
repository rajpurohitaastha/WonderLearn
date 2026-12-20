
package com.example.wonder.wonderlern.service;

import java.time.LocalDateTime;

import org.springframework.stereotype.Service;

import com.example.wonder.wonderlern.entity.QuizResult;
import com.example.wonder.wonderlern.repository.QuizResultRepository;

@Service
public class QuizResultService {

    private final QuizResultRepository quizResultRepository;

    public QuizResultService(QuizResultRepository quizResultRepository) {
        this.quizResultRepository = quizResultRepository;
    }

    public QuizResult saveResult(
            Long userId,
            String topic,
            String difficulty,
            int totalQuestions,
            int correctAnswers,
            int score) {

        QuizResult result = new QuizResult();

        result.setUserId(userId);
        result.setTopic(topic);
        result.setDifficulty(difficulty);
        result.setTotalQuestions(totalQuestions);
        result.setCorrectAnswers(correctAnswers);
        result.setScore(score);
        result.setAttemptedAt(LocalDateTime.now());

        return quizResultRepository.save(result);
    }
}
