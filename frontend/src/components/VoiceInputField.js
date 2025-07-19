import React from "react";
import { Form } from "react-bootstrap";
import MicIcon from "@mui/icons-material/Mic";
import styled from "styled-components";

const InputWithIconWrapper = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;

  svg {
    cursor: pointer;
    color: ${({ theme }) => theme.colors.voiceMic || theme.colors.primary};
  }
`;

const VoiceInputField = ({
  label,
  type = "text",
  value,
  onChange,
  controlId,
  placeholder,
  voiceEnabled,
  onMicClick,
  fieldKey,
  showMic = false,
}) => {
  return (
    <Form.Group controlId={controlId} className="mb-3">
      <Form.Label>{label}</Form.Label>
      <InputWithIconWrapper>
        <Form.Control
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required
        />
        {voiceEnabled && showMic && (
          <MicIcon aria-label={`Speak ${fieldKey}`} onClick={() => onMicClick(fieldKey)} />
        )}
      </InputWithIconWrapper>
    </Form.Group>
  );
};

export default VoiceInputField;
