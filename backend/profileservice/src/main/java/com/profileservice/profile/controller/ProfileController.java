package com.profileservice.profile.controller;

import com.profileservice.profile.model.Profile;
import com.profileservice.profile.service.ProfileService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestTemplate;

@RestController
@RequestMapping("/api/profile")
public class ProfileController {

    private static final Logger logger = LoggerFactory.getLogger(ProfileController.class);

    @Autowired
    private ProfileService profileService;

    @Autowired
    private RestTemplate restTemplate;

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

    @PutMapping({"", "/"})
    public ResponseEntity<Profile> saveOrUpdateProfile(@RequestBody Profile profile) {
        logger.info("Received request to save profile for user: {}", profile.getUserId());
        Profile savedProfile = profileService.saveOrUpdateProfile(profile);
        logger.info("Profile successfully saved for user: {}", profile.getUserId());
        return ResponseEntity.ok(savedProfile);
    }
}