
package com.example.wonder.wonderlern.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.wonder.wonderlern.entity.QuizResult;

public interface QuizResultRepository
        extends JpaRepository<QuizResult, Long> {

    List<QuizResult> findByUserIdOrderByAttemptedAtDesc(Long userId);
}
