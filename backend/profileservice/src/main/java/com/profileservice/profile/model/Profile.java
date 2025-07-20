package com.profileservice.profile.model;

import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import javax.validation.constraints.NotBlank;
import java.time.LocalDate;
import java.time.Period;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "profiles")
public class Profile {

    @Id
    private String profileId;

    @NotBlank
    private String userId;

    private String firstName;
    private String lastName;
    private LocalDate dateOfBirth;
    private List<String> exercisePreferences;
    private String profilePictureUrl;

    public Profile updateFrom(Profile newData) {
        if (!this.userId.equals(newData.getUserId())) {
            throw new IllegalArgumentException("userId cannot be changed");
        }
        this.firstName = newData.getFirstName();
        this.lastName = newData.getLastName();
        this.dateOfBirth = newData.getDateOfBirth();
        this.exercisePreferences = newData.getExercisePreferences();
        this.profilePictureUrl = newData.getProfilePictureUrl();
        return this;
    }

    public String getUserIdOrThrow() {
        if (userId == null || userId.trim().isEmpty()) {
            throw new IllegalStateException("userId is required");
        }
        return userId;
    }

    public String getFullName() {
        if (firstName == null && lastName == null)
            return "";
        if (firstName == null)
            return lastName;
        if (lastName == null)
            return firstName;
        return firstName + " " + lastName;
    }

    public Integer getAge() {
        if (dateOfBirth == null) {
            return null;
        }
        return Period.between(dateOfBirth, LocalDate.now()).getYears();
    }

    public void setDateOfBirth(LocalDate dateOfBirth) {
        if (dateOfBirth != null) {
            this.dateOfBirth = dateOfBirth;
        } else {
            this.dateOfBirth = null;
        }
    }
}