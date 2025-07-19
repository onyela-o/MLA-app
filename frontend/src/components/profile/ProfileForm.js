import {
  TextField,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  OutlinedInput,
  Chip,
} from "@mui/material";
import VoiceInputGroup from "../VoiceInputGroup/VoiceInputGroup"; // import your wrapper
import { exercises } from "../../consts/exercises";

const ProfileForm = ({
  profile,
  setProfile,
  voiceEnabled = false,
  handleVoiceInput = () => {},
  handleChange,
}) => {
  const handleExerciseChange = (e) => {
    const value = e.target.value;
    setProfile((prev) => ({
      ...prev,
      exercisePreferences: typeof value === "string" ? value.split(",") : value,
    }));
  };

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
            label={field === "dateOfBirth" ? "Date of Birth" : field.replace(/^\w/, (c) => c.toUpperCase())}
            name={field}
            type={field === "dateOfBirth" ? "date" : "text"}
            InputLabelProps={field === "dateOfBirth" ? { shrink: true } : {}}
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