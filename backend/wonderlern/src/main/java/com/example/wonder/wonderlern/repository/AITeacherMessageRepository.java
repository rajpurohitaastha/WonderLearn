
package com.example.wonder.wonderlern.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.wonder.wonderlern.entity.AITeacherMessage;

public interface AITeacherMessageRepository
        extends JpaRepository<AITeacherMessage, Long> {

    List<AITeacherMessage> findByUserIdAndConversationIdOrderByCreatedAtAsc(
            String userId, String conversationId);

    List<AITeacherMessage> findByUserIdOrderByCreatedAtDesc(
            String userId);

    List<AITeacherMessage> findByUserIdAndConversationIdOrderByIdAsc(
            String userId, String conversationId);
}
