package com.authservice.auth;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import static org.mockito.ArgumentMatchers.any;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.authservice.auth.model.User;
import com.authservice.auth.repository.UserRepository;
import com.authservice.auth.service.AuthService;
import com.authservice.auth.util.JwtUtil;

@ExtendWith(MockitoExtension.class)
public class AuthServiceTest {

    @Mock private UserRepository userRepository;
    @Mock private PasswordEncoder passwordEncoder;
    @Mock private JwtUtil jwtUtil;

    @InjectMocks AuthService authService;

    @Test
    void shouldNotRegisterExistingUser(){
        User user = new User("alice", "pass7");
        when(userRepository.existsByUsername("alice")).thenReturn(true);

        String result = authService.registerUser(user);
        assertEquals("User already exists - please log in", result);
        verify(userRepository, never()).save(any());
    }

    @Test
    void shouldRegisterNewUser(){
        User user = new User("bob", "original5");
        when(userRepository.existsByUsername("bob")).thenReturn(false);
        when(passwordEncoder.encode("original5")).thenReturn("hashed");

        String result = authService.registerUser(user);

        assertEquals("User registered successfully!", result);
        assertEquals("hashed", user.getPassword());
        verify(userRepository).save(user);
    }

    @Test
    void shouldAuthenticateWithCorrectCredentials(){
        User login = new User("carol", "originalpass5");
        User stored = new User("carol", "hashedpass");

        when(userRepository.findByUsername("carol")).thenReturn(stored);
        when(passwordEncoder.matches("originalpass5", "hashedpass")).thenReturn(true);
        when(jwtUtil.generateToken("carol")).thenReturn("jwt-token");

        String token = authService.authenticateUser(login);

        assertEquals("jwt-token", token);
    }

    @Test
    void shouldReturnNullWhenAuthenticationFails(){
        User login = new User("leo", "wrong5");
        when(userRepository.findByUsername("leo")).thenReturn(null);

        String token = authService.authenticateUser(login);

        assertNull(token);
        verify(jwtUtil, never()).generateToken(any());
    }

    @Test
    void shouldNotRegisterUserWithInvalidPassword() {
        // no digits found in password
        User user = new User("anna", "nodigitpass");
        when(userRepository.existsByUsername("anna")).thenReturn(false);

        String result = authService.registerUser(user);
        assertTrue(result.contains("Password is too weak"));
        verify(userRepository, never()).save(any());
    }
}
