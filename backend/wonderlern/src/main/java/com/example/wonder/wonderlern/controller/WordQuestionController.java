
package com.example.wonder.wonderlern.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.wonder.wonderlern.entity.WordQuestion;
import com.example.wonder.wonderlern.service.WordQuestionService;

@RestController
@RequestMapping("/api/word-game")
@CrossOrigin(origins = "http://localhost:5173")
public class WordQuestionController {

    private final WordQuestionService wordQuestionService;

    public WordQuestionController(WordQuestionService wordQuestionService) {
        this.wordQuestionService = wordQuestionService;
    }

    @GetMapping("/questions")
    public List<WordQuestion> getQuestions(
            @RequestParam String difficulty) {

        return wordQuestionService.getQuestions(difficulty);
    }
}
