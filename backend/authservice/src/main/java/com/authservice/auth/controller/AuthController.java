package com.authservice.auth.controller;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import com.authservice.auth.model.dto.UserResponseDTO;
import com.authservice.auth.model.entity.User;
import com.authservice.auth.service.UserService;

/**
 * Controller for authenticated user operations.
 * <p>
 * Exposes endpoints like {@code /me} to fetch the current user's profile
 * based on the verified Firebase token.
 */
@RestController
@CrossOrigin(origins = "*", allowedHeaders = "*")
@RequestMapping("/api/auth")
public class AuthController {

    private static final Logger logger = LoggerFactory.getLogger(AuthController.class);

    @Autowired
    private UserService userService;

    @Autowired
    private RestTemplate restTemplate;

    @GetMapping("/me")
    public ResponseEntity<UserResponseDTO> getCurrentUser(@AuthenticationPrincipal Jwt jwt,
                                                        @RequestHeader(value = "X-User-Signup", required = false) String signupHeader) {
        String uid = jwt.getSubject();
        String email = jwt.getClaimAsString("email");

        logger.info("[AuthController] Firebase UID: {}", uid);

        boolean isSignup = "true".equalsIgnoreCase(signupHeader);

        User user;
        if (isSignup) {
            user = userService.syncUserFromFirebase(uid, email);
        } else {
            user = userService.getUserByUid(uid);
        }

        UserResponseDTO response = new UserResponseDTO(
            user.getId(), user.getUid(), user.getEmail(), user.getRole(), user.isOnboardingComplete()
        );

        return ResponseEntity.ok(response);
    }
}
