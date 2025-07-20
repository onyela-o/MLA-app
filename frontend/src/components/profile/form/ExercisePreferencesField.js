import { Select, MenuItem, InputLabel, FormControl, OutlinedInput, Chip } from "@mui/material";
import VoiceInputGroup from "../../VoiceInputGroup/VoiceInputGroup";
import { exercises } from "../../../consts/exercises";
const ExercisePreferencesField = ({ profile, setProfile, handleVoiceInput }) => {
  const handleExerciseChange = (e) => {
    const value = e.target.value;
    setProfile((prev) => ({
      ...prev,
      exercisePreferences: typeof value === "string" ? value.split(",") : value,
    }));
  };

  return (
    <VoiceInputGroup
      fieldName="exercisePreferences"
      voiceEnabled={true}
      onVoiceInput={handleVoiceInput}
    >
      <FormControl fullWidth margin="normal">
        <InputLabel>Preferred exercises</InputLabel>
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
  );
};

export default ExercisePreferencesField;
