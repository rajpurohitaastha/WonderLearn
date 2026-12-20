
package com.example.wonder.wonderlern.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.wonder.wonderlern.entity.Reward;

@Repository
public interface RewardRepository extends JpaRepository<Reward, Long> {

    List<Reward> findByUserIdOrderByEarnedAtDesc(Long userId);

    Optional<Reward> findByQuizResultId(Long quizResultId);

    Optional<Reward> findByGameSessionId(String gameSessionId);

    int countByUserId(Long userId);
}
