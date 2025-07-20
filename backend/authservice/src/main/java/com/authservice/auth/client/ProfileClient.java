package com.authservice.auth.client;

import com.authservice.auth.model.entity.User;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

import java.util.Map;

@Component
@RequiredArgsConstructor
public class ProfileClient {

    private final RestTemplate restTemplate;

    @Value("${profileservice.base-url}")
    private String profileBaseUrl;

    public void createProfile(User user) {
        String endpoint = profileBaseUrl + "/";
        Map<String, Object> payload = Map.of("userId", user.getId());
        restTemplate.postForEntity(endpoint, payload, Void.class);
    }
}