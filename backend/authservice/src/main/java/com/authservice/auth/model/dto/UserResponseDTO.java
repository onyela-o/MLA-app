package com.authservice.auth.model.dto;

/**
 * DTO used to send user information from the backend to the frontend.
 *
 * <p>
 * This class includes only safe and relevant user fields that can be shown to the client,
 * such as the Firebase UID, email, role, and onboarding status.
 * </p>
 *
 * <p>
 * It matches the structure of the updated {@code User} entity and is returned
 * in secure endpoints where the frontend needs to fetch the current user's data.
 * </p>
 */
public record UserResponseDTO(
    String id,
    String uid,
    String email,
    String role,
    boolean onboardingComplete
) {}