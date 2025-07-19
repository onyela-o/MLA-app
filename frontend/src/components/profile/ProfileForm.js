import {
  TextField,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  OutlinedInput,
  Chip,
} from "@mui/material";
import {exercises} from "../../consts/exercises";

const ProfileForm = ({ profile, setProfile }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const handleExerciseChange = (e) => {
    const value = e.target.value;
    setProfile((prev) => ({
      ...prev,
      exercisePreferences: typeof value === "string" ? value.split(",") : value,
    }));
  };

  return (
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
    </>
  );
};

export default ProfileForm;
