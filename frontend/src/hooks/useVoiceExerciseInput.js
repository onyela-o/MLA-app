import { handleFieldsWithVoice } from "../utils/handleFieldsWithVoice";

export const useVoiceExerciseInput = ({ updateField }) => {
  const handleVoiceInput = (index, field, text) => {
    const update = (key, value) => {
      updateField(index, key, value);
    };

    const message = handleFieldsWithVoice({ field, text, update });
    if (message) {
      console.log(`[VoiceInput] ${message}`);
    }
  };

  return { handleVoiceInput };
};
