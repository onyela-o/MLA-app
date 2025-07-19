package com.profileservice.profile.controller;

import com.profileservice.profile.model.Profile;
import com.profileservice.profile.service.ProfileService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/profile")
public class ProfileController {

    private static final Logger logger = LoggerFactory.getLogger(ProfileController.class);

    @Autowired
    private ProfileService profileService;

    @GetMapping("/{userId}")
    public ResponseEntity<Profile> getProfileByUserId(@PathVariable String userId) {
        logger.info("Received request to GET profile for user: {}", userId);
        Profile profile = profileService.getProfileByUserId(userId);
        if (profile == null) {
            logger.warn("User with user id {} does not exist", userId);
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(profile);
    }

    @PostMapping({"", "/"})
    public ResponseEntity<Profile> createProfile(@RequestBody Profile profile) {
        logger.info("Received request to CREATE profile for user: {}", profile.getUserId());
        try {
            Profile createdProfile = profileService.createProfile(profile);
            logger.info("Profile successfully created for user: {}", profile.getUserId());
            return ResponseEntity.ok(createdProfile);
        } catch (IllegalStateException e) {
            logger.warn("Profile creation failed: {}", e.getMessage());
            return ResponseEntity.badRequest().body(null);
        }
    }

    @PutMapping({"", "/"})
    public ResponseEntity<Profile> updateProfile(@RequestBody Profile profile) {
        logger.info("Received request to UPDATE profile for user: {}", profile.getUserId());
        try {
            Profile updatedProfile = profileService.updateProfile(profile);
            logger.info("Profile successfully updated for user: {}", profile.getUserId());
            return ResponseEntity.ok(updatedProfile);
        } catch (IllegalStateException e) {
            logger.warn("Profile update failed: {}", e.getMessage());
            return ResponseEntity.notFound().build();
        }
    }
}