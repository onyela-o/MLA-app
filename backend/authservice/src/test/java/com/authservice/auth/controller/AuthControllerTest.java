package com.authservice.auth.controller;

import org.junit.jupiter.api.Test;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.jwt;
import org.springframework.test.web.servlet.MockMvc;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.authservice.auth.model.entity.User;
import com.authservice.auth.service.UserService;

@WebMvcTest(AuthController.class)
class AuthControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private UserService userService;

    private final String uid = "test-uid";
    private final String email = "test@example.com";

    private User mockUser() {
        User user = new User();
        user.setId("123");
        user.setUid(uid);
        user.setEmail(email);
        user.setRole("user");
        user.setOnboardingComplete(true);
        return user;
    }

    @Test
    void shouldCallSyncUserOnSignupHeader() throws Exception {
        when(userService.syncUserFromFirebase(uid, email)).thenReturn(mockUser());

        mockMvc.perform(get("/api/auth/me")
                .with(jwt().jwt(jwt -> jwt.subject(uid).claim("email", email)))
                .header("X-User-Signup", "true"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.uid").value(uid))
            .andExpect(jsonPath("$.email").value(email))
            .andExpect(jsonPath("$.role").value("user"))
            .andExpect(jsonPath("$.onboardingComplete").value(true));

        verify(userService).syncUserFromFirebase(uid, email);
    }

    @Test
    void shouldCallGetUserByUidWhenNoSignupHeader() throws Exception {
        when(userService.getUserByUid(uid)).thenReturn(mockUser());

        mockMvc.perform(get("/api/auth/me")
                .with(jwt().jwt(jwt -> jwt.subject(uid).claim("email", email))))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.uid").value(uid));

        verify(userService).getUserByUid(uid);
        verify(userService, never()).syncUserFromFirebase(anyString(), anyString());
    }
}
