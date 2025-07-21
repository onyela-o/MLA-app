package com.authservice.auth.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.authservice.auth.client.ProfileClient;

import com.authservice.auth.exception.UserNotFoundException;
import com.authservice.auth.model.entity.User;
import com.authservice.auth.repository.UserRepository;

/**
 * Service class for managing users authenticated via Firebase.
 * 
 * This service ensures that every user who logs in through Firebase is also tracked in the application's own database.
 * While Firebase handles authentication and identity management, this service allows the backend to store and retrieve
 * custom user data (such as roles and preferences) attached to each Firebase UID. It supports backend endpoints like
 * /me, which return the current user's profile or app-related data.
 * 
 * Responsibilities:
 * - Ensure user exists in DB after Firebase login
 * - Retrieve user data by UID
 */
@Service
public class UserService {
    private static final Logger logger = LoggerFactory.getLogger(UserService.class);

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ProfileClient profileClient;

    /**
     * Ensures the user exists in the database. If not, creates a new entry.
     * Called after Firebase token is verified.
     */
    public User syncUserFromFirebase(String uid, String email) {
        logger.info("[UserService] syncUserFromFirebase: uid={}", uid);
        return userRepository.findByUid(uid)
                .orElseGet(() -> {
                    User newUser = new User();
                    newUser.setUid(uid);
                    newUser.setEmail(email);
                    User savedUser = userRepository.save(newUser);
                    if (profileClient != null) {
                        try {
                            profileClient.createProfile(savedUser);
                        } catch (Exception e) {
                            logger.error("[UserService] Failed to create profile for uid={}", uid, e);
                        }
                    } else {
                        logger.warn("[UserService] ProfileClient was not injected — skipping profile creation for uid={}", uid);
                    }                
                    return savedUser;
                });
    }

    /**
     * Retrieves a user by Firebase UID.
     * Used in secured endpoints (e.g. /me).
     */
    public User getUserByUid(String uid) {
        return userRepository.findByUid(uid)
                .orElseThrow(() -> {
                    logger.warn("User not found with uid: {}", uid);
                    return new UserNotFoundException("User not found with UID: " + uid);
                });
    }

    public boolean userExists(String uid) {
        return userRepository.findByUid(uid).isPresent();
    }
}
