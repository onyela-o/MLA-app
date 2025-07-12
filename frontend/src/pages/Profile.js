import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardActions,
  Typography,
  TextField,
  Avatar,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  Chip,
  OutlinedInput,
} from "@mui/material";
import Button from "../components/Button";
import { exercises } from "../consts/exercises";
import VoiceRecognition from "../components/VoiceRecognition";

const Profile = ({ currentUser }) => {
  const [profile, setProfile] = useState({
    firstName: "",
    lastName: "",
    dateOfBirth: "",
    exercisePreferences: [],
    profilePictureUrl: "",
  });

  const [editing, setEditing] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleExerciseChange = (e) => {
    const { value } = e.target;
    setProfile((prev) => ({
      ...prev,
      exercisePreferences:
        typeof value === "string" ? value.split(",") : value,
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfile((prev) => ({
          ...prev,
          profilePictureUrl: reader.result,
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEditToggle = () => {
    setEditing(!editing);
  };

  const handleSave = () => {
    console.log("Saved profile:", profile);
    setEditing(false);
  };

  return (
    <Card sx={{ maxWidth: 600, margin: "auto", mt: 5, p: 2 }}>
      <CardHeader title="Profile" sx={{ textAlign: "center" }} />
      <CardContent>
        <div style={{ textAlign: "center", marginBottom: "16px" }}>
          {profile.profilePictureUrl ? (
            <Avatar
              src={profile.profilePictureUrl}
              alt="Profile"
              sx={{ width: 100, height: 100, margin: "auto", mb: 2 }}
            />
          ) : (
            <Avatar sx={{ width: 100, height: 100, margin: "auto", mb: 2 }}>
              N/A
            </Avatar>
          )}
          {editing && (
            <Button variant="contained" component="label">
              Upload New Picture
              <input
                type="file"
                accept="image/*"
                hidden
                onChange={handleFileChange}
              />
            </Button>
          )}
        </div>

        {editing ? (
          <>
            <div
              style={{
                display: "flex",
                gap: "8px",
                alignItems: "center",
              }}
            >
              <TextField
                fullWidth
                margin="normal"
                label="First Name"
                name="firstName"
                value={profile.firstName}
                onChange={handleChange}
              />
              <VoiceRecognition
                onResult={(text) => {
                  setProfile((prev) => ({
                    ...prev,
                    firstName:
                      text.charAt(0).toUpperCase() +
                      text.slice(1),
                  }));
                }}
              />
            </div>

            <div
              style={{
                display: "flex",
                gap: "8px",
                alignItems: "center",
              }}
            >
              <TextField
                fullWidth
                margin="normal"
                label="Last Name"
                name="lastName"
                value={profile.lastName}
                onChange={handleChange}
              />
              <VoiceRecognition
                onResult={(text) => {
                  setProfile((prev) => ({
                    ...prev,
                    lastName:
                      text.charAt(0).toUpperCase() +
                      text.slice(1),
                  }));
                }}
              />
            </div>

            <div
              style={{
                display: "flex",
                gap: "8px",
                alignItems: "center",
              }}
            >
              <TextField
                fullWidth
                margin="normal"
                label="Date of Birth"
                name="dateOfBirth"
                type="date"
                InputLabelProps={{ shrink: true }}
                value={profile.dateOfBirth}
                onChange={handleChange}
              />
              <VoiceRecognition
                onResult={(text) => {
                  if (!text || !text.trim()) {
                    alert("No speech detected.");
                    return;
                  }

                  console.log("Heard date:", text);

                  const cleaned = text.replace(
                    /(\d+)(st|nd|rd|th)/gi,
                    "$1"
                  );

                  const parsedDate = new Date(cleaned);

                  if (!isNaN(parsedDate)) {
                    const isoDate = parsedDate
                      .toISOString()
                      .split("T")[0];
                    setProfile((prev) => ({
                      ...prev,
                      dateOfBirth: isoDate,
                    }));
                  } else {
                    alert(
                      `Could not parse a valid date from "${text}".`
                    );
                  }
                }}
              />
            </div>

            <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
              <FormControl fullWidth margin="normal">
                <InputLabel>Preferred Exercises</InputLabel>
                <Select
                  multiple
                  value={profile.exercisePreferences}
                  onChange={handleExerciseChange}
                  input={
                    <OutlinedInput label="Preferred Exercises" />
                  }
                  renderValue={(selected) => (
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: 8,
                      }}
                    >
                      {selected.map((id) => {
                        const option = exercises.find(
                          (opt) => opt.id === id
                        );
                        return option ? (
                          <Chip
                            key={id}
                            label={option.name}
                          />
                        ) : null;
                      })}
                    </div>
                  )}
                >
                  {exercises.map((exercise) => (
                    <MenuItem
                      key={exercise.id}
                      value={exercise.id}
                    >
                      {exercise.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <VoiceRecognition
                onResult={(text) => {
                  if (!text || !text.trim()) {
                    alert("No speech detected.");
                    return;
                  }

                  console.log("Heard exercise(s):", text);

                  const spokenWords = text
                    .toLowerCase()
                    .replace(/[^\w\s]/g, "")
                    .split(/\s+/);

                  const matchedIds = exercises
                    .filter((exercise) =>
                      spokenWords.some((word) =>
                        exercise.name
                          .toLowerCase()
                          .includes(word)
                      )
                    )
                    .map((exercise) => exercise.id);

                  if (matchedIds.length > 0) {
                    setProfile((prev) => ({
                      ...prev,
                      exercisePreferences: Array.from(
                        new Set([
                          ...prev.exercisePreferences,
                          ...matchedIds,
                        ])
                      ),
                    }));
                  } else {
                    alert(
                      `No matching exercise found for "${text}".`
                    );
                  }
                }}
              />
            </div>
          </>
        ) : (
          <>
            <Typography variant="body1">
              <strong>First Name:</strong>{" "}
              {profile.firstName || "Not set"}
            </Typography>
            <Typography variant="body1">
              <strong>Last Name:</strong>{" "}
              {profile.lastName || "Not set"}
            </Typography>
            <Typography variant="body1">
              <strong>Date of Birth:</strong>{" "}
              {profile.dateOfBirth || "Not set"}
            </Typography>
            <Typography variant="body1">
              <strong>Preferred Exercises:</strong>{" "}
              {profile.exercisePreferences.length > 0
                ? profile.exercisePreferences.join(", ")
                : "Not set"}
            </Typography>
          </>
        )}
      </CardContent>
      <CardActions sx={{ justifyContent: "center" }}>
        {editing ? (
          <Button
            variant="contained"
            color="primary"
            onClick={handleSave}
          >
            Save
          </Button>
        ) : (
          <Button
            variant="outlined"
            onClick={handleEditToggle}
          >
            Edit
          </Button>
        )}
      </CardActions>
    </Card>
  );
};

export default Profile;



