import React from "react";
import { Form } from "react-bootstrap";

const VoiceToggle = ({ voiceEnabled, setVoiceEnabled }) => {
  return (
    <div style={{ marginBottom: "20px" }}>
      <Form.Check
        type="switch"
        id="voice-toggle"
        label="Enable Voice Input"
        checked={voiceEnabled}
        onChange={(e) => setVoiceEnabled(e.target.checked)}
      />
    </div>
  );
};

export default VoiceToggle;
