package com.authservice.auth.model.entity;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "users")
public class User {

    @Id
    private String id; // MongoDB document ID

    @NotNull
    private String uid; // Firebase UID

    @Email
    @NotNull
    private String email; // Firebase email

    private String role = "user"; // Default role: "user" or "admin", etc.

    private boolean onboardingComplete = false; // Track if the user has completed onboarding/tutorial
}
