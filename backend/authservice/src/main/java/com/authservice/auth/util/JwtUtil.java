package com.authservice.auth.util;
import java.util.Date;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

import com.auth0.jwt.JWT;
import com.auth0.jwt.algorithms.Algorithm;
import com.auth0.jwt.exceptions.JWTVerificationException;
import com.auth0.jwt.interfaces.DecodedJWT;
import com.auth0.jwt.interfaces.JWTVerifier;


@Component
public class JwtUtil {
    private static final Logger logger = LoggerFactory.getLogger(JwtUtil.class); // Logger instance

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
        logger.info("Generating token for user: {}", username);
        String token = JWT.create()
                .withSubject(username)
                .withIssuedAt(new Date())
                .withExpiresAt(new Date(System.currentTimeMillis() + EXPIRATION_TIME))
                .sign(algorithm);
        logger.info("Token generated successfully for user: {}", username);
        return token;
    }

    public String validateTokenAndRetrieveSubject(String token) {
        logger.info("Validating token...");
        try {
            JWTVerifier verifier = JWT.require(algorithm).build();
            DecodedJWT jwt = verifier.verify(token);
            String subject = jwt.getSubject();
            logger.info("Token is valid. Subject: {}", subject);
            return subject; // username
        } catch (JWTVerificationException e) {
            logger.error("Token validation failed: {}", e.getMessage());
            return "Invalid token";
        }
    }    
}
