export const useVoiceExerciseInput = ({ updateField }) => {
  const handleVoiceInput = (index, field, text) => {
    if (!text?.trim()) {
      alert("No speech detected.");
      return;
    }

    if (field === "duration") {
      const match = text.match(/\d+/);
      if (match) {
        updateField(index, "duration", parseInt(match[0], 10));
      } else {
        alert(`Could not extract number from "${text}".`);
      }
    } else if (field === "description") {
      updateField(index, "description", text.trim());
    }
  };

  return { handleVoiceInput };
};
