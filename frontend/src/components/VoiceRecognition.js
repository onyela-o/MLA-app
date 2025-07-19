import React from "react";
import { useVoiceRecognition } from "../hooks/useVoiceRecognition";
import MicIcon from "@mui/icons-material/Mic";
import MicOffIcon from "@mui/icons-material/MicOff";
import IconButton from "@mui/material/IconButton";
import styled from "styled-components";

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
  const { isSupported, listening, errorMessage, toggleListening } = useVoiceRecognition({
    onResult,
  });

  if (!isSupported) {
    return <ErrorMessage>{errorMessage}</ErrorMessage>;
  }

  return (
    <div>
      <MicButton
        onClick={toggleListening}
        aria-label={listening ? "Stop voice input" : "Start voice input"}
      >
        {listening ? <MicOffIcon /> : <MicIcon />}
      </MicButton>
      {errorMessage && <ErrorMessage>{errorMessage}</ErrorMessage>}
    </div>
  );
};

export default VoiceRecognition;
