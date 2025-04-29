package com.authservice.auth.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.authservice.auth.model.User;
import com.authservice.auth.service.UserAuthService;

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
    private UserAuthService accountService;

    @PostMapping("/signup")
    public ResponseEntity<?> registerUser(@RequestBody User user) {
        String message = accountService.registerUser(user);
        if (message.contains("already exists")) {
            return ResponseEntity.badRequest().body(message);
        }
        return ResponseEntity.ok(message);
    }

    @PostMapping("/login")
    public ResponseEntity<?> authenticateUser(@RequestBody User user) {
        boolean isAuthenticated = accountService.authenticateUser(user);
        if (isAuthenticated) {
            return ResponseEntity.ok("User authenticated");
        } else {
            return ResponseEntity.status(401).body("Invalid credentials");
        }
    }
}