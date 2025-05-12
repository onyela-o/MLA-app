package com.authservice.auth.controller;

import com.authservice.auth.model.dto.PasswordResetTokenRequest;
import com.authservice.auth.model.dto.PasswordResetTokenResponse;
import com.authservice.auth.model.dto.ResetPasswordRequest;
import com.authservice.auth.model.entity.User;
import com.authservice.auth.service.AuthService;
import jakarta.validation.Valid;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;

import java.util.Map;

/**
 * REST controller for handling authentication-related endpoints.
 * Exposes user registration and login APIs.
 * <p>
 * Responsibilities:
 * - Handle HTTP requests (e.g. POST /signup, POST /login, POST/request-password-reset, POST/reset-password)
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

    @Autowired
    private RestTemplate restTemplate;

   private void createProfileForNewUser(String userId) {
    logger.info("Creating profile for userId: {}", userId);

String profileServiceUrl = "http://localhost/profile/";
    HttpHeaders headers = new HttpHeaders();
    headers.setContentType(MediaType.APPLICATION_JSON);

    String json = String.format("""
        {
          "userId": "%s",
          "firstName": "",
          "lastName": "",
          "dateOfBirth": null,
          "exercisePreferences": "",
          "profilePictureUrl": ""
        }
        """, userId);

    HttpEntity<String> entity = new HttpEntity<>(json, headers);

    try {
        logger.info("Sending request to profile service: {}", json);  // Log the request body
        ResponseEntity<String> response = restTemplate.postForEntity(profileServiceUrl, entity, String.class);
        logger.info("Profile creation response: {}", response.getBody());
    } catch (Exception e) {
        logger.error("Error while creating profile for userId: {}", userId, e);
    }
}

    @PostMapping("/signup")
    public ResponseEntity<?> registerUser(@RequestBody User user) {
        logger.info("Received request to register user: {}", user.getUsername());
        String message = accountService.registerUser(user);
        if (message.contains("already exists")) {
            logger.warn("User with username {} already exists", user.getUsername());
            return ResponseEntity.badRequest().body(message);
        }
        logger.info("User successfully registered: {}", user.getUsername());
        try {
            createProfileForNewUser(user.getId());
        } catch (Exception e) {
            logger.error("Failed to create profile for userId: {}", user.getId(), e);
            // Don't block signup if profile creation fails
        }
        return ResponseEntity.ok(message);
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

    @PostMapping("/request-password-reset")
    public ResponseEntity<PasswordResetTokenResponse> requestPasswordResetToken(@Valid @RequestBody PasswordResetTokenRequest request) {
        logger.info("Received request to reset password for user: {}", request.username());
        PasswordResetTokenResponse response = accountService.requestResetPasswordToken(request.username());
        logger.info("Password reset token generated for user: {}", request.username());
        return ResponseEntity.ok(response);
    }

    @PostMapping("/reset-password")
    public ResponseEntity<?> resetPassword(@Valid @RequestBody ResetPasswordRequest request) {
        logger.info("Received request to reset password with token");
        accountService.resetPassword(request.resetToken(), request.newPassword());
        logger.info("Password reset successfully with token");
        return ResponseEntity.ok(Map.of("message", "Password reset successfully"));
    }

}