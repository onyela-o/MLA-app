import React from "react";
import { useVoiceRecognition } from "../../hooks/useVoiceRecognition";
import { StyledMicIcon, StyledMicOffIcon, ErrorMessage } from "./VoiceRecognition.styles";
import IconButton from "@mui/material/IconButton";

const VoiceRecognition = ({ onResult }) => {
  const { isSupported, listening, errorMessage, toggleListening } = useVoiceRecognition({
    onResult,
  });

  if (!isSupported) {
    return <ErrorMessage>{errorMessage}</ErrorMessage>;
  }

  return (
    <>
      <IconButton
        onClick={toggleListening}
        data-testid="mic-icon"
        aria-label={listening ? "Stop voice input" : "Start voice input"}
      >
        {listening ? <StyledMicOffIcon /> : <StyledMicIcon />}
      </IconButton>
      {errorMessage && <ErrorMessage>{errorMessage}</ErrorMessage>}
    </>
  );
};

export default VoiceRecognition;
