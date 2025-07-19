import React, { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  Typography,
  CardHeader,
  CardActions,
  Snackbar,
  Alert,
  CircularProgress,
  Box,
} from "@mui/material";
import Button from "../components/Button";
import ProfileAvatar from "../components/profile/ProfileAvatar";
import ProfileForm from "../components/profile/ProfileForm";
import ProfileDisplay from "../components/profile/ProfileDisplay";
import { useProfile } from "../hooks/useProfile";

const Profile = ({ currentUser }) => {
  const [profile, setProfile] = useState(null);
  const [editing, setEditing] = useState(false);
  const [successSnackbarOpen, setSuccessSnackbarOpen] = useState(false);

  const {
    getProfile,
    saveProfile,
    loading,
    error: profileError,
  } = useProfile(currentUser);

  useEffect(() => {
    if (!currentUser) return;

    const loadProfile = async () => {
      const data = await getProfile();
      if (data) {
        setProfile({
          firstName: data.firstName || "",
          lastName: data.lastName || "",
          dateOfBirth: data.dateOfBirth?.split("T")[0] || "",
          exercisePreferences: data.exercisePreferences || [],
          profilePictureUrl: data.profilePictureUrl || "",
        });
      }
    };

    loadProfile();
  }, [currentUser]);

  const handleSave = async (updatedProfile) => {
    const success = await saveProfile(updatedProfile);
    if (success) {
      setProfile(updatedProfile);
      setEditing(false);
      setSuccessSnackbarOpen(true);
    }
  };

  const handleSnackbarClose = (_, reason) => {
    if (reason !== "clickaway") setSuccessSnackbarOpen(false);
  };

  if (loading && !profile) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (profileError && !profile) {
    return (
      <Box sx={{ textAlign: "center", mt: 8 }}>
        <Typography color="error" variant="body1">
          Failed to load profile. Please try again later.
        </Typography>
      </Box>
    );
  }

  if (!profile) return null;

  return (
    <Card sx={{ maxWidth: 600, margin: "auto", mt: 5, p: 2 }}>
      <CardHeader title="Profile" sx={{ textAlign: "center" }} />
      <CardContent>
        {profileError && (
          <Typography color="error" align="center" mb={2}>
            {profileError.message || "Something went wrong."}
          </Typography>
        )}

        <ProfileAvatar
          profilePictureUrl={profile.profilePictureUrl}
          onImageUpload={(url) =>
            setProfile((prev) => ({ ...prev, profilePictureUrl: url }))
          }
          editable={editing}
        />

        {editing ? (
          <ProfileForm profile={profile} setProfile={setProfile} />
        ) : (
          <ProfileDisplay profile={profile} />
        )}
      </CardContent>

      <CardActions sx={{ justifyContent: "center" }}>
        {editing ? (
          <Button onClick={() => handleSave(profile)} loading={loading}>
            Save
          </Button>
        ) : (
          <Button variant="outlined" onClick={() => setEditing(true)}>
            Edit
          </Button>
        )}
      </CardActions>

      <Snackbar
        open={successSnackbarOpen}
        autoHideDuration={3000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity="success"
          onClose={handleSnackbarClose}
          sx={{ width: "100%" }}
        >
          Profile saved successfully!
        </Alert>
      </Snackbar>
    </Card>
  );
};

export default Profile;
