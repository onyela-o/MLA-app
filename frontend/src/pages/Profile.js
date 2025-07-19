import React from "react";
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
import VoiceInputGroup from "../components/VoiceInputGroup/VoiceInputGroup";
import { useVoiceForm } from "../hooks/useVoiceForm";

const Profile = ({ currentUser }) => {
  const {
    formData: profile,
    setFormData: setProfile,
    voiceEnabled,
    setVoiceEnabled,
    message,
    handleChange,
    handleVoiceInput,
  } = useVoiceForm({
    firstName: "",
    lastName: "",
    dateOfBirth: "",
    exercisePreferences: [],
    profilePictureUrl: "",
  });

  const [editing, setEditing] = React.useState(false);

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

  const handleSave = () => {
    console.log("Saved profile:", profile);
    setEditing(false);
  };

  return (
    <Card sx={{ maxWidth: 600, margin: "auto", mt: 5, p: 2 }}>
      <CardHeader title="Profile" sx={{ textAlign: "center" }} />
      <CardContent>
        {/* Avatar & Upload */}
        <div style={{ textAlign: "center", marginBottom: "16px" }}>
          <Avatar
            src={profile.profilePictureUrl}
            alt="Profile"
            sx={{ width: 100, height: 100, margin: "auto", mb: 2 }}
          >
            {!profile.profilePictureUrl && "N/A"}
          </Avatar>
          {editing && (
            <Button variant="contained" component="label">
              Upload New Picture
              <input type="file" accept="image/*" hidden onChange={handleFileChange} />
            </Button>
          )}
        </div>

        {editing ? (
          <>
            <VoiceToggle voiceEnabled={voiceEnabled} setVoiceEnabled={setVoiceEnabled} />

            {["firstName", "lastName", "dateOfBirth"].map((field) => (
              <VoiceInputGroup
                key={field}
                fieldName={field}
                voiceEnabled={voiceEnabled}
                onVoiceInput={handleVoiceInput}
              >
                <TextField
                  fullWidth
                  margin="normal"
                  label={field.replace(/([A-Z])/g, " $1")}
                  name={field}
                  value={profile[field]}
                  onChange={handleChange}
                />
              </VoiceInputGroup>
            ))}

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
            {["firstName", "lastName", "dateOfBirth"].map((field) => (
              <Typography variant="body1" key={field}>
                <strong>{field.replace(/([A-Z])/g, " $1")}:</strong>{" "}
                {field === "dateOfBirth" && profile[field]
                  ? new Date(profile[field]).toDateString()
                  : profile[field] || "Not set"}
              </Typography>
            ))}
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
        <Button
          variant={editing ? "contained" : "outlined"}
          color="primary"
          onClick={editing ? handleSave : () => setEditing(true)}
        >
          {editing ? "Save" : "Edit"}
        </Button>
      </CardActions>
    </Card>
  );
};

export default Profile;
