import { Typography } from "@mui/material";

const ProfileDisplay = ({ profile }) => (
  <>
    <Typography>
      <strong>First Name:</strong> {profile.firstName || "Not set"}
    </Typography>
    <Typography>
      <strong>Last Name:</strong> {profile.lastName || "Not set"}
    </Typography>
    <Typography>
      <strong>Date of Birth:</strong> {profile.dateOfBirth || "Not set"}
    </Typography>
    <Typography>
      <strong>Preferred Exercises:</strong>{" "}
      {profile.exercisePreferences.length
        ? profile.exercisePreferences.join(", ")
        : "Not set"}
    </Typography>
  </>
);

export default ProfileDisplay;
