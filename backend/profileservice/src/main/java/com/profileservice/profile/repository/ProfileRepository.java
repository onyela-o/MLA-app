package com.profileservice.profile.repository;

import com.profileservice.profile.model.Profile;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.Optional;

public interface ProfileRepository extends MongoRepository<Profile, String>, ProfileRepositoryCustom {
    Optional<Profile> findByUserId(String userId);
}