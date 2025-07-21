import { TextField } from "@mui/material";
import VoiceInputGroup from "../../VoiceInputGroup/VoiceInputGroup";

const validateDateOfBirth = (dob) => {
  const date = new Date(dob);
  const now = new Date();
  const min = new Date();
  const max = new Date();
  min.setFullYear(now.getFullYear() - 120);
  max.setFullYear(now.getFullYear() - 13);
  return date >= min && date <= max;
};

const DateOfBirthField = ({ profile, setProfile, error, setError, handleVoiceInput }) => {
  const handleChange = (e) => {
    const value = e.target.value;
    const error = !validateDateOfBirth(value)
      ? "Date of birth must be between age 13 and 120."
      : "";

    setError(error);
    setProfile((prev) => ({ ...prev, dateOfBirth: value }));
  };

  const today = new Date();
  const maxDate = new Date(today.setFullYear(today.getFullYear() - 13)).toISOString().split("T")[0];
  const minDate = new Date(today.setFullYear(today.getFullYear() - 107))
    .toISOString()
    .split("T")[0];

  return (
    <VoiceInputGroup fieldName="dateOfBirth" voiceEnabled={true} onVoiceInput={handleVoiceInput}>
      <TextField
        fullWidth
        margin="normal"
        label="Date of birth"
        name="dateOfBirth"
        type="date"
        InputLabelProps={{ shrink: true }}
        inputProps={{ min: minDate, max: maxDate }}
        value={profile.dateOfBirth}
        onChange={handleChange}
        error={!!error}
        helperText={error}
      />
    </VoiceInputGroup>
  );
};

export default DateOfBirthField;
