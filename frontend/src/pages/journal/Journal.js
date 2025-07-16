import React, { useState, useEffect } from "react";
import moment from "moment";
import SentimentDissatisfiedIcon from "@mui/icons-material/SentimentDissatisfied";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import { useMediaQuery, useTheme } from "@mui/material";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";

import Button from "../../components/Button";
import VoiceRecognition from "../../components/VoiceRecognition";
import VoiceToggle from "../../components/VoiceToggle/VoiceToggle";
import { exercises as exercisesConst } from "../../consts/exercises";
import { formatDateRange } from "../../consts/dateFormats";
import {
  JournalContainer,
  DateNav,
  DateText,
  Header,
  Card,
  IconWrapper,
  Info,
  ExerciseTitle,
  Duration,
  NoData,
  FormField,
} from "./Journal.styles";

import { useFetchExercises } from "../../hooks/useFetchExercises";
import { useUpdateExercise } from "../../hooks/useUpdateExercise";

const Journal = ({ currentUser }) => {
  const [startDate, setStartDate] = useState(moment().startOf("isoWeek").toDate());
  const [endDate, setEndDate] = useState(moment().endOf("isoWeek").toDate());
  const [exercises, setExercises] = useState([]);
  const [voiceEnabled, setVoiceEnabled ] = useState(false);

  const { fetchExercises, loading: fetchLoading, error: fetchError } = useFetchExercises();
  const { updateExercise, loading: updateLoading, error: updateError } = useUpdateExercise();

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  useEffect(() => {
    const getExercises = async () => {
      if (currentUser) {
        const data = await fetchExercises(currentUser, startDate, endDate);
        setExercises(data);
      }
    };

    getExercises();
  }, [currentUser, startDate, endDate]);

  const goToPreviousWeek = () => {
    setStartDate(moment(startDate).subtract(1, "weeks").startOf("isoWeek").toDate());
    setEndDate(moment(endDate).subtract(1, "weeks").endOf("isoWeek").toDate());
  };

  const goToNextWeek = () => {
    setStartDate(moment(startDate).add(1, "weeks").startOf("isoWeek").toDate());
    setEndDate(moment(endDate).add(1, "weeks").endOf("isoWeek").toDate());
  };

  const toggleEdit = (index) => {
    const updated = [...exercises];
    updated[index].isEditing = !updated[index].isEditing;
    setExercises(updated);
  };

  const updateExerciseField = (index, field, value) => {
    const updated = [...exercises];
    updated[index][field] = value;
    setExercises(updated);
  };

  const saveExercise = async (index) => {
    const ex = exercises[index];
    const success = await updateExercise(ex);

    if (success) {
      toggleEdit(index);
    }
  };

  const handleVoiceInput = (index, field, text) => {
    if (!text || !text.trim()) {
      alert("No speech detected.");
      return;
    }

    if (field === "duration") {
      const match = text.match(/\d+/);
      if (match) {
        updateExerciseField(index, "duration", parseInt(match[0], 10));
      } else {
        alert(`Could not extract a number from "${text}".`);
      }
    } else if (field === "description") {
      updateExerciseField(index, "description", text.trim());
    }
  };

  return (
    <JournalContainer>
      <Header>Weekly Exercise Journal</Header>

      <DateNav>
        <Button outlined size="small" onClick={goToPreviousWeek}>
          {isMobile ? "←" : "← Previous"}
        </Button>

        <DateText>
          <CalendarMonthIcon fontSize="small" />
          {formatDateRange(startDate, endDate)}
        </DateText>

        <Button size="small" onClick={goToNextWeek}>
          {isMobile ? "→" : "Next →"}
        </Button>
      </DateNav>

      {fetchLoading && <p>Loading exercises...</p>}
      {fetchError && <p style={{ color: "red" }}>Failed to fetch: {fetchError.message}</p>}
      {updateError && <p style={{ color: "red" }}>Failed to update: {updateError.message}</p>}

      {exercises.length > 0 ? (
        exercises.map((exercise, index) => {
          const matchedExercise = exercisesConst.find(
            (ex) => ex.name.toLowerCase() === exercise.exerciseType?.toLowerCase()
          );
          const IconComponent = matchedExercise?.icon;

          return (
            <Card key={`${exercise._id}-${exercise.date}-${index}`} index={index}>
              <IconWrapper>{IconComponent && <IconComponent fontSize="large" />}</IconWrapper>
              <Info>
                {exercise.isEditing ? (
                  <>
                    <div>
                      <VoiceToggle
                        voiceEnabled={voiceEnabled}
                        setVoiceEnabled={setVoiceEnabled}
                      />
                    </div>
                    {/* Duration Field */}
                    <FormField>
                      <div
                        style={{
                          display: "flex",
                          gap: "8px",
                          alignItems: "center",
                        }}
                      >
                        <TextField
                          label="Duration"
                          type="number"
                          fullWidth
                          variant="outlined"
                          size="small"
                          value={isNaN(exercise.duration) ? "" : exercise.duration}
                          placeholder={
                            exercise.duration ? `${exercise.duration} minutes` : "Enter duration"
                          }
                          onChange={(e) =>
                            updateExerciseField(
                              index,
                              "duration",
                              e.target.value === "" ? "" : parseInt(e.target.value, 10)
                            )
                          }
                          InputProps={{
                            endAdornment: <InputAdornment position="end">mins</InputAdornment>,
                          }}
                        />
                        { voiceEnabled && (
                        <VoiceRecognition
                          onResult={(text) => handleVoiceInput(index, "duration", text)}
                        />
                        )}
                      </div>
                    </FormField>

                    {/* Description Field */}
                    <FormField>
                      <div
                        style={{
                          display: "flex",
                          gap: "8px",
                          alignItems: "center",
                        }}
                      >
                        <TextField
                          label="Description"
                          fullWidth
                          variant="outlined"
                          size="small"
                          value={exercise.description || ""}
                          placeholder={exercise.description || "Enter description"}
                          onChange={(e) =>
                            updateExerciseField(index, "description", e.target.value)
                          }
                        />
                        { voiceEnabled && (
                        <VoiceRecognition
                          onResult={(text) => handleVoiceInput(index, "description", text)}
                        />
                        )}
                      </div>
                    </FormField>

                    <Button
                      size="small"
                      onClick={() => saveExercise(index)}
                      disabled={updateLoading}
                    >
                      {updateLoading ? "Saving..." : "Save"}
                    </Button>
                  </>
                ) : (
                  <>
                    <ExerciseTitle>{matchedExercise?.name ?? exercise.exerciseType}</ExerciseTitle>
                    <Duration>
                      <strong>Duration:</strong> {exercise.duration} mins
                    </Duration>
                    <div>{moment(exercise.date).format("dddd, MMM D")}</div>
                    {exercise.description && (
                      <div>
                        <strong>Description:</strong> {exercise.description}
                      </div>
                    )}
                    <Button size="small" onClick={() => toggleEdit(index)}>
                      Edit
                    </Button>
                  </>
                )}
              </Info>
            </Card>
          );
        })
      ) : !fetchLoading ? (
        <NoData>
          <SentimentDissatisfiedIcon
            style={{
              fontSize: "2rem",
              marginBottom: "0.5rem",
            }}
          />
          <div>No exercises found for this period.</div>
        </NoData>
      ) : null}
    </JournalContainer>
  );
};

export default Journal;
