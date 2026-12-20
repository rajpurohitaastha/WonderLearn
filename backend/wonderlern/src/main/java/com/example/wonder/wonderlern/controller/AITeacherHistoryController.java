
package com.example.wonder.wonderlern.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.wonder.wonderlern.dto.AITeacherConversationResponse;
import com.example.wonder.wonderlern.dto.AITeacherHistoryResponse;
import com.example.wonder.wonderlern.entity.AITeacherMessage;
import com.example.wonder.wonderlern.service.AITeacherHistoryService;

@RestController
@RequestMapping("/api/ai-teacher/history")
@CrossOrigin(origins = "http://localhost:5173")
public class AITeacherHistoryController {

    private final AITeacherHistoryService historyService;

    public AITeacherHistoryController(
            AITeacherHistoryService historyService) {
        this.historyService = historyService;
    }

    // Save a chat message
    @PostMapping("/save")
    public AITeacherMessage saveMessage(
            @RequestBody AITeacherMessage message) {

        return historyService.saveMessage(message);
    }

    // Get conversation history
    @GetMapping("/{conversationId}")
    public List<AITeacherHistoryResponse> getConversation(
            @PathVariable String conversationId,
            @RequestParam String userId) {

        return historyService.getConversation(
                userId, conversationId);
    }

@GetMapping("/all")
public List<AITeacherConversationResponse> getAllConversations(
        @RequestParam String userId) {

    return historyService.getAllConversations(userId);
}

}
