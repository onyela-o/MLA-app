package com.profileservice.profile.repository;

import com.profileservice.profile.model.Profile;
import lombok.RequiredArgsConstructor;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.data.mongodb.core.query.Update;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
@RequiredArgsConstructor
public class ProfileRepositoryImpl implements ProfileRepositoryCustom {
    private final MongoTemplate mongoTemplate;

    @Override
    public Optional<Profile> updateProfile(Profile profile) {
        if (profile.getUserId() == null) {
            return Optional.empty();
        }
        Query query = new Query(Criteria.where("userId").is(profile.getUserId()));
        Update update = new Update()
                .set("firstName", profile.getFirstName())
                .set("lastName", profile.getLastName())
                .set("dateOfBirth", profile.getDateOfBirth())
                .set("exercisePreferences", profile.getExercisePreferences())
                .set("profilePictureUrl", profile.getProfilePictureUrl());
        // findAndModify returns the document before modification by default.
        // To return the updated document, set returnNew = true.
        Profile updatedProfile = mongoTemplate.findAndModify(
                query,
                update,
                org.springframework.data.mongodb.core.FindAndModifyOptions.options().returnNew(true),
                Profile.class);
        return Optional.ofNullable(updatedProfile);
    }
}
