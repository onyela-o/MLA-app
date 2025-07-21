import { useState } from "react";
import { exercises } from "../consts/exercises";
import { handleFieldsWithVoice } from "../utils/handleFieldsWithVoice";
import { reportError } from "../utils/reportError";

export const useTrackExerciseFormHandler = () => {
  const [state, setState] = useState({
    exerciseType: "",
    description: "",
    duration: 0,
    date: new Date(),
  });
  const [customExerciseType, setCustomExerciseType] = useState("");
  const [message, setMessage] = useState("");

  const update = (field, value) => {
    if (field === "customExerciseType") {
      setCustomExerciseType(value);
    } else {
      setState((prev) => ({ ...prev, [field]: value }));
    }
  };

  const handleSelect = (value) => {
    update("exerciseType", value);
    if (value !== "other") {
      setCustomExerciseType("");
    }
  };

  const handleVoiceInput = (field, text) => {
    if (field === "exerciseType") {
      const normalized = text.trim().toLowerCase();
      const match = exercises.find(
        (ex) => ex.id.toLowerCase() === normalized || ex.name.toLowerCase() === normalized
      );

      if (match) {
        handleSelect(match.id);
        setMessage(`Exercise type set to "${match.name}".`);
        return;
      } else if (normalized === "other") {
        handleSelect("other");
        setMessage(`Exercise type set to "Other".`);
        return;
      } else {
        alert(`Unrecognized exercise type: "${text}".`);
        reportError("Unrecognized exercise type in voice input", "voice-input", {
          field,
          input: text,
        });
        return;
      }
    }

    const resultMessage = handleFieldsWithVoice({ field, text, update });
    if (resultMessage) {
      setMessage(resultMessage);
      setTimeout(() => setMessage(""), 3000);
    }
  };

  return {
    state,
    setState,
    customExerciseType,
    setCustomExerciseType,
    message,
    setMessage,
    handleVoiceInput,
    handleSelect,
  };
};
