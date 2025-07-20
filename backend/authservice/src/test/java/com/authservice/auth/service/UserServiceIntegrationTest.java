package com.authservice.auth.service;

import com.authservice.auth.client.ProfileClient;
import com.authservice.auth.model.entity.User;
import com.authservice.auth.repository.UserRepository;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestInstance;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;

import org.testcontainers.containers.MongoDBContainer;
import org.testcontainers.junit.jupiter.Container;
import org.testcontainers.junit.jupiter.Testcontainers;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@SpringBootTest
@ActiveProfiles("test")
@Testcontainers
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class UserServiceIntegrationTest {

    @Container
    static MongoDBContainer mongo = new MongoDBContainer("mongo:4.4.3");
    
    @DynamicPropertySource
    static void overrideMongoUri(DynamicPropertyRegistry registry) {
        registry.add("spring.data.mongodb.uri", mongo::getReplicaSetUrl);
    }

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

        // profileClient is external, mock the call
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

        // Should NOT create a profile again
        verify(profileClient, never()).createProfile(any());
    }
}