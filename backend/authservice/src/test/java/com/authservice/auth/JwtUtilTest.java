package com.authservice.auth;

import static org.junit.jupiter.api.Assertions.assertEquals;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import com.authservice.auth.util.JwtUtil;

public class JwtUtilTest {

     private JwtUtil jwtUtil;
    
    @BeforeEach
    void setUp() {
        jwtUtil = new JwtUtil();
    }

    @Test
    void shouldReturnSameSubjectAfterTokenGenerationAndValidation() {
        String username = "alice";
        String token = jwtUtil.generateToken(username);
        String subject = jwtUtil.validateTokenAndRetrieveSubject(token);
        assertEquals(username, subject);
    }

    @Test
    void shouldReturnInvalidTokenMessageForInvalidToken() {
        // token does not conform to the JWT structure
        String invalidToken = "this.is.not.valid";
        String result = jwtUtil.validateTokenAndRetrieveSubject(invalidToken);
        assertEquals("Invalid token", result);
    }

}
