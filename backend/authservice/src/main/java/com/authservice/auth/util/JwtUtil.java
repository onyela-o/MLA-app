package com.authservice.auth.util;
import java.util.Date;

import org.springframework.stereotype.Component;

import com.auth0.jwt.JWT;
import com.auth0.jwt.algorithms.Algorithm;
import com.auth0.jwt.exceptions.JWTVerificationException;
import com.auth0.jwt.interfaces.DecodedJWT;
import com.auth0.jwt.interfaces.JWTVerifier;


@Component
public class JwtUtil {

    private final String SECRET;
    private final long EXPIRATION_TIME;
    private final Algorithm algorithm;

    // Default constructor for dev (using hardcoded values)
    public JwtUtil() {
        this.SECRET = "my_jwt_secret_key"; // Temporary for dev
        this.EXPIRATION_TIME = 86400000; // 24 hours for dev
        this.algorithm = Algorithm.HMAC256(SECRET);
    }

    public String generateToken(String username) {
        return JWT.create()
                .withSubject(username)
                .withIssuedAt(new Date())
                .withExpiresAt(new Date(System.currentTimeMillis() + EXPIRATION_TIME))
                .sign(algorithm);
    }

    public String validateTokenAndRetrieveSubject(String token) {
        try {
            JWTVerifier verifier = JWT.require(algorithm).build();
            DecodedJWT jwt = verifier.verify(token);
            return jwt.getSubject(); // username
        } catch (JWTVerificationException e) {
            return "Invalid token";
        }
    }    
}
