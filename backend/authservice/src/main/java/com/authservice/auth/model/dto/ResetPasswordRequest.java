package com.authservice.auth.model.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Builder;

@Builder
public record ResetPasswordRequest(
        @NotBlank(message = "Token is required")
        String resetToken,
        @NotBlank(message = "New Password is required")
        String newPassword) {
}
