
package com.example.wonder.wonderlern.controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.wonder.wonderlern.dto.AITeacherRequest;
import com.example.wonder.wonderlern.repository.AITeacherResponse;
import com.example.wonder.wonderlern.service.AITeacherService;

@RestController
@RequestMapping("/api/ai-teacher")
@CrossOrigin(origins = "http://localhost:5173")
public class AITeacherController {

    private final AITeacherService aiTeacherService;

    public AITeacherController(AITeacherService aiTeacherService) {
        this.aiTeacherService = aiTeacherService;
    }

    @PostMapping("/ask")
    public AITeacherResponse askQuestion(
            @RequestBody AITeacherRequest request) {

        String answer = aiTeacherService.askTeacher(request);

        AITeacherResponse response = new AITeacherResponse();

        response.setAnswer(answer);

        return response;
    }
}
