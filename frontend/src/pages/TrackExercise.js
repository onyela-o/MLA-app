import React, { useState } from "react";
import { Form } from "react-bootstrap";
import Button from "../components/Button";
import "bootstrap/dist/css/bootstrap.min.css";
import IconButton from "@mui/material/IconButton";
import DirectionsRunIcon from "@mui/icons-material/DirectionsRun";
import BikeIcon from "@mui/icons-material/DirectionsBike";
import PoolIcon from "@mui/icons-material/Pool";
import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";
import OtherIcon from "@mui/icons-material/HelpOutline";
import RowingIcon from "@mui/icons-material/Rowing";
import SportsRugbyIcon from "@mui/icons-material/SportsRugby";
import SportsTennisIcon from "@mui/icons-material/SportsTennis";
import SportsCricketIcon from "@mui/icons-material/SportsCricket";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useTrackExercise } from "../hooks/useTrackExercise";

const TrackExercise = ({ currentUser }) => {
  const [state, setState] = useState({
    exerciseType: "",
    description: "",
    duration: 0,
    date: new Date(),
  });
  const [message, setMessage] = useState("");
  const [customExerciseType, setCustomExerciseType] = useState("");
  const { trackExercise, loading, error } = useTrackExercise();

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
          <IconButton
            aria-label="Running"
            color={state.exerciseType === "Running" ? "primary" : "default"}
            onClick={() => setState({ ...state, exerciseType: "Running" })}
          >
            <DirectionsRunIcon fontSize="large" />
          </IconButton>
          <IconButton
            aria-label="Cycling"
            color={state.exerciseType === "Cycling" ? "primary" : "default"}
            onClick={() => setState({ ...state, exerciseType: "Cycling" })}
          >
            <BikeIcon fontSize="large" />
          </IconButton>
          <IconButton
            aria-label="Swimming"
            color={state.exerciseType === "Swimming" ? "primary" : "default"}
            onClick={() => setState({ ...state, exerciseType: "Swimming" })}
          >
            <PoolIcon fontSize="large" />
          </IconButton>
          <IconButton
            aria-label="Gym"
            color={state.exerciseType === "Gym" ? "primary" : "default"}
            onClick={() => setState({ ...state, exerciseType: "Gym" })}
          >
            <FitnessCenterIcon fontSize="large" />
          </IconButton>
          <IconButton
            aria-label="Rugby"
            color={state.exerciseType === "Rugby" ? "primary" : "default"}
            onClick={() => setState({ ...state, exerciseType: "Rugby" })}
          >
            <SportsRugbyIcon fontSize="large" />
          </IconButton>
          <IconButton
            aria-label="Tennis"
            color={state.exerciseType === "Tennis" ? "primary" : "default"}
            onClick={() => setState({ ...state, exerciseType: "Tennis" })}
          >
            <SportsTennisIcon fontSize="large" />
          </IconButton>
          <IconButton
            aria-label="Cricket"
            color={state.exerciseType === "Cricket" ? "primary" : "default"}
            onClick={() => setState({ ...state, exerciseType: "Cricket" })}
          >
            <SportsCricketIcon fontSize="large" />
          </IconButton>
          <IconButton
            aria-label="Other"
            color={state.exerciseType === "Other" ? "primary" : "default"}
            onClick={() => {
              setState({ ...state, exerciseType: "Other" });
              setCustomExerciseType("");
            }}
          >
            <OtherIcon fontSize="large" />
          </IconButton>
          {state.exerciseType === "Other" && (
            <Form.Group controlId="customType" style={{ marginBottom: "20px" }}>
              <Form.Label>Enter a custom activity type:</Form.Label>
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
        </Form.Group>
        <Form.Group controlId="duration" style={{ marginBottom: "40px" }}>
          <Form.Label>Duration (in minutes):</Form.Label>
          <Form.Control
            type="number"
            required
            value={state.duration}
            onChange={(e) => setState({ ...state, duration: e.target.value })}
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
