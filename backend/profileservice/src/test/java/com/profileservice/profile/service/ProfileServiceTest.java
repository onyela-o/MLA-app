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
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ProfileServiceTest {

    @Mock
    private ProfileRepository profileRepository;

    @InjectMocks
    private ProfileService profileService;

    @Test
    void shouldCreateNewProfile() {
        Profile profile = Profile.builder()
                .userId("user123")
                .firstName("Angela")
                .lastName("Smith")
                .dateOfBirth(LocalDate.of(1995, 5, 20))
                .exercisePreferences(List.of("running", "yoga"))
                .build();

        when(profileRepository.findByUserId("user123")).thenReturn(Optional.empty());
        when(profileRepository.save(profile)).thenReturn(profile);

        Profile created = profileService.createProfile(profile);

        assertThat(created).isEqualTo(profile);
        verify(profileRepository).save(profile);
    }

    @Test
    void shouldThrowExceptionWhenCreatingDuplicateProfile() {
        Profile profile = Profile.builder().userId("user123").build();
        when(profileRepository.findByUserId("user123")).thenReturn(Optional.of(profile));

        IllegalStateException exception = assertThrows(
                IllegalStateException.class,
                () -> profileService.createProfile(profile)
        );

        assertEquals("Profile already exists for user: user123", exception.getMessage());
        verify(profileRepository, never()).save(any());
    }

    @Test
    void shouldUpdateExistingProfile() {
        Profile profileToUpdate = Profile.builder()
                .userId("user123")
                .firstName("Angela")
                .lastName("Smith")
                .dateOfBirth(LocalDate.of(1995, 5, 20))
                .exercisePreferences(List.of("running", "yoga"))
                .build();

        when(profileRepository.updateProfile(profileToUpdate)).thenReturn(Optional.of(profileToUpdate));

        Profile updated = profileService.updateProfile(profileToUpdate);

        assertThat(updated).isEqualTo(profileToUpdate);
        verify(profileRepository).updateProfile(profileToUpdate);
    }

    @Test
    void shouldThrowWhenUpdatingNonExistentProfile() {
        Profile profile = Profile.builder().userId("user123").build();
        when(profileRepository.updateProfile(profile)).thenReturn(Optional.empty());

        IllegalStateException exception = assertThrows(
                IllegalStateException.class,
                () -> profileService.updateProfile(profile)
        );

        assertEquals("Cannot update non-existent profile for user: user123", exception.getMessage());
    }

    @Test
    void shouldFindProfileByUserId() {
        Profile profile = Profile.builder().userId("user123").build();
        when(profileRepository.findByUserId("user123")).thenReturn(Optional.of(profile));

        Profile found = profileService.getProfileByUserId("user123");

        assertThat(found).isNotNull();
        assertEquals("user123", found.getUserId());
        verify(profileRepository).findByUserId("user123");
    }
}