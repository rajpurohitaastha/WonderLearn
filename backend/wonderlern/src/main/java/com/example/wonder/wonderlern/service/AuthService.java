
package com.example.wonder.wonderlern.service;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import com.example.wonder.wonderlern.dto.LoginResponse;
import com.example.wonder.wonderlern.entity.User;
import com.example.wonder.wonderlern.repository.UserRepository;

@Service
public class AuthService {

    private final UserRepository userRepository;

    private final BCryptPasswordEncoder passwordEncoder =
            new BCryptPasswordEncoder();

    public AuthService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // Register new Parent or Student
    public String register(User user) {

        if (user.getEmail() == null || user.getEmail().isBlank()) {
            return "Email is required!";
        }

        if (user.getPassword() == null || user.getPassword().isBlank()) {
            return "Password is required!";
        }

        if (userRepository.existsByEmail(user.getEmail())) {
            return "Email already registered!";
        }

        String requestedRole = user.getRole();

        if (requestedRole == null || requestedRole.isBlank()) {
            requestedRole = "STUDENT";
        }

        requestedRole = requestedRole.trim().toUpperCase();

        if (!requestedRole.equals("STUDENT")
                && !requestedRole.equals("PARENT")) {
            return "Invalid account role!";
        }

        if (requestedRole.equals("STUDENT")) {

            if (user.getAge() == null
                    || user.getAge() < 2
                    || user.getAge() > 12) {
                return "Please select an age between 2 and 12!";
            }

        } else {
            user.setAge(null);
        }

        user.setRole(requestedRole);
        user.setParent(null);

        user.setPassword(
                passwordEncoder.encode(user.getPassword())
        );

        userRepository.save(user);

        return "Registration successful!";
    }

    // Add a child under a parent account
    public String addChildToParent(Long parentId, User child) {

        User parent = userRepository.findById(parentId)
                .orElse(null);

        if (parent == null || !"PARENT".equals(parent.getRole())) {
            return "Parent account not found!";
        }

        if (child.getFullName() == null || child.getFullName().isBlank()) {
            return "Child name is required!";
        }

        if (child.getEmail() == null || child.getEmail().isBlank()) {
            return "Child email is required!";
        }

        if (child.getPassword() == null || child.getPassword().isBlank()) {
            return "Child password is required!";
        }

        if (userRepository.existsByEmail(child.getEmail())) {
            return "Email already registered!";
        }

        if (child.getAge() == null
                || child.getAge() < 2
                || child.getAge() > 12) {
            return "Please select an age between 2 and 12!";
        }

        child.setRole("STUDENT");
        child.setPassword(
                passwordEncoder.encode(child.getPassword())
        );

        // Connect this child to the parent
        child.setParent(parent);

        userRepository.save(child);

        return "Child added successfully!";
    }

    // Login existing Parent or Student
    public LoginResponse login(String email, String password) {

        User user = userRepository.findByEmail(email)
                .orElse(null);

        if (user == null) {
            return new LoginResponse(
                    null, null, null, null, "User not found!"
            );
        }

        if (!passwordEncoder.matches(
                password, user.getPassword())) {

            return new LoginResponse(
                    null, null, null, null, "Invalid password!"
            );
        }

        return new LoginResponse(
                user.getId(),
                user.getFullName(),
                user.getEmail(),
                user.getRole(),
                "Login successful!",
                user.getAge()
        );
    }
}
