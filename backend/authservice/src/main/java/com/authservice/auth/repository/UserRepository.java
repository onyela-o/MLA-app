package com.authservice.auth.repository;

import java.util.Optional;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.authservice.auth.model.entity.User;

public interface UserRepository extends MongoRepository<User, String> {

    Optional<User> findByUid(String uid);
    Optional<User> findByEmail(String email);
}