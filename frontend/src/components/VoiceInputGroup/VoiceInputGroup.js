import React from "react";
import VoiceRecognition from "../VoiceRecognition/VoiceRecognition";
import { VoiceInputWrapper } from "./VoiceInputGroup.styles";

const VoiceInputGroup = ({ children, fieldName, voiceEnabled, onVoiceInput }) => {
  return (
    <VoiceInputWrapper>
      {children}
      {voiceEnabled && (
        <div>
          <VoiceRecognition onResult={(text) => onVoiceInput(fieldName, text)} />
        </div>
      )}
    </VoiceInputWrapper>
  );
};

export default VoiceInputGroup;
