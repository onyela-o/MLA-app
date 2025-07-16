import React, { useState, useEffect } from "react";
import MicIcon from "@mui/icons-material/Mic";
import MicOffIcon from "@mui/icons-material/MicOff";
import IconButton from "@mui/material/IconButton";

const VoiceRecognition = ({ onResult }) => {
  const [listening, setListening] = useState(false);
  const [recognition, setRecognition] = useState(null);
  const [isSupported, setIsSupported] = useState(true);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      console.warn("Speech recognition not supported in this browser.");
      setIsSupported(false);
      return;
    }

    const recognitionInstance = new SpeechRecognition();
    recognitionInstance.lang = "en-US";
    recognitionInstance.interimResults = false;
    recognitionInstance.maxAlternatives = 1;

    recognitionInstance.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      console.log("Voice recognized:", transcript);
      onResult(transcript);
      setListening(false);
    };

    recognitionInstance.onerror = (event) => {
      console.error("Speech recognition error:", event.error);
      setListening(false);
    };

    recognitionInstance.onend = () => {
      setListening(false);
    };

    setRecognition(recognitionInstance);
  }, [onResult]);

  const toggleListening = () => {
    if (!recognition) return;

    if (listening) {
      recognition.stop();
    } else {
      recognition.start();
      setListening(true);
    }
  };

  if (!isSupported) {
    return null;
  }

  return (
    <IconButton 
      onClick={toggleListening}
      data-testid="mic-icon">
      {listening ? (
        <MicOffIcon style={{ color: "#c93678" }} />
      ) : (
        <MicIcon style={{ color: "#c93678" }} />
      )}
    </IconButton>
  );
};

export default VoiceRecognition;
