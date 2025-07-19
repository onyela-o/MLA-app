import { useState, useEffect, useRef } from "react";

export const useVoiceRecognition = ({ onResult }) => {
  const recognitionRef = useRef(null);
  const listeningRef = useRef(false);

  const [isSupported, setIsSupported] = useState(true);
  const [listening, setListening] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const updateListening = (value) => {
    listeningRef.current = value;
    setListening(value);
  };

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      console.warn("Speech recognition not supported.");
      setIsSupported(false);
      setErrorMessage("Your browser does not support voice input.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      console.log("Recognized speech:", transcript);
      onResult(transcript);
      updateListening(false);
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error, event);
      let message = "Something went wrong with voice recognition.";
      if (event.error === "not-allowed") {
        message = "Microphone access is blocked. Please allow microphone permissions.";
      } else if (event.error === "no-speech") {
        message = "No speech detected. Try speaking more clearly.";
      }
      updateListening(false);
      setErrorMessage(message);
    };

    recognition.onend = () => {
      updateListening(false);
    };

    recognitionRef.current = recognition;

    return () => {
      recognition.onresult = null;
      recognition.onerror = null;
      recognition.onend = null;
      recognitionRef.current = null;
    };
  }, [onResult]);

  const startListening = () => {
    const recognition = recognitionRef.current;
    if (!recognition) return;

    setErrorMessage("");
    try {
      console.log("Starting recognition...");
      recognition.start();
      updateListening(true);
    } catch (err) {
      setErrorMessage("Could not start voice recognition.");
      updateListening(false);
    }
  };

  const stopListening = () => {
    const recognition = recognitionRef.current;
    if (!recognition) return;

    recognition.stop();
    updateListening(false);
  };

  const toggleListening = () => {
    if (listeningRef.current) {
      stopListening();
    } else {
      startListening();
    }
  };

  return {
    isSupported,
    listening,
    errorMessage,
    startListening,
    stopListening,
    toggleListening,
  };
};
