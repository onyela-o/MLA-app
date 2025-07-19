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
import VoiceToggle from "../components/VoiceToggle/VoiceToggle";
import VoiceRecognition from "../components/VoiceRecognition";
import VoiceInputGroup from "../components/VoiceInputGroup/VoiceInputGroup";
import { handleVoiceInput as handleVoiceInputHelper } from "../helpers/handleVoiceInputHelper";

const Profile = ({ currentUser }) => {
  const [profile, setProfile] = useState({
    firstName: "",
    lastName: "",
    dateOfBirth: "",
    exercisePreferences: [],
    profilePictureUrl: "",
  });

  const [editing, setEditing] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [message, setMessage] = useState("");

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

  const handleVoiceInput = (field, text) => {
    handleVoiceInputHelper({
      field,
      text,
      setProfile,
      setMessage,
    });
  };

  const handleEditToggle = () => {
    setEditing(!editing);
  };

  const handleSave = () => {
    console.log("Saved profile:", profile);
    setEditing(false);
  };

  const renderVoiceButton = (field) =>
    voiceEnabled && <VoiceRecognition onResult={(text) => handleVoiceInput(field, text)} />;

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
              <VoiceToggle voiceEnabled={voiceEnabled} setVoiceEnabled={setVoiceEnabled} />
            </div>
            <VoiceInputGroup
              fieldName="firstName"
              voiceEnabled={voiceEnabled}
              onVoiceInput={handleVoiceInput}
            >
              <TextField
                fullWidth
                margin="normal"
                label="First Name"
                name="firstName"
                value={profile.firstName}
                onChange={handleChange}
              />
            </VoiceInputGroup>

            <VoiceInputGroup
              fieldName="lastName"
              voiceEnabled={voiceEnabled}
              onVoiceInput={handleVoiceInput}
            >
              <TextField
                fullWidth
                margin="normal"
                label="Last Name"
                name="lastName"
                value={profile.lastName}
                onChange={handleChange}
              />
            </VoiceInputGroup>
            <VoiceInputGroup
              fieldName="dateOfBirth"
              voiceEnabled={voiceEnabled}
              onVoiceInput={handleVoiceInput}
            >
              <TextField
                fullWidth
                margin="normal"
                label="Date Of Birth"
                name="dateOfBirth"
                value={profile.dateOfBirth}
                onChange={handleChange}
              />
            </VoiceInputGroup>

            <VoiceInputGroup
              fieldName="exercisePreferences"
              voiceEnabled={voiceEnabled}
              onVoiceInput={handleVoiceInput}
            >
              <FormControl fullWidth margin="normal">
                <InputLabel>Preferred Exercises</InputLabel>
                <Select
                  multiple
                  value={profile.exercisePreferences}
                  onChange={handleExerciseChange}
                  input={<OutlinedInput label="Preferred Exercises" />}
                  renderValue={(selected) => (
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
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
            </VoiceInputGroup>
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
              <strong>Date of Birth:</strong>{" "}
              {profile.dateOfBirth ? new Date(profile.dateOfBirth).toDateString() : "Not set"}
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

        {message && (
          <Typography sx={{ mt: 2, color: "green", textAlign: "center" }}>{message}</Typography>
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
