package com.authservice.auth.controller;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.authservice.auth.model.User;
import com.authservice.auth.model.UserResponseDTO;
import com.authservice.auth.service.AuthService;

/**
 * REST controller for handling authentication-related endpoints.
 * Exposes user registration and login APIs.
 *
 * Responsibilities:
 * - Handle HTTP requests (e.g. POST /signup, POST /login)
 * - Delegate business logic to service classes
 * - Respond with appropriate HTTP status codes and messages
 */
@RestController
@CrossOrigin(origins = "*", allowedHeaders = "*")
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthService accountService;

    @PostMapping("/signup")
    public ResponseEntity<?> registerUser(@RequestBody User user) {
        String message = accountService.registerUser(user);
        if (message.contains("already exists")) {
            return ResponseEntity.badRequest().body(message);
        }
        UserResponseDTO userResponseDTO = new UserResponseDTO(user.getId(), user.getUsername());
        return ResponseEntity.ok(userResponseDTO);
    }

    @PostMapping("/login")
    public ResponseEntity<?> authenticateUser(@RequestBody User user) {
        String jwt = accountService.authenticateUser(user);
        if (jwt != null) {
            UserResponseDTO userResponseDTO = new UserResponseDTO(user.getId(), user.getUsername());
            return ResponseEntity.ok(Map.of(
                    "token", jwt,
                    "user", userResponseDTO
            )); // TODO add LoginResponse and decide about tokens response
        } else {
            return ResponseEntity.status(401).body("Invalid credentials");
        }
    }
}