
package com.example.wonder.wonderlern.dto;

import java.util.List;

public class QuizResponse {

    private String topic;
    private String difficulty;
    private List<GeneratedQuestion> questions;

    public QuizResponse() {
    }

    public QuizResponse(String topic, String difficulty,
                        List<GeneratedQuestion> questions) {
        this.topic = topic;
        this.difficulty = difficulty;
        this.questions = questions;
    }

    public String getTopic() {
        return topic;
    }

    public void setTopic(String topic) {
        this.topic = topic;
    }

    public String getDifficulty() {
        return difficulty;
    }

    public void setDifficulty(String difficulty) {
        this.difficulty = difficulty;
    }

    public List<GeneratedQuestion> getQuestions() {
        return questions;
    }

    public void setQuestions(List<GeneratedQuestion> questions) {
        this.questions = questions;
    }
}
