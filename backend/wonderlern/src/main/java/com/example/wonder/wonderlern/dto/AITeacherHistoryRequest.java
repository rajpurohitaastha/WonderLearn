
package com.example.wonder.wonderlern.dto;

public class AITeacherHistoryRequest {

    private String userId;
    private String conversationId;

    public AITeacherHistoryRequest() {
    }

    public String getUserId() {
        return userId;
    }

    public void setUserId(String userId) {
        this.userId = userId;
    }

    public String getConversationId() {
        return conversationId;
    }

    public void setConversationId(String conversationId) {
        this.conversationId = conversationId;
    }
}
