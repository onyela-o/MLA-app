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

    if (
      state.exerciseType.toLowerCase() === "other" &&
      customExerciseType.trim() === ""
    ) {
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

  return (
    <div>
      <h3>Track exercise</h3>
      <Form
        onSubmit={onSubmit}
        style={{ maxWidth: "400px", margin: "auto" }}
      >
        <Form.Group controlId="formDate" className="form-margin">
          <Form.Label>Date:</Form.Label>
          <div
            style={{ display: "flex", gap: "8px", alignItems: "center" }}
          >
            <DatePicker
              id="formDate"
              selected={state.date}
              onChange={(date) =>
                setState({ ...state, date })
              }
              dateFormat="yyyy/MM/dd"
            />
            <VoiceRecognition
              onResult={(text) => {
              if (!text || !text.trim()) {
                alert("No speech detected.");
              return;
             }

            const cleaned = text.replace(
              /(\d+)(st|nd|rd|th)/gi,
            "$1"
            );

       const parsedDate = new Date(cleaned);
        if (!isNaN(parsedDate)) {
      setState((prev) => ({
        ...prev,
        date: parsedDate,
      }));
      setMessage(
        `Date set to ${parsedDate.toDateString()}`
      );
      setTimeout(() => setMessage(""), 3000);
    } else {
      alert(`Could not parse date from "${text}".`);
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
           <VoiceRecognition
  onResult={(text) => {
    if (!text || !text.trim()) {
      alert("No speech detected.");
      return;
    }

    console.log("Heard exercise type:", text);

    const spoken = text.trim().toLowerCase();

    // Check if spoken matches any exercise
    const matched = exercises.find((ex) =>
      ex.name.toLowerCase() === spoken
    );

    if (matched) {
      setState((prev) => ({
        ...prev,
        exerciseType: matched.id,
      }));
      setCustomExerciseType("");
      setMessage(`Selected exercise: ${matched.name}`);
      setTimeout(() => setMessage(""), 3000);
    } else if (spoken === "other") {
      setState((prev) => ({
        ...prev,
        exerciseType: "other",
      }));
      setMessage(`Selected: Other`);
      setTimeout(() => setMessage(""), 3000);
    } else {
      alert(`No matching exercise found for "${text}".`);
    }
  }}
/>

          {state.exerciseType === "other" && (
            <Form.Group
              controlId="customType"
              style={{ marginBottom: "20px" }}
            >
              <Form.Label htmlFor="customType">
                Enter a custom activity type:
              </Form.Label>
              <div
                style={{
                  display: "flex",
                  gap: "8px",
                  alignItems: "center",
                }}
              >
                <Form.Control
                  type="text"
                  id="customType"
                  placeholder="e.g. dance"
                  value={customExerciseType}
                  onChange={(e) => {
                    const input = e.target.value;
                    const capitalized =
                      input.charAt(0).toUpperCase() +
                      input.slice(1);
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
          <Form.Label>
            Description:
            <VoiceRecognition
              onResult={(text) => {
                if (!text || !text.trim()) {
                  alert("No speech detected. Please try again.");
                  return;
                }
                const cleaned =
                  text.charAt(0).toUpperCase() + text.slice(1);
                setState((prev) => ({
                  ...prev,
                  description: cleaned,
                }));
              }}
            />
          </Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            required
            value={state.description}
            onChange={(e) =>
              setState({
                ...state,
                description: e.target.value,
              })
            }
          />
        </Form.Group>

        <Form.Group
          controlId="duration"
          style={{ marginBottom: "40px" }}
        >
          <Form.Label>
            Duration (in minutes):
            <VoiceRecognition
              onResult={(text) => {
                if (!text || !text.trim()) {
                  alert("No speech detected. Please try again.");
                  return;
                }
                const match = text.match(/\d+/);
                if (match) {
                  setState((prev) => ({
                    ...prev,
                    duration: Number(match[0]),
                  }));
                } else {
                  alert(
                    `Could not detect a numeric value from "${text}".`
                  );
                }
              }}
            />
          </Form.Label>
          <Form.Control
            type="number"
            required
            value={state.duration}
            onChange={(e) =>
              setState({
                ...state,
                duration: e.target.value,
              })
            }
          />
        </Form.Group>

        <Button outlined type="submit">
          Save activity
        </Button>
      </Form>
      {message && (
        <p
          data-testid="feedback-message"
          style={{ color: "green" }}
        >
          {message}
        </p>
      )}
    </div>
  );
};

export default TrackExercise;


