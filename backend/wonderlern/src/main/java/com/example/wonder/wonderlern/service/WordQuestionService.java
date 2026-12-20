
package com.example.wonder.wonderlern.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.wonder.wonderlern.entity.WordQuestion;
import com.example.wonder.wonderlern.repository.WordQuestionRepository;

import jakarta.annotation.PostConstruct;

@Service
public class WordQuestionService {

    private final WordQuestionRepository repository;

    public WordQuestionService(WordQuestionRepository repository) {
        this.repository = repository;
    }

    @PostConstruct
    public void addDefaultQuestions() {

        if (repository.count() > 0) {
            return;
        }

        addWord("CAT", "🐱", "T,A,C", "Easy", "A pet animal that says meow.");
        addWord("DOG", "🐶", "G,D,O", "Easy", "A pet animal that barks.");
        addWord("SUN", "☀️", "N,S,U", "Easy", "It shines in the sky.");

        addWord("APPLE", "🍎", "P,A,L,P,E", "Medium", "A fruit that can be red.");
        addWord("TIGER", "🐯", "G,T,E,R,I", "Medium", "A wild animal with stripes.");
        addWord("FLOWER", "🌸", "W,F,R,O,E,L", "Medium", "A beautiful part of a plant.");

        addWord("RAINBOW", "🌈", "B,R,A,O,W,I,N", "Hard", "It has seven colours.");
        addWord("ELEPHANT", "🐘", "P,H,E,L,A,N,T,E", "Hard", "The largest land animal.");
        addWord("COMPUTER", "💻", "P,U,C,O,M,T,E,R", "Hard", "An electronic device used for work.");

    }

    private void addWord(String word, String emoji,
                         String letters, String difficulty, String hint) {

        WordQuestion question = new WordQuestion();

        question.setWord(word);
        question.setEmoji(emoji);
        question.setScrambledLetters(letters);
        question.setDifficulty(difficulty);
        question.setHint(hint);

        repository.save(question);
    }

    public List<WordQuestion> getQuestions(String difficulty) {
        return repository.findByDifficulty(difficulty);
    }
}
