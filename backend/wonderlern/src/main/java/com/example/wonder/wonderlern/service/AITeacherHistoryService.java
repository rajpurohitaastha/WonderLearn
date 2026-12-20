
package com.example.wonder.wonderlern.service;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;

import com.example.wonder.wonderlern.dto.AITeacherConversationResponse;
import com.example.wonder.wonderlern.dto.AITeacherHistoryResponse;
import com.example.wonder.wonderlern.entity.AITeacherMessage;
import com.example.wonder.wonderlern.repository.AITeacherMessageRepository;

@Service
public class AITeacherHistoryService {

    private final AITeacherMessageRepository repository;

    public AITeacherHistoryService(AITeacherMessageRepository repository) {
        this.repository = repository;
    }

    public AITeacherMessage saveMessage(AITeacherMessage message) {
        return repository.save(message);
    }

    public List<AITeacherHistoryResponse> getConversation(
            String userId, String conversationId) {

        return repository
                .findByUserIdAndConversationIdOrderByCreatedAtAsc(
                        userId, conversationId)
                .stream()
                .map(message -> new AITeacherHistoryResponse(
                        message.getId(),
                        message.getUserId(),
                        message.getConversationId(),
                        message.getRole(),
                        message.getContent(),
                        message.getAgeGroup(),
                        message.getLanguage(),
                        message.getCreatedAt()))
                .toList();
    }

    public List<AITeacherConversationResponse> getAllConversations(
            String userId) {

        List<AITeacherMessage> messages =
                repository.findByUserIdOrderByCreatedAtDesc(userId);

        Map<String, AITeacherConversationResponse> conversations =
                new LinkedHashMap<>();

        for (AITeacherMessage message : messages) {

            String conversationId = message.getConversationId();

            if (!conversations.containsKey(conversationId)) {

                String title = message.getContent();

                if (title.length() > 40) {
                    title = title.substring(0, 40) + "...";
                }

                conversations.put(
                        conversationId,
                        new AITeacherConversationResponse(
                                conversationId,
                                title,
                                message.getCreatedAt()));
            }
        }

        return List.copyOf(conversations.values());
    }
}
