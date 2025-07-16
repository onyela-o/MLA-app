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
import VoiceToggle from "../components/VoiceToggle/VoiceToggle";

const Profile = ({ currentUser }) => {
  const [profile, setProfile] = useState({
    firstName: "",
    lastName: "",
    dateOfBirth: "",
    exercisePreferences: [],
    profilePictureUrl: "",
  });

  const [editing, setEditing] = useState(false);
  const [voiceEnabled, setVoiceEnabled ] = useState(false);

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
      exercisePreferences: typeof value === "string" ? value.split(",") : value,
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

  const handleVoiceInput = (field, text) => {
    if (!text || !text.trim()) {
      alert("No speech detected.");
      return;
    }

    if (field === "firstName") {
      setProfile((prev) => ({
        ...prev,
        firstName: text.trim(),
      }));
    } else if (field === "lastName") {
      setProfile((prev) => ({
        ...prev,
        lastName: text.trim(),
      }));
    } else if (field === "dateOfBirth") {
      const cleaned = text.replace(/(\d+)(st|nd|rd|th)/gi, "$1");
      const parsedDate = new Date(cleaned);
      if (!isNaN(parsedDate)) {
        const isoDate = parsedDate.toISOString().substring(0, 10);
        setProfile((prev) => ({
          ...prev,
          dateOfBirth: isoDate,
        }));
      } else {
        alert(`Could not parse date from "${text}".`);
      }
    } else if (field === "exercisePreferences") {
      const items = text
        .split(",")
        .map((t) => t.trim().toLowerCase())
        .filter(Boolean);

      const matchedIds = exercises
        .filter(
          (ex) => items.includes(ex.name.toLowerCase()) || items.includes(ex.id.toLowerCase())
        )
        .map((ex) => ex.id);

      if (matchedIds.length) {
        setProfile((prev) => ({
          ...prev,
          exercisePreferences: matchedIds,
        }));
      } else {
        alert(`No matching exercises found in "${text}".`);
      }
    }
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
            <Avatar sx={{ width: 100, height: 100, margin: "auto", mb: 2 }}>N/A</Avatar>
          )}
          {editing && (
            <Button variant="contained" component="label">
              Upload New Picture
              <input type="file" accept="image/*" hidden onChange={handleFileChange} />
            </Button>
          )}
        </div>

        {editing ? (
          <>
            <div>
              <VoiceToggle
                voiceEnabled={voiceEnabled}
                setVoiceEnabled={setVoiceEnabled}
              />
            </div>
            {/* First Name */}
            <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
              <TextField
                fullWidth
                margin="normal"
                label="First Name"
                name="firstName"
                value={profile.firstName}
                onChange={handleChange}
              />
              { voiceEnabled && (
              <VoiceRecognition onResult={(text) => handleVoiceInput("firstName", text)} />
              )}
            </div>

            {/* Last Name */}
            <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
              <TextField
                fullWidth
                margin="normal"
                label="Last Name"
                name="lastName"
                value={profile.lastName}
                onChange={handleChange}
              />
              { voiceEnabled && (
              <VoiceRecognition onResult={(text) => handleVoiceInput("lastName", text)} />
              )}
            </div>

            {/* Date of Birth */}
            <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
              <TextField
                fullWidth
                margin="normal"
                label="Date of Birth"
                name="dateOfBirth"
                helperText="said as Month/Date/Year e.g. March 10th 2000"
                type="date"
                InputLabelProps={{ shrink: true }}
                value={profile.dateOfBirth}
                onChange={handleChange}
              />
              { voiceEnabled && (
              <VoiceRecognition onResult={(text) => handleVoiceInput("dateOfBirth", text)} />
              )}
            </div>

            {/* Preferred Exercises */}
            <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
              <FormControl fullWidth margin="normal">
                <InputLabel>Preferred Exercises</InputLabel>
                <Select
                  multiple
                  value={profile.exercisePreferences}
                  onChange={handleExerciseChange}
                  input={<OutlinedInput label="Preferred Exercises" />}
                  renderValue={(selected) => (
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: 8,
                      }}
                    >
                      {selected.map((id) => {
                        const option = exercises.find((opt) => opt.id === id);
                        return option ? <Chip key={id} label={option.name} /> : null;
                      })}
                    </div>
                  )}
                >
                  {exercises.map((exercise) => (
                    <MenuItem key={exercise.id} value={exercise.id}>
                      {exercise.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              { voiceEnabled && (
              <VoiceRecognition
                onResult={(text) => handleVoiceInput("exercisePreferences", text)}
              />
              )}
            </div>
          </>
        ) : (
          <>
            <Typography variant="body1">
              <strong>First Name:</strong> {profile.firstName || "Not set"}
            </Typography>
            <Typography variant="body1">
              <strong>Last Name:</strong> {profile.lastName || "Not set"}
            </Typography>
            <Typography variant="body1">
              <strong>Date of Birth:</strong> {profile.dateOfBirth || "Not set"}
            </Typography>
            <Typography variant="body1">
              <strong>Preferred Exercises:</strong>{" "}
              {profile.exercisePreferences.length > 0
                ? profile.exercisePreferences
                    .map((id) => exercises.find((ex) => ex.id === id)?.name || id)
                    .join(", ")
                : "Not set"}
            </Typography>
          </>
        )}
      </CardContent>
      <CardActions sx={{ justifyContent: "center" }}>
        {editing ? (
          <Button variant="contained" color="primary" onClick={handleSave}>
            Save
          </Button>
        ) : (
          <Button variant="outlined" onClick={handleEditToggle}>
            Edit
          </Button>
        )}
      </CardActions>
    </Card>
  );
};

export default Profile;
