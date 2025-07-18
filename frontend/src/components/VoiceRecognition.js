import React, { useState, useEffect, useRef } from "react";
import MicIcon from "@mui/icons-material/Mic";
import MicOffIcon from "@mui/icons-material/MicOff";
import IconButton from "@mui/material/IconButton";

const MicButton = styled(IconButton)`
  svg {
    color: ${({ theme }) => theme.colors.voiceMic || theme.colors.primary};
  }
`;

const ErrorMessage = styled.p`
  color: ${({ theme }) => theme.colors.error || "red"};
  font-size: 0.875rem;
  margin-top: 0.5rem;
`;

const VoiceRecognition = ({ onResult }) => {
  const listeningRef = useRef(false);
  const [listening, setListening] = useState(false);
  const [recognition, setRecognition] = useState(null);
  const [isSupported, setIsSupported] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      console.warn("Speech recognition not supported in this browser.");
      setIsSupported(false);
      setErrorMessage("Your browser does not support voice input.");
      return;
    }

    const recognitionInstance = new SpeechRecognition();
    recognitionInstance.lang = "en-US";
    recognitionInstance.interimResults = false;
    recognitionInstance.maxAlternatives = 1;

    recognitionInstance.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      onResult(transcript);
      setListening(false);
    };

    recognitionInstance.onerror = (event) => {
      console.error("Speech recognition error:", event.error);
      let message = "Something went wrong with voice recognition.";
      if (event.error === "not-allowed") {
        message = "Microphone access is blocked. Please allow microphone permissions.";
      } else if (event.error === "no-speech") {
        message = "No speech detected. Try speaking more clearly.";
      }
      setErrorMessage(message);
      setListening(false);
    };

    recognitionInstance.onend = () => {
      setListening(false);
    };

    setRecognition(recognitionInstance);
  }, [onResult]);

  const toggleListening = () => {
    if (!recognition) return;

    setErrorMessage("");

    if (listening) {
      recognition.stop();
    } else {
      recognition.start();
      setListening(true);
    }
  };

  if (!isSupported) {
    return <ErrorMessage>{errorMessage}</ErrorMessage>;
  }

  return (
    <div>
      <MicButton
        onClick={toggleListening}
        data-testid="mic-icon"
        aria-label={listening ? "Stop voice input" : "Start voice input"}
      >
        {listening ? <MicOffIcon /> : <MicIcon />}
      </MicButton>
      {errorMessage && <ErrorMessage>{errorMessage}</ErrorMessage>}
    </div>
  );
};

export default VoiceRecognition;
