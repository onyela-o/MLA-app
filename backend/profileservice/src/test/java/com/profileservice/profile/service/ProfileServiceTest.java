package com.profileservice.profile.service;

import com.profileservice.profile.model.Profile;
import com.profileservice.profile.repository.ProfileRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;

import java.time.LocalDate;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.*;

class ProfileServiceTest {

    private ProfileRepository profileRepository;
    private ProfileService profileService;

    @BeforeEach
    void setUp() {
        profileRepository = mock(ProfileRepository.class);
        profileService = new ProfileService(profileRepository);
    }

    @Test
    void shouldSaveAndReturnProfile() {
        Profile profile = Profile.builder()
                .userId("user123")
                .firstName("Angela")
                .lastName("Smith")
                .dateOfBirth(LocalDate.of(1995, 5, 20))
                .exercisePreferences("running,yoga")
                .build();

        when(profileRepository.save(profile)).thenReturn(profile);

        Profile saved = profileService.saveOrUpdateProfile(profile);

        assertThat(saved).isEqualTo(profile);
        verify(profileRepository).save(profile);
    }

    @Test
    void shouldFindProfileByUserId() {
        Profile profile = Profile.builder().userId("user123").build();

        when(profileRepository.findByUserId("user123")).thenReturn(Optional.of(profile));

        Profile found = profileService.getProfileByUserId("user123");

        assertThat(found).isNotNull();
        assertThat(found.getUserId()).isEqualTo("user123");
        verify(profileRepository).findByUserId("user123");
    }
}