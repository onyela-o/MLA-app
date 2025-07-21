import { handleFieldsWithVoice } from "../utils/handleFieldsWithVoice";

export const useVoiceExerciseInput = ({ updateField }) => {
  const handleVoiceInput = (index, field, text) => {
    const update = (key, value) => {
      updateField(index, key, value);
    };

    handleFieldsWithVoice({ field, text, update });
  };

  return { handleVoiceInput };
};
