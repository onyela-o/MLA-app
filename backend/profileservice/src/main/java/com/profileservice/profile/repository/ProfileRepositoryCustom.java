package com.profileservice.profile.repository;

import com.profileservice.profile.model.Profile;

import java.util.Optional;

public interface ProfileRepositoryCustom {
    Optional<Profile> updateProfile(Profile profile);
}
