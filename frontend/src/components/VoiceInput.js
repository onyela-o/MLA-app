import React from "react";
import useSpeechRecognition from "../hooks/useSpeechRecognition";
import Button from "@mui/material/Button";

const VoiceInput = ({ onResult }) => {
  const { listening, transcript, error, startListening } =
    useSpeechRecognition();

  React.useEffect(() => {
    if (transcript) {
      onResult(transcript);
    }
  }, [transcript, onResult]);

  return (
    <div>
      <Button
        variant="contained"
        onClick={startListening}
        disabled={listening}
         sx={{
        backgroundColor: "#67406b",
        color: "#fff",
            "&:hover": {
        backgroundColor: "#B48BB4",
        },
    }}
      >
        {listening ? "Listening..." : "Start Voice Input"}
      </Button>

      {error && (
        <p style={{ color: "red" }}>Error: {error}</p>
      )}
    </div>
  );
};

export default VoiceInput;
