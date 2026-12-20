
package com.example.wonder.wonderlern.service;

import java.time.LocalDateTime;
import java.util.UUID;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.wonder.wonderlern.entity.QuizResult;
import com.example.wonder.wonderlern.entity.Reward;
import com.example.wonder.wonderlern.repository.QuizResultRepository;
import com.example.wonder.wonderlern.repository.RewardRepository;

@Service
public class RewardService {

    private final RewardRepository rewardRepository;
    private final QuizResultRepository quizResultRepository;

    public RewardService(RewardRepository rewardRepository,
                         QuizResultRepository quizResultRepository) {
        this.rewardRepository = rewardRepository;
        this.quizResultRepository = quizResultRepository;
    }

    @Transactional
    public Reward awardQuizReward(Long userId, Long quizResultId) {

        var existingReward = rewardRepository.findByQuizResultId(quizResultId);

        if (existingReward.isPresent()) {
            return existingReward.get();
        }

        QuizResult quizResult = quizResultRepository.findById(quizResultId)
                .orElseThrow(() -> new IllegalArgumentException("Quiz result not found"));

        if (!userId.equals(quizResult.getUserId())) {
            throw new IllegalArgumentException("Quiz result does not belong to this user");
        }

        Reward reward = new Reward();
        reward.setUserId(userId);
        reward.setQuizResultId(quizResultId);
        reward.setStars(10);
        reward.setReason("Quiz completed");
        reward.setEarnedAt(LocalDateTime.now());

        return rewardRepository.save(reward);
    }

    @Transactional
    public Reward awardMemoryGameReward(Long userId, String gameSessionId) {

        var existingReward = rewardRepository.findByGameSessionId(gameSessionId);

        if (existingReward.isPresent()) {
            return existingReward.get();
        }

        Reward reward = new Reward();
        reward.setUserId(userId);
        reward.setGameSessionId(gameSessionId);
        reward.setStars(10);
        reward.setReason("Memory Game completed");
        reward.setEarnedAt(LocalDateTime.now());

        return rewardRepository.save(reward);
    }

    public String createGameSessionId() {
        return UUID.randomUUID().toString();
    }
}
