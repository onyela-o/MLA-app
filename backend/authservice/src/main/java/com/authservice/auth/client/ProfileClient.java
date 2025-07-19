package com.authservice.auth.client;

import com.authservice.auth.model.entity.User;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

import java.util.Map;

@Component
public class ProfileClient {

    private final RestTemplate restTemplate;
    private final String profileBaseUrl;

    public ProfileClient(RestTemplate restTemplate,
                         @Value("${profileservice.base-url}") String profileBaseUrl) {
        this.restTemplate = restTemplate;
        this.profileBaseUrl = profileBaseUrl;
    }

    public void createProfile(User user) {
        String endpoint = profileBaseUrl + '/';

        Map<String, Object> payload = Map.of(
            "userId", user.getId()
        );

        restTemplate.postForEntity(endpoint, payload, Void.class); // 🔄 CHANGED from PUT to POST
}
}