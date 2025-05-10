package com.authservice.auth;

import static org.hamcrest.Matchers.containsString;
import org.junit.jupiter.api.Test;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.authservice.auth.config.SecurityConfig;
import com.authservice.auth.controller.AuthController;
import com.authservice.auth.model.User;
import com.authservice.auth.service.AuthService;
import com.fasterxml.jackson.databind.ObjectMapper;


@WebMvcTest(AuthController.class)
@Import(SecurityConfig.class) 
public class AuthControllerTest {
    
    // MockMvc simulates HTTP requests to the controller
    @Autowired
    private MockMvc mockMvc;

    // ObjectMapper serializes Java objects to JSON
    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private AuthService authService;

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
}
