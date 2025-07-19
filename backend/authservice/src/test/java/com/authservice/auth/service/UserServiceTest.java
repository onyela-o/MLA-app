package com.authservice.auth.service;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import static org.mockito.ArgumentMatchers.any;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import org.mockito.junit.jupiter.MockitoExtension;

import com.authservice.auth.exception.UserNotFoundException;
import com.authservice.auth.model.entity.User;
import com.authservice.auth.repository.UserRepository;
import static org.mockito.Mockito.doNothing;
import com.authservice.auth.client.ProfileClient;


@ExtendWith(MockitoExtension.class)
class UserServiceTest {

    @Mock
    private UserRepository userRepository;

    @InjectMocks
    private UserService userService;

    @Mock
    private ProfileClient profileClient;

    @Test
    void shouldReturnExistingUser_WhenUserAlreadyExists() {
        String uid = "abc123";
        String email = "user@example.com";
        User existingUser = new User();
        existingUser.setUid(uid);
        existingUser.setEmail(email);

        when(userRepository.findByUid(uid)).thenReturn(Optional.of(existingUser));

        User result = userService.syncUserFromFirebase(uid, email);

        assertEquals(existingUser, result);
        verify(userRepository, never()).save(any());
    }

@Test
void shouldCreateNewUser_WhenUserDoesNotExist() {
    String uid = "new-uid";
    String email = "new@example.com";

    when(userRepository.findByUid(uid)).thenReturn(Optional.empty());
    ArgumentCaptor<User> captor = ArgumentCaptor.forClass(User.class);
    when(userRepository.save(any(User.class))).thenAnswer(invocation -> invocation.getArgument(0));
    doNothing().when(profileClient).createProfile(any(User.class));

    User result = userService.syncUserFromFirebase(uid, email);

    verify(userRepository).save(captor.capture());
    User savedUser = captor.getValue();

    assertEquals(uid, savedUser.getUid());
    assertEquals(email, savedUser.getEmail());
    assertEquals("user", savedUser.getRole());
    assertFalse(savedUser.isOnboardingComplete());

    verify(profileClient).createProfile(savedUser);
    assertEquals(savedUser, result);
}

    @Test
    void shouldReturnUser_WhenUserExistsByUid() {
        String uid = "existing-uid";
        User expectedUser = new User();
        expectedUser.setUid(uid);

        when(userRepository.findByUid(uid)).thenReturn(Optional.of(expectedUser));

        User result = userService.getUserByUid(uid);

        assertEquals(expectedUser, result);
    }

    @Test
    void shouldThrowException_WhenUserDoesNotExistByUid() {
        String uid = "missing-uid";
        when(userRepository.findByUid(uid)).thenReturn(Optional.empty());

        UserNotFoundException ex = assertThrows(
            UserNotFoundException.class,
            () -> userService.getUserByUid(uid)
        );
        assertEquals("User not found with UID: " + uid, ex.getMessage());
    }
}
