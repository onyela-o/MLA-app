package com.profileservice.profile.model;

import org.junit.jupiter.api.Test;

import java.time.LocalDate;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertThrows;

class ProfileTest {

    @Test
    void constructor_shouldCreateProfileCorrectly() {
        Profile profile = Profile.builder()
                .userId("user123")
                .firstName("John")
                .lastName("Doe")
                .dateOfBirth(LocalDate.of(1990, 1, 1))
                .exercisePreferences(List.of("Running"))
                .profilePictureUrl("http://example.com/pic.jpg")
                .build();

        assertEquals("user123", profile.getUserId());
        assertEquals("John", profile.getFirstName());
        assertEquals("Doe", profile.getLastName());
        assertEquals(LocalDate.of(1990, 1, 1), profile.getDateOfBirth());
        assertEquals(List.of("Running"), profile.getExercisePreferences());
        assertEquals("http://example.com/pic.jpg", profile.getProfilePictureUrl());
    }

    @Test
    void getUserIdOrThrow_shouldReturnUserId_whenPresent() {
        Profile profile = Profile.builder()
                .userId("user123")
                .build();

        assertEquals("user123", profile.getUserIdOrThrow());
    }

    @Test
    void getUserIdOrThrow_shouldThrow_whenUserIdIsNull() {
        Profile profile = Profile.builder().build();
        Exception e = assertThrows(IllegalStateException.class, profile::getUserIdOrThrow);
        assertEquals("userId is required", e.getMessage());
    }

    @Test
    void getFullName_shouldReturnFirstAndLastName() {
        Profile profile = Profile.builder()
                .userId("user123")
                .firstName("Jane")
                .lastName("Doe")
                .build();

        assertEquals("Jane Doe", profile.getFullName());
    }

    @Test
    void getFullName_shouldHandleMissingFirstName() {
        Profile profile = Profile.builder()
                .userId("user123")
                .lastName("Doe")
                .build();

        assertEquals("Doe", profile.getFullName());
    }

    @Test
    void getFullName_shouldHandleMissingLastName() {
        Profile profile = Profile.builder()
                .userId("user123")
                .firstName("Jane")
                .build();

        assertEquals("Jane", profile.getFullName());
    }

    @Test
    void getFullName_shouldReturnEmpty_whenBothNamesAreNull() {
        Profile profile = Profile.builder()
                .userId("user123")
                .build();

        assertEquals("", profile.getFullName());
    }

    @Test
    void getAge_shouldReturnCorrectAge() {
        Profile profile = Profile.builder()
                .userId("user123")
                .dateOfBirth(LocalDate.of(1990, 1, 1))
                .build();

        int expectedAge = LocalDate.now().getYear() - 1990;
        assertEquals(expectedAge, profile.getAge());
    }

    @Test
    void getAge_shouldReturnNullIfDobIsNull() {
        Profile profile = Profile.builder()
                .userId("user123")
                .build();

        assertNull(profile.getAge());
    }

    @Test
    void updateFrom_shouldUpdateFieldsCorrectly() {
        Profile original = Profile.builder()
                .userId("user123")
                .firstName("Old")
                .lastName("Name")
                .dateOfBirth(LocalDate.of(1990, 1, 1))
                .exercisePreferences(List.of("Running"))
                .profilePictureUrl("http://old-url.com")
                .build();

        Profile updated = Profile.builder()
                .userId("user123")
                .firstName("New")
                .lastName("Person")
                .dateOfBirth(LocalDate.of(1995, 5, 5))
                .exercisePreferences(List.of("Yoga"))
                .profilePictureUrl("http://new-url.com")
                .build();

        original.updateFrom(updated);

        assertEquals("New", original.getFirstName());
        assertEquals("Person", original.getLastName());
        assertEquals(LocalDate.of(1995, 5, 5), original.getDateOfBirth());
        assertEquals(List.of("Yoga"), original.getExercisePreferences());
        assertEquals("http://new-url.com", original.getProfilePictureUrl());
        assertEquals("user123", original.getUserId());
    }

    @Test
    void updateFrom_shouldThrowIfUserIdDiffers() {
        Profile original = Profile.builder()
                .userId("user123")
                .firstName("Old")
                .lastName("Name")
                .dateOfBirth(LocalDate.of(1990, 1, 1))
                .exercisePreferences(List.of("Running"))
                .profilePictureUrl("http://old-url.com")
                .build();

        Profile newData = Profile.builder()
                .userId("evil456")
                .firstName("New")
                .lastName("Person")
                .dateOfBirth(LocalDate.of(1995, 5, 5))
                .exercisePreferences(List.of("Yoga"))
                .profilePictureUrl("http://new-url.com")
                .build();

        Exception ex = assertThrows(IllegalArgumentException.class, () -> original.updateFrom(newData));
        assertEquals("userId cannot be changed", ex.getMessage());
    }
}