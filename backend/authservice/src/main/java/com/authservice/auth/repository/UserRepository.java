package com.authservice.auth.repository;

import com.authservice.auth.model.entity.User;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.Optional;

public interface UserRepository extends MongoRepository<User, String> {
    User findByUsername(String username);

    boolean existsByUsername(String username);

    Optional<User> findOptionalByUsername(String username);
}
