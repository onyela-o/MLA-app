package com.profileservice.profile.repository;

import com.profileservice.profile.model.Profile;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.data.mongo.DataMongoTest;
import com.profileservice.ProfileApplication; 
import org.springframework.boot.test.context.SpringBootTest; 

import java.time.LocalDate;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest(classes = ProfileApplication.class)
@DataMongoTest
class ProfileRepositoryTest {

    @Autowired
    private ProfileRepository profileRepository;

    @Test
    void shouldSaveAndFindProfileByUserId() {
        // Arrange
        Profile profile = Profile.builder()
                .userId("user123")
                .firstName("Angela")
                .lastName("Smith")
                .dateOfBirth(LocalDate.of(1995, 5, 20))
                .exercisePreferences("running,yoga")
                .build();

        profileRepository.save(profile);

        // Act
        Optional<Profile> retrieved = profileRepository.findByUserId("user123");

        // Assert
        assertThat(retrieved).isPresent();
        assertThat(retrieved.get().getFirstName()).isEqualTo("Angela");
    }
}