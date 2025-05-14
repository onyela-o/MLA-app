package com.authservice.auth.util;

import com.auth0.jwt.JWT;
import com.auth0.jwt.algorithms.Algorithm;
import com.authservice.auth.model.dto.PasswordResetTokenResponse;
import com.authservice.auth.model.dto.ResetPasswordRequest;
import com.authservice.auth.model.entity.User;
import com.github.javafaker.Faker;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Arrays;
import java.util.Date;
import java.util.Locale;
import java.util.UUID;

import static java.util.UUID.randomUUID;
import static javax.crypto.Cipher.SECRET_KEY;

public abstract class Fixtures {

    public static final Faker faker = new Faker(new Locale("en", "GB"));

    public static UUID USER_ID = randomUUID();
    public static String USERNAME = randomUsername();
    public static String PASSWORD = randomPassword();

    public static String randomUsername() {
        return faker.name().username();
    }

    public static String randomPassword() {
        return faker.internet().password();
    }

    public static User mockUser() {
        return new User(USER_ID.toString(), USERNAME, PASSWORD);
    }

    public static User mockUserWithUsername() {
        return new User(USER_ID.toString(), "test-user", PASSWORD);
    }

    public static User buildInvalidUser() {
        return new User("invalid-user", "invalid-user", "invalid-user");
    }

    public static PasswordResetTokenResponse buildMockPasswordResetTokenResponse(String token) {
        return PasswordResetTokenResponse.builder()
                .resetToken(token)
                .build();
    }

    public static String generateMockJwt(User user) {
        Algorithm algorithm = Algorithm.HMAC256(String.valueOf(SECRET_KEY));

        return JWT.create()
                .withIssuer("your-app")
                .withSubject(user.getUsername())
                .withClaim("userId", user.getId())
                .withClaim("roles", Arrays.asList(faker.lorem().word(), faker.lorem().word()))
                .withIssuedAt(Date.from(Instant.now()))
                .withExpiresAt(Date.from(Instant.now().plus(1, ChronoUnit.HOURS)))
                .sign(algorithm);
    }

    public static ResetPasswordRequest buildMockResetPasswordRequest(String token, String newPassword) {
        return ResetPasswordRequest.builder().resetToken(token)
                .newPassword(newPassword).build();
    }


}
