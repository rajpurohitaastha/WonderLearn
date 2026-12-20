
package com.example.wonder.wonderlern.dto;

import java.time.LocalDateTime;

public class AITeacherHistoryResponse {

    private Long id;
    private String userId;
    private String conversationId;
    private String role;
    private String content;
    private String ageGroup;
    private String language;
    private LocalDateTime createdAt;

    public AITeacherHistoryResponse() {
    }

    public AITeacherHistoryResponse(
            Long id,
            String userId,
            String conversationId,
            String role,
            String content,
            String ageGroup,
            String language,
            LocalDateTime createdAt) {

        this.id = id;
        this.userId = userId;
        this.conversationId = conversationId;
        this.role = role;
        this.content = content;
        this.ageGroup = ageGroup;
        this.language = language;
        this.createdAt = createdAt;
    }

    public Long getId() {
        return id;
    }

    public String getUserId() {
        return userId;
    }

    public String getConversationId() {
        return conversationId;
    }

    public String getRole() {
        return role;
    }

    public String getContent() {
        return content;
    }

    public String getAgeGroup() {
        return ageGroup;
    }

    public String getLanguage() {
        return language;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
}
