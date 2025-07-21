import { exercises } from "../consts/exercises";
import { reportError } from "../utils/reportError";

export const handleVoiceInput = ({ field, text, setProfile, setMessage }) => {
  if (!text || !text.trim()) {
    alert("No speech detected.");
    reportError("No speech detected in voice input", "voice-input", { field });
    return;
  }

  if (field === "dateOfBirth") {
    const cleaned = text.replace(/(\d+)(st|nd|rd|th)/gi, "$1");
    const parsedDate = new Date(cleaned);
    if (!isNaN(parsedDate)) {
      setProfile((prev) => ({
        ...prev,
        dateOfBirth: parsedDate.toISOString().substring(0, 10),
      }));
      setMessage(`Date of Birth set to ${parsedDate.toDateString()}`);
      setTimeout(() => setMessage(""), 3000);
    } else {
      alert(`Could not parse date from "${text}".`);
      reportError("Failed to parse date from voice input", "voice-input", {
        field,
        input: text,
      });
    }
  } else if (field === "exercisePreferences") {
    const normalized = text
      .toLowerCase()
      .split(/[,;]/)
      .map((t) => t.trim());

    const ids = normalized
      .map((name) =>
        exercises.find((ex) => ex.id.toLowerCase() === name || ex.name.toLowerCase() === name)
      )
      .filter(Boolean)
      .map((ex) => ex.id);

    if (ids.length > 0) {
      setProfile((prev) => ({
        ...prev,
        exercisePreferences: ids,
      }));
      setMessage(`Exercise preferences set to: ${ids.join(", ")}`);
      setTimeout(() => setMessage(""), 3000);
    } else {
      alert(`No matching exercises found for "${text}".`);
      reportError("No matching exercises found in voice input", "voice-input", {
        field,
        input: text,
      });
    }
  } else if (["firstName", "lastName"].includes(field)) {
    setProfile((prev) => ({
      ...prev,
      [field]: text.trim(),
    }));
    setMessage(`${field} set to ${text.trim()}`);
    setTimeout(() => setMessage(""), 3000);
  } else {
    alert(`Voice input for field "${field}" is not supported.`);
    reportError("Unsupported voice input field", "voice-input", { field });
  }
};
