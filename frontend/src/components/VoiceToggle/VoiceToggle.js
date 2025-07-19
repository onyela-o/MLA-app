import React from "react";
import { StyledFormCheck } from "./VoiceToggle.styles";

const VoiceToggle = ({ voiceEnabled, setVoiceEnabled }) => {
  return (
    <div style={{ marginBottom: "20px" }}>
      <StyledFormCheck
        type="switch"
        id="voice-toggle"
        label={voiceEnabled ? "Disable Voice Input" : "Enable Voice Input"}
        aria-label="Toggle voice input"
        checked={voiceEnabled}
        onChange={(e) => setVoiceEnabled(e.target.checked)}
      />
    </div>
  );
};

export default VoiceToggle;
