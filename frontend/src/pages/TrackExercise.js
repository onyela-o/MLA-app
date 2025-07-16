import React, { useState } from "react";
import { Form } from "react-bootstrap";
import Button from "../components/Button";
import "bootstrap/dist/css/bootstrap.min.css";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useTrackExercise } from "../hooks/useTrackExercise";
import VoiceRecognition from "../components/VoiceRecognition";
import VoiceToggle from "../components/VoiceToggle/VoiceToggle";
import { exercises } from "../consts/exercises";

const TrackExercise = ({ currentUser }) => {
  const [state, setState] = useState({
    exerciseType: "",
    description: "",
    duration: 0,
    date: new Date(),
  });

  const [customExerciseType, setCustomExerciseType] = useState("");
  const [message, setMessage] = useState("");
  const [voiceEnabled, setVoiceEnabled ] = useState(false);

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

    console.log(dataToSubmit);

    if (!dataToSubmit.exerciseType) {
      alert("Missing exercise type!");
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

  const handleSelect = (exerciseId) => {
    const normalised = exerciseId.trim().toLowerCase();
    setState((prev) => ({
      ...prev,
      exerciseType: normalised,
    }));
    if (normalised !== "other") {
      setCustomExerciseType("");
    }
  };

  const handleVoiceInput = (field, text) => {
    if (!text || !text.trim()) {
      alert("No speech detected.");
      return;
    }

    if (field === "date") {
      const cleaned = text.replace(/(\d+)(st|nd|rd|th)/gi, "$1");
      const parsedDate = new Date(cleaned);
      if (!isNaN(parsedDate)) {
        setState((prev) => ({
          ...prev,
          date: parsedDate,
        }));
        setMessage(`Date set to ${parsedDate.toDateString()}`);
        setTimeout(() => setMessage(""), 3000);
      } else {
        alert(`Could not parse date from "${text}".`);
      }
    } else if (field === "exerciseType") {
      const normalized = text.trim().toLowerCase();

      const match = exercises.find(
        (ex) => ex.id.toLowerCase() === normalized || ex.name.toLowerCase() === normalized
      );

      if (match) {
        handleSelect(match.id);
        setMessage(`Exercise type set to "${match.name}".`);
        setTimeout(() => setMessage(""), 3000);
      } else if (normalized === "other") {
        handleSelect("other");
        setMessage(`Exercise type set to "Other".`);
        setTimeout(() => setMessage(""), 3000);
      } else {
        alert(`Unrecognized exercise type: "${text}". Try saying e.g. "Running" or "Cycling".`);
      }
    } else if (field === "description") {
      setState((prev) => ({
        ...prev,
        description: text,
      }));
      setMessage("Description set via voice.");
      setTimeout(() => setMessage(""), 3000);
    } else if (field === "duration") {
      const match = text.match(/\d+/);
      if (match) {
        setState((prev) => ({
          ...prev,
          duration: Number(match[0]),
        }));
        setMessage(`Duration set to ${match[0]} minutes.`);
        setTimeout(() => setMessage(""), 3000);
      } else {
        alert(`Could not extract a number from "${text}".`);
      }
    } else if (field === "customExerciseType") {
      const capitalized = text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
      setCustomExerciseType(capitalized);
      setMessage(`Custom activity set to "${capitalized}".`);
      setTimeout(() => setMessage(""), 3000);
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "auto" }}>
      <h3 style={{ marginBottom: "30px" }}>Track exercise</h3>
      <div>
      <VoiceToggle
        voiceEnabled={voiceEnabled}
        setVoiceEnabled={setVoiceEnabled}
      />
    </div>
      <Form onSubmit={onSubmit} style={{ maxWidth: "400px", margin: "auto" }}>
        <Form.Group controlId="formDate" className="form-margin">
          <Form.Label>Date:</Form.Label>
          <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            <DatePicker
              id="formDate"
              selected={state.date}
              onChange={(date) => setState({ ...state, date })}
              dateFormat="yyyy/MM/dd"
            />
            {voiceEnabled && (
              <VoiceRecognition
                onResult={(text) => handleVoiceInput("date", text)}
              />
            )}
        </div>
        {voiceEnabled && (
          <Form.Text muted>
            said as Month/Date/Year e.g. March 10th 2000
          </Form.Text>
        )}
        </Form.Group>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "20px" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {exercises.map(({ id, name, icon: Icon }) => (
              <Tooltip key={id} title={name}>
                <IconButton onClick={() => handleSelect(id)}>
                  <Icon />
                </IconButton>
              </Tooltip>
            ))}
          </div>
          { voiceEnabled && (
          <VoiceRecognition onResult={(text) => handleVoiceInput("exerciseType", text)} />
          )}
        </div>

        {state.exerciseType === "other" && (
          <Form.Group controlId="customType" style={{ marginBottom: "20px" }}>
            <Form.Label htmlFor="customType">Enter a custom activity type:</Form.Label>
            <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
              <Form.Control
                type="text"
                id="customType"
                placeholder="e.g. dance"
                value={customExerciseType}
                onChange={(e) => {
                  const input = e.target.value;
                  const capitalized = input.charAt(0).toUpperCase() + input.slice(1);
                  setCustomExerciseType(capitalized);
                }}
                required
              />
              { voiceEnabled && (
              <VoiceRecognition onResult={(text) => handleVoiceInput("customExerciseType", text)} />
              )}
            </div>
          </Form.Group>
        )}

        <Form.Group controlId="description" style={{ marginBottom: "20px" }}>
          <Form.Label>Description:</Form.Label>
          <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            <Form.Control
              as="textarea"
              rows={3}
              required
              value={state.description}
              onChange={(e) => setState({ ...state, description: e.target.value })}
            />
            { voiceEnabled && (
            <VoiceRecognition onResult={(text) => handleVoiceInput("description", text)} />
            )}
          </div>
        </Form.Group>

        <Form.Group controlId="duration" style={{ marginBottom: "40px" }}>
          <Form.Label>Duration (in minutes):</Form.Label>
          <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            <Form.Control
              type="number"
              required
              value={state.duration}
              onChange={(e) => setState({ ...state, duration: e.target.value })}
            />
            { voiceEnabled && (
            <VoiceRecognition onResult={(text) => handleVoiceInput("duration", text)} />
            )}
          </div>
        </Form.Group>

        <Button outlined type="submit">
          Save activity
        </Button>
      </Form>

      {message && (
        <p data-testid="feedback-message" style={{ color: "green" }}>
          {message}
        </p>
      )}
    </div>
  );
};

export default TrackExercise;
