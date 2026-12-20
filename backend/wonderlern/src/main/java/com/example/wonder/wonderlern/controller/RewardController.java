
package com.example.wonder.wonderlern.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.wonder.wonderlern.entity.Reward;
import com.example.wonder.wonderlern.repository.RewardRepository;
import com.example.wonder.wonderlern.service.RewardService;

@RestController
@RequestMapping("/api/rewards")
@CrossOrigin(origins = "http://localhost:5173")
public class RewardController {

    private final RewardService rewardService;
    private final RewardRepository rewardRepository;

    public RewardController(RewardService rewardService,
                            RewardRepository rewardRepository) {
        this.rewardService = rewardService;
        this.rewardRepository = rewardRepository;
    }

    @PostMapping("/award")
    public ResponseEntity<Reward> awardReward(
            @RequestParam Long userId,
            @RequestParam Long quizResultId) {

        Reward reward = rewardService.awardQuizReward(userId, quizResultId);
        return ResponseEntity.ok(reward);
    }

    @PostMapping("/memory-game/complete")
    public ResponseEntity<Reward> awardMemoryGameReward(
            @RequestParam Long userId,
            @RequestParam String gameSessionId) {

        Reward reward = rewardService.awardMemoryGameReward(userId, gameSessionId);
        return ResponseEntity.ok(reward);
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Reward>> getUserRewards(
            @PathVariable Long userId) {

        List<Reward> rewards =
                rewardRepository.findByUserIdOrderByEarnedAtDesc(userId);

        return ResponseEntity.ok(rewards);
    }
}
