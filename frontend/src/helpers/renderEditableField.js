import VoiceInputGroup from "../components/VoiceInputGroup/VoiceInputGroup";
import { TextField } from "@mui/material";

const formatLabel = (field) => field.replace(/([A-Z])/g, " $1");

export const renderEditableField = (field, value, handleChange, handleVoiceInput, voiceEnabled) => (
  <VoiceInputGroup
    key={field}
    fieldName={field}
    voiceEnabled={voiceEnabled}
    onVoiceInput={handleVoiceInput}
  >
    <TextField
      fullWidth
      margin="normal"
      label={formatLabel(field)}
      name={field}
      value={value}
      onChange={handleChange}
    />
  </VoiceInputGroup>
);
