import { Avatar, Button } from "@mui/material";

const ProfileAvatar = ({ profilePictureUrl, onImageUpload, editable }) => {
  const handleFileChange = (event) => {
    const file = event.target.files[0];
    const reader = new FileReader();

    reader.onloadend = () => {
      onImageUpload(reader.result);
    };

    if (file) reader.readAsDataURL(file);
  };

  return (
    <div style={{ textAlign: "center", marginBottom: 16 }}>
      <Avatar
        src={profilePictureUrl}
        alt="Profile"
        sx={{ width: 100, height: 100, margin: "auto", mb: 2 }}
      />
      {editable && (
        <Button variant="contained" component="label" sx={{ mt: 2 }}>
          Upload Picture
          <input
            type="file"
            hidden
            accept="image/*"
            onChange={handleFileChange}
          />
        </Button>
      )}
    </div>
  );
};

export default ProfileAvatar;
