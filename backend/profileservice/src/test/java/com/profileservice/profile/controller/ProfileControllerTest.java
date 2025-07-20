package com.profileservice.profile.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.profileservice.profile.model.Profile;
import com.profileservice.profile.service.ProfileService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.web.client.RestTemplate;

import java.time.LocalDate;
import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@AutoConfigureMockMvc(addFilters = false)
@WebMvcTest(ProfileController.class)
class ProfileControllerTest {

        @Autowired
        private MockMvc mockMvc;

        @MockBean
        private ProfileService profileService;

        @MockBean
        private RestTemplate restTemplate;

        @Autowired
        private ObjectMapper objectMapper;

        @Test
        void shouldReturnProfileWhenUserIdExists() throws Exception {
                Profile profile = Profile.builder().userId("user123").firstName("Angela").build();

                when(profileService.getProfileByUserId("user123")).thenReturn(profile);

                mockMvc.perform(get("/api/profile/user123"))
                                .andExpect(status().isOk())
                                .andExpect(jsonPath("$.userId").value("user123"))
                                .andExpect(jsonPath("$.firstName").value("Angela"));
        }

        @Test
        void shouldCreateProfile() throws Exception {
                Profile profile = Profile.builder()
                                .userId("user123")
                                .firstName("Angela")
                                .lastName("Smith")
                                .dateOfBirth(LocalDate.of(1995, 5, 20))
                                .exercisePreferences(List.of("running", "yoga"))
                                .build();

                when(profileService.createProfile(any(Profile.class))).thenReturn(profile);

                mockMvc.perform(post("/api/profile")
                                .contentType(MediaType.APPLICATION_JSON)
                                .content(objectMapper.writeValueAsString(profile)))
                                .andExpect(status().isOk())
                                .andExpect(jsonPath("$.userId").value("user123"));
        }

        @Test
        void shouldUpdateExistingProfile() throws Exception {
                Profile updatedProfile = Profile.builder()
                                .userId("user123")
                                .firstName("Angela")
                                .lastName("Smith")
                                .dateOfBirth(LocalDate.of(1995, 5, 20))
                                .exercisePreferences(List.of("running", "yoga"))
                                .build();

                when(profileService.updateProfile(any(Profile.class))).thenReturn(updatedProfile);

                mockMvc.perform(put("/api/profile")
                                .contentType(MediaType.APPLICATION_JSON)
                                .content(objectMapper.writeValueAsString(updatedProfile)))
                                .andExpect(status().isOk())
                                .andExpect(jsonPath("$.userId").value("user123"))
                                .andExpect(jsonPath("$.firstName").value("Angela"))
                                .andExpect(jsonPath("$.lastName").value("Smith"));
        }
}