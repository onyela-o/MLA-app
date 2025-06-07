package com.authservice.auth.service;

import com.authservice.auth.exception.SamePasswordException;
import com.authservice.auth.exception.UserNotFoundException;
import com.authservice.auth.model.dto.PasswordResetTokenResponse;
import com.authservice.auth.model.entity.User;
import com.authservice.auth.repository.UserRepository;
import com.authservice.auth.util.JwtUtil;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.password.PasswordEncoder;
import com.authservice.auth.client.ProfileClient;

import java.util.Optional;

import static com.authservice.auth.util.Fixtures.generateMockJwt;
import static com.authservice.auth.util.Fixtures.mockUser;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.verifyNoMoreInteractions;
import static org.mockito.Mockito.when;
import static org.mockito.Mockito.doNothing;

@ExtendWith(MockitoExtension.class)
class AuthServiceTest {

    @Mock
    private JwtUtil jwtUtil;

    @Mock
    private ProfileClient profileClient;

    @Mock
    private UserRepository userRepository;

    @Mock
    private PasswordEncoder passwordEncoder;

    @InjectMocks
    private AuthService authService;

    //---------Register User Test---------

    @Test
    void shouldNotRegisterExistingUser(){
        User user = new User("1","alice", "pass7");
        when(userRepository.existsByUsername("alice")).thenReturn(true);

        String result = authService.registerUser(user);
        assertEquals("User already exists - please log in", result);
        verify(userRepository, never()).save(any());
    }

    @Test
    void shouldRegisterNewUser(){
        User user = new User("1","bob", "original5");
        when(userRepository.existsByUsername("bob")).thenReturn(false);
        when(passwordEncoder.encode("original5")).thenReturn("hashed");
        when(userRepository.save(user)).thenReturn(user);
        doNothing().when(profileClient).createProfile(any(User.class));

        String result = authService.registerUser(user);

        assertEquals("User registered successfully!", result);
        assertEquals("hashed", user.getPassword());
        verify(userRepository).save(user);
        verify(profileClient).createProfile(user);
    }

    @Test
    void shouldAuthenticateWithCorrectCredentials(){
        User login = new User("1","carol", "originalpass5");
        User stored = new User("1","carol", "hashedpass");

        when(userRepository.findByUsername("carol")).thenReturn(stored);
        when(passwordEncoder.matches("originalpass5", "hashedpass")).thenReturn(true);
        when(jwtUtil.generateToken("carol")).thenReturn("jwt-token");

        String token = authService.authenticateUser(login);

        assertEquals("jwt-token", token);
    }

    @Test
    void shouldReturnNullWhenAuthenticationFails(){
        User login = new User("1","leo", "wrong5");
        when(userRepository.findByUsername("leo")).thenReturn(null);

        String token = authService.authenticateUser(login);

        assertNull(token);
        verify(jwtUtil, never()).generateToken(any());
    }

    @Test
    void shouldNotRegisterUserWithInvalidPassword() {
        // no digits found in password
        User user = new User("1","anna", "nodigitpass");
        when(userRepository.existsByUsername("anna")).thenReturn(false);

        String result = authService.registerUser(user);
        assertTrue(result.contains("Password is too weak"));
        verify(userRepository, never()).save(any());
    }

    //---------Reset Password Test---------

    @Test
    void shouldGenerateResetToken_WhenUserExists() {
        // Given
        User mockUser = mockUser();
        String username = mockUser.getUsername();
        String mockToken = "mockToken";

        when(userRepository.findOptionalByUsername(username)).thenReturn(Optional.of(mockUser));
        when(jwtUtil.generateToken(username)).thenReturn(mockToken);

        // When
        PasswordResetTokenResponse tokenDTO = authService.requestResetPasswordToken(username);

        // Then
        assertNotNull(tokenDTO);
        assertEquals(mockToken, tokenDTO.resetToken());
    }

    @Test
    void shouldThrowException_WhenUserDoesNotExistForResetToken() {
        // Given
        String username = "nonexistentuser";

        when(userRepository.findOptionalByUsername(username)).thenReturn(Optional.empty());

        // When & Then
        assertThrows(UserNotFoundException.class, () -> authService.requestResetPasswordToken(username));
    }

    @Test
    void shouldResetPassword_WhenValidTokenIsProvided() {
        // Given
        String username = "username";
        User mockUser = new User("Id", username, "oldPassword");
        String token = generateMockJwt(mockUser);
        String newPassword = "newPassword";
        User updatedPasswordUser = new User(mockUser.getId(), username, "encodedNewPassword");

        when(jwtUtil.validateTokenAndRetrieveSubject(token)).thenReturn(username);
        when(userRepository.findOptionalByUsername(username)).thenReturn(Optional.of(mockUser));
        when(passwordEncoder.matches(newPassword, mockUser.getPassword())).thenReturn(false);
        when(passwordEncoder.encode(newPassword)).thenReturn("encodedNewPassword");
        when(userRepository.save(any(User.class))).thenReturn(updatedPasswordUser);

        // When
        authService.resetPassword(token, newPassword);

        // Then
        verify(passwordEncoder).encode(newPassword);
        verify(jwtUtil).validateTokenAndRetrieveSubject(token);
        verify(userRepository).save(any(User.class));

        ArgumentCaptor<User> captor = ArgumentCaptor.forClass(User.class);
        verify(userRepository).save(captor.capture());
        assertEquals("encodedNewPassword", captor.getValue().getPassword());
    }

    @Test
    void shouldThrowException_WhenInvalidTokenIsProvidedForPasswordReset() {
        // Given
        String token = "invalidToken";
        String newPassword = "newPassword";
        String username = "testuser";

        when(jwtUtil.validateTokenAndRetrieveSubject(token)).thenReturn(username);
        when(userRepository.findOptionalByUsername(username)).thenReturn(Optional.empty());

        // When & Then
        assertThrows(UserNotFoundException.class, () -> authService.resetPassword(token, newPassword));

        verify(userRepository).findOptionalByUsername(any(String.class));
        verifyNoMoreInteractions(passwordEncoder);
        verifyNoMoreInteractions(jwtUtil);
    }

    @Test
    void shouldThrowSamePasswordException_WhenNewPasswordIsSameAsOldPassword() {
        // Given
        User mockUser = mockUser();
        String token = generateMockJwt(mockUser);
        String username = mockUser.getUsername();
        String newPassword = "oldPassword";

        when(jwtUtil.validateTokenAndRetrieveSubject(token)).thenReturn(username);
        when(userRepository.findOptionalByUsername(username)).thenReturn(Optional.of(mockUser));
        when(passwordEncoder.matches(newPassword, mockUser.getPassword())).thenReturn(true);

        // When & Then
        assertThrows(SamePasswordException.class, () -> authService.resetPassword(token, newPassword));

        verifyNoMoreInteractions(userRepository);
        verifyNoMoreInteractions(passwordEncoder);
        verifyNoMoreInteractions(jwtUtil);
    }

    @Test
    void shouldThrowException_WhenUserNotFoundDuringPasswordReset() {
        // Given
        String token = "validToken";
        String newPassword = "newPassword";
        String username = "testuser";

        when(jwtUtil.validateTokenAndRetrieveSubject(token)).thenReturn(username);
        when(userRepository.findOptionalByUsername(username)).thenReturn(Optional.empty());

        // When & Then
        assertThrows(UserNotFoundException.class, () -> authService.resetPassword(token, newPassword));

        verifyNoMoreInteractions(userRepository);
        verifyNoMoreInteractions(passwordEncoder);
        verifyNoMoreInteractions(jwtUtil);
    }
}
