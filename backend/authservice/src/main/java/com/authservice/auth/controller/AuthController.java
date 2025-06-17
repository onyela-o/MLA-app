package com.authservice.auth.controller;

import io.opentelemetry.api.trace.Span;
import io.opentelemetry.api.trace.Tracer;
import io.opentelemetry.api.GlobalOpenTelemetry;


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

    private static final Tracer tracer = GlobalOpenTelemetry.getTracer("authservice");


    @Autowired
    private AuthService accountService;

    @PostMapping("/signup")
    public ResponseEntity<?> registerUser(@RequestBody User user) {
        Span span = tracer.spanBuilder("auth.signup").startSpan();
        try {
            logger.info("Received request to register user: {}", user.getUsername());
            String message = accountService.registerUser(user);
            span.setAttribute("username", user.getUsername());
            if (message.contains("already exists")) {
                span.setAttribute("signup.status", "failed_existing_user");
                return ResponseEntity.badRequest().body(message);
            }
            span.setAttribute("signup.status", "success");
            return ResponseEntity.ok(message); // TODO should authenticate after to allow access to app
        } catch (Exception e) {
            span.recordException(e);
            span.setAttribute("signup.status", "error");
            throw e;
        } finally {
            span.end();
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> authenticateUser(@RequestBody User user) {
        Span span = tracer.spanBuilder("auth.login").startSpan();
        try {
            span.setAttribute("username", user.getUsername());
            logger.info("Received request to authenticate user: {}", user.getUsername());
            String jwt = accountService.authenticateUser(user);
            if (jwt != null) {
                span.setAttribute("login.status", "success");
                logger.info("User successfully authenticated: {}", user.getUsername());
                return ResponseEntity.ok("User authenticated");
            // TODO should return ResponseEntity
            // UserResponseDTO userResponseDTO = new UserResponseDTO(user.getId(), user.getUsername());
            // return ResponseEntity.ok(Map.of(
            //         "token", jwt,
            //         "user", userResponseDTO
            // ));
        } else {
            span.setAttribute("login.status", "failed");
            logger.warn("Authentication failed for user: {}", user.getUsername());
            return ResponseEntity.status(401).body("Invalid credentials");
        }
        } catch (Exception e) {
            span.recordException(e);
            span.setAttribute("login.status", "error");
            throw e;
        } finally {
            span.end();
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