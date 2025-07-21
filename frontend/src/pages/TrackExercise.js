import React, { useState } from "react";
import { Form } from "react-bootstrap";
import Button from "../components/Button";
import "bootstrap/dist/css/bootstrap.min.css";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

import { useTrackExercise } from "../hooks/useTrackExercise";
import { useTrackExerciseFormHandler } from "../hooks/useTrackExerciseForm";
import VoiceToggle from "../components/VoiceToggle/VoiceToggle";
import VoiceRecognition from "../components/VoiceRecognition/VoiceRecognition";
import VoiceInputGroup from "../components/VoiceInputGroup/VoiceInputGroup";
import { reportError } from "../utils/reportError";
import { exercises } from "../consts/exercises";

import { useTheme } from "styled-components";

const TrackExercise = ({ currentUser }) => {
  const theme = useTheme();

  const [voiceEnabled, setVoiceEnabled] = useState(false);

  const {
    state,
    setState,
    customExerciseType,
    setCustomExerciseType,
    message,
    setMessage,
    handleVoiceInput,
    handleSelect,
  } = useTrackExerciseFormHandler();

  const { trackExercise } = useTrackExercise();

  const onSubmit = async (e) => {
    e.preventDefault();

    if (state.exerciseType.toLowerCase() === "other" && customExerciseType.trim() === "") {
      setMessage("Please enter a custom activity name.");
      setTimeout(() => setMessage(""), 3000);
      return;
    }

    if (!state.duration || isNaN(state.duration) || Number(state.duration) <= 0) {
      setMessage("A valid duration is required");
      setTimeout(() => setMessage(""), 3000);
      return;
    }

    const dataToSubmit = {
      username: currentUser,
      exerciseType:
        state.exerciseType.toLowerCase() === "other"
          ? customExerciseType.trim()
          : state.exerciseType,
      description: state.description.trim(),
      duration: Number(state.duration),
      date: state.date.toISOString(),
    };

    if (!dataToSubmit.exerciseType) {
      alert("Missing exercise type!");
      reportError("Missing exercise type in form submission", "track-exercise", {
        data: dataToSubmit,
      });
      return;
    }

    const response = await trackExercise(dataToSubmit);

    if (response) {
      setState({
        exerciseType: "",
        description: "",
        duration: 0,
        date: new Date(),
      });
      setCustomExerciseType("");
      setMessage("Activity logged successfully! Well done!");
      setTimeout(() => setMessage(""), 2000);
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "auto" }}>
      <h3 style={{ marginBottom: "30px" }}>Track exercise</h3>
      <Form onSubmit={onSubmit} style={{ maxWidth: "400px", margin: "auto" }}>
        <div className="mb-3">
          <VoiceToggle voiceEnabled={voiceEnabled} setVoiceEnabled={setVoiceEnabled} />
        </div>

        <Form.Group controlId="formDate" className="mb-3">
          <Form.Label>Date:</Form.Label>
          <VoiceInputGroup
            fieldName="date"
            voiceEnabled={voiceEnabled}
            onVoiceInput={handleVoiceInput}
          >
            <DatePicker
              selected={state.date}
              onChange={(date) => setState({ ...state, date })}
              dateFormat="yyyy/MM/dd"
              className="form-control"
            />
          </VoiceInputGroup>
          {voiceEnabled && <Form.Text muted>Say e.g. "March 10th 2023"</Form.Text>}
        </Form.Group>

        <div className="d-flex flex-wrap gap-2 mb-3 align-items-center">
          {exercises.map(({ id, name, icon: Icon }) => {
            const isSelected = state.exerciseType === id;

            return (
              <Tooltip key={id} title={name}>
                <IconButton
                  onClick={() => handleSelect(id)}
                  style={{
                    backgroundColor: isSelected ? theme.colors.selectedExercise : "transparent",
                    border: isSelected
                      ? `2px solid ${theme.colors.primary}`
                      : "2px solid transparent",
                    borderRadius: "50%",
                    transition: "background-color 0.3s, border 0.3s",
                  }}
                >
                  <Icon />
                </IconButton>
              </Tooltip>
            );
          })}
          {voiceEnabled && (
            <VoiceRecognition onResult={(text) => handleVoiceInput("exerciseType", text)} />
          )}
        </div>

        {state.exerciseType === "other" && (
          <Form.Group controlId="customType" className="mb-3">
            <Form.Label>Enter a custom activity type:</Form.Label>
            <VoiceInputGroup
              fieldName="customExerciseType"
              voiceEnabled={voiceEnabled}
              onVoiceInput={handleVoiceInput}
            >
              <Form.Control
                type="text"
                placeholder="e.g. Dance"
                value={customExerciseType}
                onChange={(e) => {
                  const input = e.target.value;
                  const capitalized = input.charAt(0).toUpperCase() + input.slice(1);
                  setCustomExerciseType(capitalized);
                }}
                required
              />
            </VoiceInputGroup>
          </Form.Group>
        )}

        <Form.Group controlId="description" className="mb-3">
          <Form.Label>Description</Form.Label>
          <VoiceInputGroup
            fieldName="description"
            voiceEnabled={voiceEnabled}
            onVoiceInput={handleVoiceInput}
          >
            <Form.Control
              as="textarea"
              rows={3}
              required
              value={state.description}
              onChange={(e) => setState({ ...state, description: e.target.value })}
            />
          </VoiceInputGroup>
        </Form.Group>

        <Form.Group controlId="duration" className="mb-4">
          <Form.Label>Duration (minutes)</Form.Label>
          <VoiceInputGroup
            fieldName="duration"
            voiceEnabled={voiceEnabled}
            onVoiceInput={handleVoiceInput}
          >
            <Form.Control
              type="number"
              required
              value={state.duration}
              onChange={(e) => setState({ ...state, duration: e.target.value })}
            />
          </VoiceInputGroup>
        </Form.Group>

        <Button type="submit">Save activity</Button>

        {message && (
          <p data-testid="feedback-message" className="mt-3 text-success">
            {message}
          </p>
        )}
      </Form>
    </div>
  );
};

export default TrackExercise;
