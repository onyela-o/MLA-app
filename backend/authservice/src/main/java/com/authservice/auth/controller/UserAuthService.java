package com.authservice.auth.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.authservice.auth.model.User;
import com.authservice.auth.repository.UserRepository;

/**
 * Service class for handling authentication-related business logic.
 *
 * Responsibilities:
 * - Register new users (check for duplicates, encode password)
 * - Authenticate users (verify password, generate JWT)
 */
@Service
public class UserAuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public String registerUser(User user) {
        if (userRepository.existsByUsername(user.getUsername())) {
            return "User already exists - please log in";
        }
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        userRepository.save(user);
        return "User registered successfully!";
    }

    public boolean authenticateUser(User user) {
        User existingUser = userRepository.findByUsername(user.getUsername());
        return existingUser != null && passwordEncoder.matches(user.getPassword(), existingUser.getPassword());
    }
    
}
