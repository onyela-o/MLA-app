import { TextField } from "@mui/material";
import VoiceInputGroup from "../../VoiceInputGroup/VoiceInputGroup";

const NameFieldGroup = ({ profile, setProfile, errors, setErrors, handleVoiceInput }) => {
  const validateName = (name) => /^[A-Za-z]{2,50}$/.test(name);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const error = !validateName(value)
      ? `${name === "firstName" ? "First" : "Last"} name must be 2–50 alphabetic characters.`
      : "";

    setErrors((prev) => ({ ...prev, [name]: error }));
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  return ["firstName", "lastName"].map((field) => (
    <VoiceInputGroup
      key={field}
      fieldName={field}
      voiceEnabled={true}
      onVoiceInput={handleVoiceInput}
    >
      <TextField
        fullWidth
        margin="normal"
        name={field}
        label={
          field
            .replace(/([A-Z])/g, " $1") // Split camelCase → "first Name"
            .toLowerCase() // → "first name"
            .replace(/^./, (s) => s.toUpperCase()) // → "First name"
        }
        value={profile[field]}
        onChange={handleChange}
        error={!!errors[field]}
        helperText={errors[field]}
      />
    </VoiceInputGroup>
  ));
};

export default NameFieldGroup;
