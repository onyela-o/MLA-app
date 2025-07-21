package com.profileservice.profile.service;

import com.profileservice.profile.model.Profile;
import com.profileservice.profile.repository.ProfileRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class ProfileService {

    private static final Logger logger = LoggerFactory.getLogger(ProfileService.class);

    @Autowired
    private ProfileRepository profileRepository;

    public Profile getProfileByUserId(String userId) {
        logger.info("Attempting to get profile for user: {}", userId);
        Optional<Profile> profileOptional = profileRepository.findByUserId(userId);
        return profileOptional.orElse(null);
    }

    public Profile createProfile(Profile profile) {
        logger.info("Creating new profile for user: {}", profile.getUserId());
        if (profileRepository.findByUserId(profile.getUserId()).isPresent()) {
            throw new IllegalStateException("Profile already exists for user: " + profile.getUserId());
        }
        return profileRepository.save(profile);
    }

    public Profile updateProfile(Profile profile) {
        logger.info("Updating profile for user: {}", profile.getUserId());
        return profileRepository.updateProfile(profile)
                .orElseThrow(() -> new IllegalStateException(
                        "Cannot update non-existent profile for user: " + profile.getUserId()));
    }

}