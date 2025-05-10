package com.authservice.auth.controller;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.authservice.auth.model.User;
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
    private static final Logger logger = LoggerFactory.getLogger(AuthController.class);

    @Autowired
    private AuthService accountService;

    @PostMapping("/signup")
    public ResponseEntity<?> registerUser(@RequestBody User user) {
        logger.info("Received request to register user: {}", user.getUsername());
        String message = accountService.registerUser(user);
        if (message.contains("already exists")) {
            logger.warn("User with username {} already exists", user.getUsername());
            return ResponseEntity.badRequest().body(message);
        }
        logger.info("User successfully registered: {}", user.getUsername());
        return ResponseEntity.ok(message); // TODO should authenticate after to allow access to app
    }

    @PostMapping("/login")
    public ResponseEntity<?> authenticateUser(@RequestBody User user) {
        logger.info("Received request to authenticate user: {}", user.getUsername());
        String jwt = accountService.authenticateUser(user);
        if (jwt != null) {
            logger.info("User successfully authenticated: {}", user.getUsername());
            return ResponseEntity.ok("User authenticated");
            // TODO should return ResponseEntity
            // UserResponseDTO userResponseDTO = new UserResponseDTO(user.getId(), user.getUsername());
            // return ResponseEntity.ok(Map.of(
            //         "token", jwt,
            //         "user", userResponseDTO
            // ));
        } else {
            logger.warn("Authentication failed for user: {}", user.getUsername());
            return ResponseEntity.status(401).body("Invalid credentials");
        }
    }
}