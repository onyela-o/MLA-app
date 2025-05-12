package com.authservice.auth.model.dto;

import lombok.Builder;

@Builder
public record PasswordResetTokenResponse(String resetToken) {
}
