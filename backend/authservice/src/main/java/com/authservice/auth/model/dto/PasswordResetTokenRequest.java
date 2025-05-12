package com.authservice.auth.model.dto;

import jakarta.validation.constraints.NotBlank;

public record PasswordResetTokenRequest(
        @NotBlank(message = "Username is required")
        String username
) {
}
