
package com.example.wonder.wonderlern.dto;

import java.time.LocalDateTime;

public class AITeacherConversationResponse {

    private String conversationId;
    private String title;
    private LocalDateTime createdAt;

    public AITeacherConversationResponse() {
    }

    public AITeacherConversationResponse(
            String conversationId,
            String title,
            LocalDateTime createdAt) {

        this.conversationId = conversationId;
        this.title = title;
        this.createdAt = createdAt;
    }

    public String getConversationId() {
        return conversationId;
    }

    public void setConversationId(String conversationId) {
        this.conversationId = conversationId;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}
