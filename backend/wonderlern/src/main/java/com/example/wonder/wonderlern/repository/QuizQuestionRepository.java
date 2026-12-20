
package com.example.wonder.wonderlern.repository;


import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.wonder.wonderlern.entity.QuizQuestion;


public interface QuizQuestionRepository
        extends JpaRepository<QuizQuestion, Long> {

	List<QuizQuestion> findByTopicAndDifficulty(
	        String topic,
	        String difficulty
	);
}
