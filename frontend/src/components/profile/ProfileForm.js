import {
  TextField,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  OutlinedInput,
  Chip,
} from "@mui/material";
import { useState } from "react";
import VoiceInputGroup from "../VoiceInputGroup/VoiceInputGroup";
import { exercises } from "../../consts/exercises";

const validateName = (name) => /^[A-Za-z]{2,50}$/.test(name);
const validateDateOfBirth = (dob) => {
  const date = new Date(dob);
  const now = new Date();
  const min = new Date();
  const max = new Date();
  min.setFullYear(now.getFullYear() - 120);
  max.setFullYear(now.getFullYear() - 13);
  return date >= min && date <= max;
};

const ProfileForm = ({
  profile,
  setProfile,
  voiceEnabled = false,
  handleVoiceInput = () => {},
}) => {
  const [errors, setErrors] = useState({
    firstName: "",
    lastName: "",
    dateOfBirth: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    let error = "";

    if ((name === "firstName" || name === "lastName") && !validateName(value)) {
      error = `${name === "firstName" ? "First" : "Last"} name must be 2–50 alphabetic characters.`;
    }

    if (name === "dateOfBirth" && !validateDateOfBirth(value)) {
      error = "Date of birth must be between age 13 and 120.";
    }

    setErrors((prev) => ({ ...prev, [name]: error }));

    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleExerciseChange = (e) => {
    const value = e.target.value;
    setProfile((prev) => ({
      ...prev,
      exercisePreferences: typeof value === "string" ? value.split(",") : value,
    }));
  };

  const today = new Date();
  const maxDate = new Date(today.setFullYear(today.getFullYear() - 13)).toISOString().split("T")[0];
  const minDate = new Date(today.setFullYear(today.getFullYear() - 107))
    .toISOString()
    .split("T")[0]; // 120 - 13

  return (
    <>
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
            label={
              field === "dateOfBirth"
                ? "Date of birth"
                : field.charAt(0).toUpperCase() + field.slice(1)
            }
            name={field}
            type={field === "dateOfBirth" ? "date" : "text"}
            InputLabelProps={field === "dateOfBirth" ? { shrink: true } : {}}
            inputProps={field === "dateOfBirth" ? { min: minDate, max: maxDate } : {}}
            value={profile[field]}
            onChange={handleInputChange}
            error={!!errors[field]}
            helperText={errors[field]}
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
            name="exercisePreferences"
            value={profile.exercisePreferences}
            onChange={handleExerciseChange}
            input={<OutlinedInput label="Preferred Exercises" />}
            renderValue={(selected) => (
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {selected.map((id) => {
                  const ex = exercises.find((e) => e.id === id);
                  return ex ? <Chip key={id} label={ex.name} /> : null;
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
  );
};

export default ProfileForm;
