
package com.example.wonder.wonderlern.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.wonder.wonderlern.entity.WordQuestion;

public interface WordQuestionRepository
        extends JpaRepository<WordQuestion, Long> {

    List<WordQuestion> findByDifficulty(String difficulty);

}
