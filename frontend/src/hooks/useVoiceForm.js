import { useState } from "react";
import { handleVoiceInput as handleVoiceInputHelper } from "../helpers/handleVoiceInputHelper";

export const useVoiceForm = (initialState) => {
  const [formData, setFormData] = useState(initialState);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleVoiceInput = (field, text) => {
    handleVoiceInputHelper({
      field,
      text,
      setProfile: setFormData,
      setMessage,
    });
  };

  return {
    formData,
    setFormData,
    voiceEnabled,
    setVoiceEnabled,
    message,
    setMessage,
    handleChange,
    handleVoiceInput,
  };
};
