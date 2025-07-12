import React, { useState } from "react";
import { Form } from "react-bootstrap";
import Button from "../components/Button";
import "bootstrap/dist/css/bootstrap.min.css";
import IconButton from "@mui/material/IconButton";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useTrackExercise } from "../hooks/useTrackExercise";
import VoiceRecognition from "../components/VoiceRecognition";
import { exercises } from "../consts/exercises";
import { casual } from "chrono-node";

const TrackExercise = ({ currentUser }) => {
  const [state, setState] = useState({
    exerciseType: "",
    description: "",
    duration: 0,
    date: new Date(),
  });
  const [message, setMessage] = useState("");
  const [customExerciseType, setCustomExerciseType] = useState("");
  const { trackExercise } = useTrackExercise();

  const onSubmit = async (e) => {
    e.preventDefault();

    if (state.exerciseType === "Other" && customExerciseType.trim() === "") {
      setMessage("Please enter a custom activity name.");
      setTimeout(() => setMessage(""), 3000);
      return;
    }

    if (
      !state.duration ||
      isNaN(state.duration) ||
      Number(state.duration) <= 0
    ) {
      setMessage("A valid duration is required");
      setTimeout(() => setMessage(""), 3000);
      return;
    }

    const dataToSubmit = {
      username: currentUser,
      exerciseType:
        state.exerciseType === "Other"
          ? customExerciseType.trim()
          : state.exerciseType,
      description: state.description.trim(),
      duration: Number(state.duration),
      date: state.date.toISOString(),
    };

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
    setState((prev) => ({
      ...prev,
      exerciseType: exerciseId,
    }));
    if (exerciseId !== "other") {
      setCustomExerciseType("");
    }
  };

  return (
    <div>
      <h3>Track exercise</h3>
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
            <VoiceRecognition
              onResult={(text) => {
                if (!text || !text.trim()) {
                  alert("No speech detected. Please try again.");
                  return;
                }

                console.log("Heard date:", text);

                const cleaned = text.replace(
                  /(\d+)(st|nd|rd|th)/gi,
                  "$1"
                );

                let parsedDate = casual.parseDate(cleaned);

                if (!parsedDate) {
                  parsedDate = casual.parseDate(`on ${cleaned}`);
                }

                if (parsedDate) {
                  setState((prev) => ({
                    ...prev,
                    date: parsedDate,
                  }));
                  setMessage(
                    `Date set to ${parsedDate.toDateString()}`
                  );
                  setTimeout(() => setMessage(""), 3000);
                } else {
                  alert(
                    `Could not recognize a valid date from "${text}".`
                  );
                }
              }}
            />
          </div>
        </Form.Group>

        <div style={{ marginBottom: "20px" }}>
          {exercises.map(({ id, name, icon: Icon }) => (
            <IconButton
              key={id}
              onClick={() => handleSelect(id)}
              title={name}
            >
              <Icon />
            </IconButton>
          ))}

          {state.exerciseType === "Other" && (
            <Form.Group
              controlId="customType"
              style={{ marginBottom: "20px" }}
            >
              <Form.Label>Enter a custom activity type:</Form.Label>
              <div style={{ display: "flex", gap: "8px" }}>
                <Form.Control
                  type="text"
                  value={customExerciseType}
                  onChange={(e) => {
                    const input = e.target.value;
                    const capitalized =
                      input.charAt(0).toUpperCase() + input.slice(1);
                    setCustomExerciseType(capitalized);
                  }}
                  required
                />
                <VoiceRecognition
                  onResult={(text) => {
                    const capitalized =
                      text.charAt(0).toUpperCase() + text.slice(1);
                    setCustomExerciseType(capitalized);
                  }}
                />
              </div>
            </Form.Group>
          )}
        </div>

        <Form.Group
          controlId="description"
          style={{ marginBottom: "20px" }}
        >
          <Form.Label>Description:</Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            required
            value={state.description}
            onChange={(e) =>
              setState({ ...state, description: e.target.value })
            }
          />
          <VoiceRecognition
            onResult={(text) =>
              setState((prev) => ({
                ...prev,
                description: prev.description
                  ? prev.description + " " + text
                  : text,
              }))
            }
          />
        </Form.Group>
            <Form.Group
              controlId="duration"
              style={{ marginBottom: "40px" }}
            >
          <Form.Label>Duration (in minutes):</Form.Label>
            <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
        <Form.Control
          type="number"
          required
          value={state.duration}
          onChange={(e) =>
            setState({ ...state, duration: e.target.value })
          }
          style={{ flex: "1" }}
        />
        <VoiceRecognition
          onResult={(text) => {
          const numericValue = parseInt(text);
          if (!isNaN(numericValue)) {
            setState((prev) => ({
              ...prev,
              duration: numericValue,
            }));
          } else {
            alert(
              "Could not recognize a numeric duration from your speech."
            );
          }
        }}
      />
    </div>
    </Form.Group>
        <Button outlined type="submit">
          Save activity
        </Button>
      </Form>
      {message && <p style={{ color: "green" }}>{message}</p>}
    </div>
  );
};

export default TrackExercise;

