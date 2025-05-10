package com.authservice.auth.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.authservice.auth.model.User;
import com.authservice.auth.repository.UserRepository;
import com.authservice.auth.util.JwtUtil;
/**
 * Service class for handling authentication-related business logic.
 *
 * Responsibilities:
 * - Register new users (check for duplicates, encode password)
 * - Authenticate users (verify password, generate JWT)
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

    public String registerUser(User user) {
        logger.info("Attempting to register user: {}", user.getUsername());
        if (userRepository.existsByUsername(user.getUsername())) {
            logger.warn("User with username {} already exists", user.getUsername());
            return "User already exists - please log in";
        }
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        userRepository.save(user);
        logger.info("User registered successfully: {}", user.getUsername());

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
    
}
