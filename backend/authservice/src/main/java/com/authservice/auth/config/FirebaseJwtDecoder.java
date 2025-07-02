package com.authservice.auth.config;

import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.security.oauth2.jwt.JwtValidators;
import org.springframework.security.oauth2.jwt.NimbusJwtDecoder;

public class FirebaseJwtDecoder {

    public static JwtDecoder fromIssuerLocation(String issuer) {
        String jwkSetUri = "https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com";

        NimbusJwtDecoder jwtDecoder = NimbusJwtDecoder.withJwkSetUri(jwkSetUri).build();
        jwtDecoder.setJwtValidator(
            JwtValidators.createDefaultWithIssuer(issuer)
        );

        return jwtDecoder;
    }
}
