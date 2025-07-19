import { useState } from "react";
import { exercises } from "../consts/exercises";

export const useTrackExerciseFormHandler = (initialState) => {
  const [state, setState] = useState({
    exerciseType: "",
    description: "",
    duration: 0,
    date: new Date(),
  });
  const [customExerciseType, setCustomExerciseType] = useState("");
  const [message, setMessage] = useState("");

  const handleSelect = (exerciseId) => {
    const normalised = exerciseId.trim().toLowerCase();
    setState((prev) => ({
      ...prev,
      exerciseType: normalised,
    }));
    if (normalised !== "other") {
      setCustomExerciseType("");
    }
  };

  const handleVoiceInput = (field, text) => {
    if (!text || !text.trim()) {
      alert("No speech detected.");
      return;
    }

    if (field === "date") {
      const cleaned = text.replace(/(\d+)(st|nd|rd|th)/gi, "$1");
      const parsedDate = new Date(cleaned);
      if (!isNaN(parsedDate)) {
        setState((prev) => ({
          ...prev,
          date: parsedDate,
        }));
        setMessage(`Date set to ${parsedDate.toDateString()}`);
      } else {
        alert(`Could not parse date from "${text}".`);
      }
    } else if (field === "exerciseType") {
      const normalized = text.trim().toLowerCase();
      const match = exercises.find(
        (ex) => ex.id.toLowerCase() === normalized || ex.name.toLowerCase() === normalized
      );

      if (match) {
        handleSelect(match.id);
        setMessage(`Exercise type set to "${match.name}".`);
      } else if (normalized === "other") {
        handleSelect("other");
        setMessage(`Exercise type set to "Other".`);
      } else {
        alert(`Unrecognized exercise type: "${text}". Try saying e.g. "Running" or "Cycling".`);
      }
    } else if (field === "description") {
      setState((prev) => ({
        ...prev,
        description: text,
      }));
      setMessage("Description set via voice.");
    } else if (field === "duration") {
      const match = text.match(/\d+/);
      if (match) {
        setState((prev) => ({
          ...prev,
          duration: Number(match[0]),
        }));
        setMessage(`Duration set to ${match[0]} minutes.`);
      } else {
        alert(`Could not extract a number from "${text}".`);
      }
    } else if (field === "customExerciseType") {
      const capitalized = text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
      setCustomExerciseType(capitalized);
      setMessage(`Custom activity set to "${capitalized}".`);
    }

    setTimeout(() => setMessage(""), 3000);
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
