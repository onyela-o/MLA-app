package com.authservice.auth.service;

import com.authservice.auth.client.ProfileClient;
import com.authservice.auth.model.entity.User;
import com.authservice.auth.repository.UserRepository;
import com.authservice.config.MongoTestConfig;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestInstance;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.context.ContextConfiguration;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@SpringBootTest
@ContextConfiguration(initializers = MongoTestConfig.class)
@ActiveProfiles("test")
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class UserServiceIntegrationTest {

    @Autowired
    private UserService userService;

    @Autowired
    private UserRepository userRepository;

    @MockBean
    private ProfileClient profileClient;

    @BeforeEach
    void cleanUp() {
        userRepository.deleteAll();
    }

    @Test
    void shouldCreateUserAndCallProfileClient_WhenUserDoesNotExist() {
        // Given
        String uid = "test-uid";
        String email = "test@example.com";

        doNothing().when(profileClient).createProfile(any(User.class));

        // When
        User savedUser = userService.syncUserFromFirebase(uid, email);

        // Then
        Optional<User> userInDb = userRepository.findByUid(uid);
        assertTrue(userInDb.isPresent(), "User should be saved in DB");
        assertEquals(email, userInDb.get().getEmail());
        assertEquals(savedUser.getId(), userInDb.get().getId());

        verify(profileClient).createProfile(savedUser);
    }

    @Test
    void shouldReturnExistingUser_WhenUserAlreadyExists() {
        // Given
        String uid = "existing-uid";
        String email = "existing@example.com";

        User existing = new User();
        existing.setUid(uid);
        existing.setEmail(email);
        userRepository.save(existing);

        // When
        User result = userService.syncUserFromFirebase(uid, email);

        // Then
        assertEquals(uid, result.getUid());
        assertEquals(email, result.getEmail());

        verify(profileClient, never()).createProfile(any());
    }
}