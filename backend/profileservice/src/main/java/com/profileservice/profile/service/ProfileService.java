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

    public Profile saveOrUpdateProfile(Profile profile) {
        logger.info("Attempting to update profile for user: {}",profile.getUserId());
        return profileRepository.updateProfile(profile)
                .orElseGet(() -> {
                    logger.info("Attempting to save new profile for user {}", profile.getUserId());
                    return profileRepository.save(profile);
                });
    }
}