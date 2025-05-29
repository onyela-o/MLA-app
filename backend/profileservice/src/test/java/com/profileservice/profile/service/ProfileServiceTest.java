package com.profileservice.profile.service;

import com.profileservice.profile.model.Profile;
import com.profileservice.profile.repository.ProfileRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class ProfileServiceTest {

    @Mock
    private ProfileRepository profileRepository;

    @InjectMocks
    private ProfileService profileService;

    @Test
    void shouldSaveAndReturnProfile() {
        Profile profile = Profile.builder()
                .userId("user123")
                .firstName("Angela")
                .lastName("Smith")
                .dateOfBirth(LocalDate.of(1995, 5, 20))
                .exercisePreferences(List.of("running,yoga"))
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

    @Test
    public void shouldUpdateExistingProfile() {
        Profile profileToUpdate = Profile.builder()
                .userId("user123")
                .firstName("Angela")
                .lastName("Smith")
                .dateOfBirth(LocalDate.of(1995, 5, 20))
                .exercisePreferences(List.of("running", "yoga"))
                .build();
        // Simulate repository update returning the updated profile
        when(profileRepository.updateProfile(any(Profile.class))).thenReturn(Optional.of(profileToUpdate));
        Profile result = profileService.saveOrUpdateProfile(profileToUpdate);
        assertEquals("user123", result.getUserId());
        assertEquals("Angela", result.getFirstName());
        assertEquals("Smith", result.getLastName());
        assertEquals(LocalDate.of(1995, 5, 20), result.getDateOfBirth());
    }
}