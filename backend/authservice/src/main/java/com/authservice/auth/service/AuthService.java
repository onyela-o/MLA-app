package com.authservice.auth.service;

import com.authservice.auth.client.ProfileClient;
import com.authservice.auth.exception.SamePasswordException;
import com.authservice.auth.exception.UserNotFoundException;
import com.authservice.auth.model.dto.PasswordResetTokenResponse;
import com.authservice.auth.model.entity.User;
import com.authservice.auth.repository.UserRepository;
import com.authservice.auth.util.JwtUtil;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

@Service
public class AuthService {

    private static final Logger logger = LoggerFactory.getLogger(AuthService.class);

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    private final ProfileClient profileClient;

    public AuthService(UserRepository userRepository,
                       PasswordEncoder passwordEncoder,
                       JwtUtil jwtUtil,
                       ProfileClient profileClient) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
        this.profileClient = profileClient;
    }

    public String registerUser(User user) {
        logger.info("Attempting to register user: {}", user.getUsername());
        if (userRepository.existsByUsername(user.getUsername())) {
            logger.warn("User with username {} already exists", user.getUsername());
            return "User already exists - please log in";
        }

        if (!isValidPassword(user.getPassword())) {
            logger.warn("User with username {} attempted to register with a weak password", user.getUsername());
            return "Password is too weak. It must be at least 4 characters long and contain at least one digit.";
        }

        user.setPassword(passwordEncoder.encode(user.getPassword()));
        User savedUser = userRepository.save(user);
        logger.info("User registered successfully: {}", savedUser.getUsername());

        profileClient.createProfile(savedUser);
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
            return PasswordResetTokenResponse.builder().resetToken(token).build();
        }).orElseThrow(() -> {
            logger.warn("Password reset requested for non-existent user: {}", username);
            return new UserNotFoundException("User does not exist");
        });
    }

    public void resetPassword(String token, String newPassword) throws SamePasswordException {
        String username = jwtUtil.validateTokenAndRetrieveSubject(token);
        logger.debug("Attempting password reset for user: {} (from token)", username);

        User user = userRepository.findOptionalByUsername(username)
            .orElseThrow(() -> {
                logger.warn("Password reset failed: User not found for username {}", username);
                return new UserNotFoundException("User does not exist");
            });

        if (passwordEncoder.matches(newPassword, user.getPassword())) {
            logger.warn("Password reset blocked for user {}: Same as old password", username);
            throw new SamePasswordException("New password cannot be the same as the old password.");
        }

        user.setPassword(passwordEncoder.encode(newPassword));
        userRepository.save(user);
        logger.info("Password reset successfully for user: {}", user.getUsername());
    }

    public boolean isValidPassword(String password) {
        String passwordRegex = "^(?=.*\\d).{4,}$";
        Pattern pattern = Pattern.compile(passwordRegex);
        Matcher matcher = pattern.matcher(password);
        return matcher.matches();
    }
}