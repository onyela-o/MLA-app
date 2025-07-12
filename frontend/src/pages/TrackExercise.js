import React, { useState } from "react";
import { Form } from "react-bootstrap";
import Button from "../components/Button";
import "bootstrap/dist/css/bootstrap.min.css";
import IconButton from "@mui/material/IconButton";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useTrackExercise } from "../hooks/useTrackExercise";
import { exercises } from "../consts/exercises";
import VoiceInput from "../components/VoiceInput";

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

    console.log(dataToSubmit)

    if (!dataToSubmit.exerciseType) {
      alert("Missing exercise type!");
      return;
    }
    console.log(dataToSubmit)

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
    if (exerciseId !== "Other") {
      setCustomExerciseType("");
    }
  };

  return (
    <div>
      <h3>Track exercise</h3>
      <Form onSubmit={onSubmit} style={{ maxWidth: "400px", margin: "auto" }}>
        <Form.Group controlId="formDate" className="form-margin">
          <Form.Label>Date:</Form.Label>
          <DatePicker
            id="formDate"
            selected={state.date}
            onChange={(date) => setState({ ...state, date })}
            dateFormat="yyyy/MM/dd"
          />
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
            <Form.Group controlId="customType" style={{ marginBottom: "20px" }}>
              <Form.Label>
                Enter a custom activity type:
                <VoiceInput
                  onResult={(speech) => {
                    const capitalized =
                      speech.charAt(0).toUpperCase() + speech.slice(1);
                    setCustomExerciseType(capitalized);
                  }}
                />
              </Form.Label>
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
            </Form.Group>
          )}
        </div>

        <Form.Group controlId="description" style={{ marginBottom: "20px" }}>
          <Form.Label>
            Description:
            <VoiceInput
              onResult={(speech) =>
                setState((prev) => ({
                  ...prev,
                  description: speech,
                }))
              }
            />
          </Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            required
            value={state.description}
            onChange={(e) =>
              setState({ ...state, description: e.target.value })
            }
          />
        </Form.Group>

        <Form.Group controlId="duration" style={{ marginBottom: "40px" }}>
          <Form.Label>
            Duration (in minutes):
            <VoiceInput
              onResult={(speech) => {
                const match = speech.match(/\d+/);
                if (match) {
                  setState((prev) => ({
                    ...prev,
                    duration: Number(match[0]),
                  }));
                }
              }}
            />
          </Form.Label>
          <Form.Control
            type="number"
            required
            value={state.duration}
            onChange={(e) =>
              setState({ ...state, duration: e.target.value })
            }
          />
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
