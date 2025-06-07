package com.authservice.auth.service;

import com.authservice.auth.exception.SamePasswordException;
import com.authservice.auth.exception.UserNotFoundException;
import com.authservice.auth.model.dto.PasswordResetTokenResponse;
import com.authservice.auth.model.entity.User;
import com.authservice.auth.repository.UserRepository;
import com.authservice.auth.util.JwtUtil;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.client.RestTemplate;
import java.util.Map;
import org.springframework.beans.factory.annotation.Value;

import java.util.regex.Matcher;
import java.util.regex.Pattern;
/**
 * Service class for handling authentication-related business logic.
 *
 * <p>
 * Responsibilities:
 * - Register new users (check for duplicates, encode password)
 * - Authenticate users (verify password, generate JWT)
 * - Handle password reset token generation
 */
@Service
public class AuthService {
    private static final Logger logger = LoggerFactory.getLogger(AuthService.class);

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtil jwtUtil;

    @Value("${profileservice.base-url}")
    private String profileUrl;

    private final RestTemplate restTemplate = new RestTemplate();

    public String registerUser(User user) {
        logger.info("Attempting to register user: {}", user.getUsername());
        if (userRepository.existsByUsername(user.getUsername())) {
            logger.warn("User with username {} already exists", user.getUsername());
            return "User already exists - please log in";
        }
        if (!isValidPassword(user.getPassword())) {
            // TODO sync with frontend
            logger.warn("User with username {} attempted to register with a weak password", user.getUsername());
            return "Password is too weak. It must be at least 4 characters long and contain at least one digit.";
        }

        user.setPassword(passwordEncoder.encode(user.getPassword()));
        User savedUser = userRepository.save(user);
        logger.info("User registered successfully: {}", savedUser.getUsername());

        Map<String, Object> payload = Map.of(
            "userId", savedUser.getId(),
            "username", savedUser.getUsername()
        );

        restTemplate.put(profileUrl, payload);
        return "User registered successfully!";
    }

    public String authenticateUser(User user) {
        logger.info("Attempting to authenticate user: {}", user.getUsername());

        User existingUser = userRepository.findByUsername(user.getUsername());
        if (existingUser != null && passwordEncoder.matches(user.getPassword(), existingUser.getPassword())) {
            logger.info("User authenticated successfully: {}", user.getUsername());
            return jwtUtil.generateToken(user.getUsername());
        }
        logger.warn("Authentication failed for user: {}", user.getUsername());

        return null;
    }

    public PasswordResetTokenResponse requestResetPasswordToken(String username) {
        return userRepository.findOptionalByUsername(username).map(user -> {
                    String token = jwtUtil.generateToken(username);
                    logger.info("Password reset token generated for user: {}", username);
                    return PasswordResetTokenResponse.builder()
                            .resetToken(token)
                            .build();
                })
                .orElseThrow(() -> {
                    logger.warn("Password reset requested for non-existent user: {}", username);
                    return new UserNotFoundException("User does not exist");
                });
    }

    public void resetPassword(String token, String newPassword) throws SamePasswordException {
        String username = jwtUtil.validateTokenAndRetrieveSubject(token); // Extract username from token
        logger.debug("Attempting password reset for user: {} (from token)", username);

        User user = userRepository.findOptionalByUsername(username)
                .orElseThrow(() -> {
                    logger.warn("Password reset failed: User not found for username extracted from token: {}", username);
                    return new UserNotFoundException("User does not exist");
                });

        logger.debug("User found for password reset: {}", user.getUsername());

        if (passwordEncoder.matches(newPassword, user.getPassword())) {
            logger.warn("Password reset blocked for user {}: New password is the same as the old password.", user.getUsername());
            throw new SamePasswordException("New password cannot be the same as the old password.");
        }

        String encodedPassword = passwordEncoder.encode(newPassword);
        logger.debug("New password encoded successfully for user: {}", user.getUsername());
        user.setPassword(encodedPassword);

        userRepository.save(user);
        logger.info("Password reset successfully for user: {}", user.getUsername());

    }
    public boolean isValidPassword(String password) {
        String passwordRegex = "^(?=.*\\d).{4,}$"; // TODO for dev only, will enforce stronger password validation
        Pattern pattern = Pattern.compile(passwordRegex);
        Matcher matcher = pattern.matcher(password);
        return matcher.matches();
    }

}
