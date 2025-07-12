package com.authservice.auth.service;

import java.util.Optional;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.authservice.auth.exception.UserNotFoundException;
import com.authservice.auth.model.entity.User;
import com.authservice.auth.repository.UserRepository;

/**
 * Service class for managing users authenticated via Firebase.
 *
 * This service ensures that every user who logs in through Firebase is also
 * tracked in the application's own database. While Firebase handles
 * authentication and identity management, this service allows the backend to
 * store and retrieve custom user data (such as roles and preferences) attached
 * to each Firebase UID. It supports backend endpoints like /me, which return
 * the current user's profile or app-related data.
 *
 * Responsibilities: - Ensure user exists in DB after Firebase login - Retrieve
 * user data by UID
 */
@Service
public class UserService {

    private static final Logger logger = LoggerFactory.getLogger(UserService.class);

    @Autowired
    private UserRepository userRepository;

    /**
     * Ensures the user exists in the database. If not, creates a new entry.
     * Called after Firebase token is verified.
     */
    public User syncUserFromFirebase(String uid, String email) {
        logger.info("[UserService] syncUserFromFirebase: uid={}", uid);

        Optional<User> existingUser = userRepository.findByUid(uid);
        if (existingUser.isPresent()) {
            throw new IllegalStateException("User already exists. Please login.");
        }

        // Check for duplicate email assigned to a different user
        Optional<User> emailUser = userRepository.findByEmail(email);
        if (emailUser.isPresent() && !emailUser.get().getUid().equals(uid)) {
            throw new IllegalStateException("Email is already registered with another user");
        }

        User newUser = new User();
        newUser.setUid(uid);
        newUser.setEmail(email);
        userRepository.save(newUser);
        logger.info("[UserService] Created new user with uid: {}", uid);
        return newUser;
    }

    /**
     * Retrieves a user by Firebase UID. Used in secured endpoints (e.g. /me).
     */
    public User getUserByUid(String uid) {
        return userRepository.findByUid(uid)
                .orElseThrow(() -> {
                    logger.warn("[UserService] User not found with uid: {}", uid);
                    return new UserNotFoundException("User not found with UID: " + uid);
                });
    }

    public boolean userExists(String uid) {
        return userRepository.findByUid(uid).isPresent();
    }
}
