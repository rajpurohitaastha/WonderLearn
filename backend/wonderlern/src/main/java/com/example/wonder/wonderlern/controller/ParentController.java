
package com.example.wonder.wonderlern.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.wonder.wonderlern.entity.User;
import com.example.wonder.wonderlern.service.AuthService;

@RestController
@RequestMapping("/api/parent")
@CrossOrigin(origins = "http://localhost:5173")
public class ParentController {

    private final AuthService authService;

    public ParentController(AuthService authService) {
        this.authService = authService;
    }

    // Add child to parent account
    @PostMapping("/{parentId}/children")
    public ResponseEntity<String> addChild(
            @PathVariable Long parentId,
            @RequestBody User child) {

        String result = authService.addChildToParent(parentId, child);

        if (result.equals("Child added successfully!")) {
            return ResponseEntity.ok(result);
        }

        return ResponseEntity.badRequest().body(result);
    }
}
