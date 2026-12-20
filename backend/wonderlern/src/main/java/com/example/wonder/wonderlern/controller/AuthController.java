
package com.example.wonder.wonderlern.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.wonder.wonderlern.dto.LoginResponse;
import com.example.wonder.wonderlern.entity.User;
import com.example.wonder.wonderlern.service.AuthService;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    // Register Parent or Child
    @PostMapping("/register")
    public ResponseEntity<String> register(@RequestBody User user) {

        String result = authService.register(user);

        if (result.equals("Registration successful!")) {
            return ResponseEntity.ok(result);
        }

        return ResponseEntity.badRequest().body(result);
    }

    // Login Parent or Child
    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(
            @RequestBody User user) {

        LoginResponse result = authService.login(
                user.getEmail(),
                user.getPassword()
        );

        if (!result.getMessage().equals("Login successful!")) {
            return ResponseEntity.badRequest().body(result);
        }

        return ResponseEntity.ok(result);
    }
}
