package com.authservice.auth.controller;

import com.auth0.jwt.exceptions.JWTVerificationException;
import com.authservice.auth.exception.SamePasswordException;
import com.authservice.auth.exception.UserNotFoundException;
import com.authservice.auth.model.dto.PasswordResetTokenRequest;
import com.authservice.auth.model.dto.PasswordResetTokenResponse;
import com.authservice.auth.model.dto.ResetPasswordRequest;
import com.authservice.auth.model.entity.User;
import com.authservice.auth.repository.UserRepository;
import com.authservice.auth.service.AuthService;
import com.authservice.auth.util.JwtUtil;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.web.servlet.MockMvc;

import java.util.Optional;

import static com.authservice.auth.util.Fixtures.buildInvalidUser;
import static com.authservice.auth.util.Fixtures.buildMockPasswordResetTokenResponse;
import static com.authservice.auth.util.Fixtures.buildMockResetPasswordRequest;
import static com.authservice.auth.util.Fixtures.generateMockJwt;
import static com.authservice.auth.util.Fixtures.mockUser;
import static com.authservice.auth.util.Fixtures.randomPassword;
import static org.hamcrest.Matchers.containsString;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@AutoConfigureMockMvc(addFilters = false) //disable security filters, in the test you don't need @WithMock or CSRF
@WebMvcTest(AuthController.class) // Specify the controller to test
class AuthControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private AuthService authService;

    @MockBean
    private UserRepository userRepository;

    @MockBean
    private PasswordEncoder passwordEncoder;

    @MockBean
    private JwtUtil jwtUtil;

    @Autowired
    private ObjectMapper objectMapper;

    // Tests for when registering a user

    @Test
    void shouldReturnBadRequestWhenUserAlreadyExists() throws Exception {
        User user = new User();
        user.setUsername("existingUser");
        user.setPassword("password5");

        String userExistsMessage = "User already exists - please log in";

        when(authService.registerUser(any(User.class)))
                .thenReturn(userExistsMessage);

        mockMvc.perform(post("/api/auth/signup")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(user)))
                .andExpect(status().isBadRequest())
                .andExpect(content().string(userExistsMessage));
    }

    @Test
    void shouldReturnOkWhenUserIsRegisteredSuccessfully() throws Exception {
        User user = new User();
        user.setUsername("newUser");
        user.setPassword("password123");

        String successMessage = "User registered successfully!";

        when(authService.registerUser(any(User.class)))
                .thenReturn(successMessage);

        mockMvc.perform(post("/api/auth/signup")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(user)))
                .andExpect(status().isOk())
                .andExpect(content().string(containsString(successMessage)));
    }

    @Test
    void shouldReturnOkWhenAuthenticationSucceeds() throws Exception {
        User user = new User();
        user.setUsername("existingUser");
        user.setPassword("password5");

        String jwtToken = "valid-jwt-token";

        when(authService.authenticateUser(any(User.class)))
                .thenReturn(jwtToken);

        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(user)))
                .andExpect(status().isOk())
                .andExpect(content().string("User authenticated"));
    }

    @Test
    void shouldReturnUnauthorisedWhenAuthenticationFails() throws Exception {
        User user = new User();
        user.setUsername("invalidUser");
        user.setPassword("wrongPassword");

        when(authService.authenticateUser(any(User.class)))
                .thenReturn(null);

        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(user)))
                .andExpect(status().isUnauthorized())
                .andExpect(content().string("Invalid credentials"));
    }

    //Tests for requestPasswordReset

    @Test
    void givenUserExists_whenRequestPasswordReset_thenReturnToken() throws Exception {
        // Given
        User mockUser = mockUser();
        String mockJwtToken = generateMockJwt(mockUser);

        PasswordResetTokenRequest request = new PasswordResetTokenRequest(mockUser.getUsername());
        PasswordResetTokenResponse response = buildMockPasswordResetTokenResponse(mockJwtToken);
        when(userRepository.findOptionalByUsername(mockUser.getUsername())).thenReturn(Optional.of(mockUser)); // Mock user repository
        when(authService.requestResetPasswordToken(mockUser.getUsername())).thenReturn(response);

        // When & Then
        mockMvc.perform(post("/api/auth/request-password-reset")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.resetToken").value(response.resetToken()));
    }

    @Test
    void givenUserDoesNotExist_whenRequestPasswordReset_thenReturnUserNotFound() throws Exception {
        // Given
        String username = "nonexistentuser";
        PasswordResetTokenRequest request = new PasswordResetTokenRequest(username);

        when(userRepository.findOptionalByUsername(username)).thenReturn(Optional.empty());
        when(authService.requestResetPasswordToken(username)).thenThrow(new UserNotFoundException("User does not exist"));

        // When & Then
        mockMvc.perform(post("/api/auth/request-password-reset")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.message").value("User does not exist"));
    }

    @Test
    void givenMissingUsername_whenRequestPasswordReset_thenReturnBadRequest() throws Exception {
        PasswordResetTokenRequest request = new PasswordResetTokenRequest(null);

        // When & Then
        mockMvc.perform(post("/api/auth/request-password-reset")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").value("Username is required"));
    }

    //Tests for resetPassword
    @Test
    void givenValidTokenAndNewPassword_whenResetPassword_thenReturnSuccess() throws Exception {
        // Given
        User mockUser = mockUser();
        String validToken = generateMockJwt(mockUser);
        String newPassword = randomPassword();

        ResetPasswordRequest request = buildMockResetPasswordRequest(validToken, newPassword);
        when(userRepository.findOptionalByUsername(mockUser.getUsername())).thenReturn(Optional.of(mockUser));
        when(jwtUtil.validateTokenAndRetrieveSubject(validToken)).thenReturn(mockUser.getUsername());


        // When & Then
        mockMvc.perform(post("/api/auth/reset-password")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk());
//                .andExpect(jsonPath("$.message").value("Password reset successfully"));
    }

    @Test
    void givenUserNotFound_whenResetPassword_thenReturnUserNotFound() throws Exception {
        // Given
        User invalidUser = buildInvalidUser();
        String validToken = generateMockJwt(invalidUser);
        String newPassword = randomPassword();
        ResetPasswordRequest request = new ResetPasswordRequest(validToken, newPassword);

        doThrow(new UserNotFoundException("User does not exist"))
                .when(authService).resetPassword(validToken, newPassword);

        // When & Then
        mockMvc.perform(post("/api/auth/reset-password")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.message").value("User does not exist"));
    }

    @Test
    void givenSamePassword_whenResetPassword_thenReturnBadRequest() throws Exception {
        // Given
        User mockUser = mockUser();

        String validToken = generateMockJwt(mockUser);
        String samePassword = mockUser.getPassword();

        ResetPasswordRequest request = buildMockResetPasswordRequest(validToken, samePassword);

        doThrow(new SamePasswordException("New password cannot be the same as the old password"))
                .when(authService).resetPassword(validToken, samePassword);

        // When & Then
        mockMvc.perform(post("/api/auth/reset-password")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").value("New password cannot be the same as the old password"));

        verify(authService, times(1)).resetPassword(validToken, samePassword);
    }

    @Test
    void givenTokenExpired_whenResetPassword_thenReturnBadRequest() throws Exception {
        // Given
        String expiredToken = "expiredtoken";
        String newPassword = randomPassword();
        ResetPasswordRequest request = new ResetPasswordRequest(expiredToken, newPassword);

        doThrow(new JWTVerificationException("Token has expired"))
                .when(authService).resetPassword(expiredToken, newPassword);
        // When & Then
        mockMvc.perform(post("/api/auth/reset-password")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").value("Token has expired"));
    }

    @Test
    void givenMissingToken_whenResetPassword_thenReturnBadRequest() throws Exception {
        // Given
        String newPassword = randomPassword();
        ResetPasswordRequest request = new ResetPasswordRequest(null, newPassword);

        // When & Then
        mockMvc.perform(post("/api/auth/reset-password")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").value("Token is required"));
    }

    @Test
    void givenInvalidToken_whenResetPassword_thenReturnBadRequest() throws Exception {
        // Given
        String invalidToken = "invalidtoken";
        String newPassword = "newpassword";
        ResetPasswordRequest invalidRequest = buildMockResetPasswordRequest(invalidToken, newPassword);

        doThrow(new JWTVerificationException("Invalid token"))
                .when(authService).resetPassword(invalidToken, newPassword);

        // When & Then
        mockMvc.perform(post("/api/auth/reset-password")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(invalidRequest)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").value("Invalid token"));
    }

}