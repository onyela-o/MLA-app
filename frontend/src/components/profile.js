import React, { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardActions,
  Typography,
  TextField,
  Button,
  Avatar,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  Chip,
  OutlinedInput,
  Snackbar,
  Alert,
} from "@mui/material";
import axios from "axios";
import config from "../config";
import { exerciseOptions } from "../consts/exerciseOptions";

const Profile = ({ currentUser }) => {
  const [profile, setProfile] = useState({
    firstName: "",
    lastName: "",
    dateOfBirth: "",
    exercisePreferences: [],
    profilePictureUrl: "",
  });
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState("");
  const [successSnackbarOpen, setSuccessSnackbarOpen] = useState(false);

  const fetchProfile = async () => {
    if (!currentUser) return;

    try {
      const response = await axios.get(
        `${config.apiUrl}/api/profile/${currentUser}`
      );
      const data = response.data;
      console.log("Fetched profile:", data);

      setProfile({
        firstName: data.firstName || "",
        lastName: data.lastName || "",
        ...(data.dateOfBirth
          ? { dateOfBirth: data.dateOfBirth.split("T")[0] }
          : {}),
        exercisePreferences: data.exercisePreferences
          ? data.exercisePreferences
          : [],
        profilePictureUrl: data.profilePictureUrl || "",
      });
    } catch (err) {
      console.error("Error fetching profile:", err);
      setError("Failed to load profile.");
    }
  };

  useEffect(() => {
    fetchProfile();
  }, [currentUser]);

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

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64Image = reader.result;
      setProfile((prevProfile) => ({
        ...prevProfile,
        profilePictureUrl: base64Image,
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleEditToggle = () => {
    setEditing(!editing);
  };

  const handleSave = async () => {
    console.log("Saving profile:", profile);
    setEditing(false);

    try {
      const updatedProfile = {
        userId: currentUser,
        ...profile,
        exercisePreferences: profile.exercisePreferences,
      };

      await axios.put(`${config.apiUrl}/api/profile/`, updatedProfile);
      console.log("Profile updated successfully");

      // Refresh the profile after save
      fetchProfile();

      // Show success message
      setSuccessSnackbarOpen(true);
    } catch (err) {
      console.error("Error updating profile:", err);
      setError("Failed to save profile.");
    }
  };

  const handleSnackbarClose = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    setSuccessSnackbarOpen(false);
  };

  return (
    <Card sx={{ maxWidth: 600, margin: "auto", mt: 5, p: 2 }}>
      <CardHeader title="Profile" sx={{ textAlign: "center" }} />
      <CardContent>
        {error && (
          <Typography color="error" align="center" marginBottom={2}>
            {error}
          </Typography>
        )}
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
            <Button variant="contained" component="label" sx={{ mt: 2 }}>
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
            <TextField
              fullWidth
              margin="normal"
              label="First Name"
              name="firstName"
              value={profile.firstName}
              onChange={handleChange}
            />
            <TextField
              fullWidth
              margin="normal"
              label="Last Name"
              name="lastName"
              value={profile.lastName}
              onChange={handleChange}
            />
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
                      const option = exerciseOptions.find(
                        (opt) => opt.id === id
                      );
                      return option ? (
                        <Chip key={id} label={option.name} />
                      ) : null;
                    })}
                  </div>
                )}
              >
                {exerciseOptions.map((exercise) => (
                  <MenuItem key={exercise.id} value={exercise.id}>
                    {exercise.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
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
                ? profile.exercisePreferences.join(", ")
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

      {/* Snackbar for successful save */}
      <Snackbar
        open={successSnackbarOpen}
        autoHideDuration={3000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={handleSnackbarClose}
          severity="success"
          sx={{ width: "100%" }}
        >
          Profile saved successfully!
        </Alert>
      </Snackbar>
    </Card>
  );
};

export default Profile;
