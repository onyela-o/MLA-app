import { reportError } from "./reportError";

export const handleFieldsWithVoice = ({ field, text, update }) => {
  if (!text || !text.trim()) {
    alert("No speech detected.");
    reportError("No speech detected in voice input", "voice-input", { field });
    return;
  }

  if (field === "date") {
    const cleaned = text.replace(/(\d+)(st|nd|rd|th)/gi, "$1");
    const parsedDate = new Date(cleaned);
    if (!isNaN(parsedDate)) {
      update("date", parsedDate);
      return `Date set to ${parsedDate.toDateString()}`;
    } else {
      alert(`Could not parse date from "${text}".`);
      reportError("Failed to parse date from voice input", "voice-input", {
        field,
        input: text,
      });
    }
  } else if (field === "duration") {
    const match = text.match(/\d+/);
    if (match) {
      update("duration", parseInt(match[0], 10));
      return `Duration set to ${match[0]} minutes.`;
    } else {
      alert(`Could not extract number from "${text}".`);
      reportError("Failed to extract duration from voice input", "voice-input", {
        field,
        input: text,
      });
    }
  } else if (field === "description") {
    update("description", text.trim());
    return "Description set via voice.";
  } else if (field === "customExerciseType") {
    const capitalized = text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
    update("customExerciseType", capitalized);
    return `Custom activity set to "${capitalized}".`;
  }

  return null;
};
