import React, { useState } from "react";
import moment from "moment";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import SentimentDissatisfiedIcon from "@mui/icons-material/SentimentDissatisfied";
import { useTheme, useMediaQuery, TextField, InputAdornment } from "@mui/material";

import Button from "../../components/Button";
import VoiceToggle from "../../components/VoiceToggle/VoiceToggle";
import VoiceInputGroup from "../../components/VoiceInputGroup/VoiceInputGroup";
import { exercises as exercisesConst } from "../../consts/exercises";
import { formatDateRange } from "../../consts/dateFormats";
import {
  JournalContainer,
  DateNav,
  DateText,
  Header,
  JournalCard,
  IconWrapper,
  Info,
  ExerciseTitle,
  Duration,
  NoData,
} from "./Journal.styles";

import { useJournalDateRange } from "../../hooks/useJournalDateRange";
import { useExerciseEntries } from "../../hooks/useExerciseEntries";
import { useVoiceExerciseInput } from "../../hooks/useVoiceExerciseInput";

const Journal = ({ currentUser }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const { startDate, endDate, goToPreviousWeek, goToNextWeek } = useJournalDateRange();
  const {
    exercises,
    toggleEdit,
    updateField,
    deleteExercise,
    save,
    fetchLoading,
    fetchError,
    updateLoading,
    updateError,
  } = useExerciseEntries(currentUser, startDate, endDate);
  const { handleVoiceInput } = useVoiceExerciseInput({ updateField });

  const [voiceEnabled, setVoiceEnabled] = useState(false);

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
      {fetchError && <p style={{ color: "red" }}>Fetch error: {fetchError.message}</p>}
      {updateError && <p style={{ color: "red" }}>Update error: {updateError.message}</p>}

      {exercises.length > 0 ? (
        exercises.map((exercise, index) => {
          const matched = exercisesConst.find(
            (ex) => ex.name.toLowerCase() === exercise.exerciseType?.toLowerCase()
          );
          const Icon = matched?.icon;

          return (
            <JournalCard key={`${exercise._id}-${exercise.date}-${index}`} index={index}>
              <IconWrapper>{Icon && <Icon fontSize="large" />}</IconWrapper>
              <Info>
                {exercise.isEditing ? (
                  <>
                    <VoiceToggle voiceEnabled={voiceEnabled} setVoiceEnabled={setVoiceEnabled} />

                    <VoiceInputGroup
                      fieldName="duration"
                      voiceEnabled={voiceEnabled}
                      onVoiceInput={(field, text) => handleVoiceInput(index, field, text)}
                    >
                      <TextField
                        label="Duration"
                        type="number"
                        fullWidth
                        size="small"
                        variant="outlined"
                        value={isNaN(exercise.duration) ? "" : exercise.duration}
                        placeholder={
                          exercise.duration ? `${exercise.duration} minutes` : "Enter duration"
                        }
                        onChange={(e) =>
                          updateField(
                            index,
                            "duration",
                            e.target.value === "" ? "" : parseInt(e.target.value, 10)
                          )
                        }
                        InputProps={{
                          endAdornment: <InputAdornment position="end">mins</InputAdornment>,
                        }}
                      />
                    </VoiceInputGroup>

                    <VoiceInputGroup
                      fieldName="description"
                      voiceEnabled={voiceEnabled}
                      onVoiceInput={(field, text) => handleVoiceInput(index, field, text)}
                    >
                      <TextField
                        label="Description"
                        fullWidth
                        size="small"
                        variant="outlined"
                        value={exercise.description || ""}
                        onChange={(e) => updateField(index, "description", e.target.value)}
                      />
                    </VoiceInputGroup>

                    <Button size="small" onClick={() => save(index)} disabled={updateLoading}>
                      {updateLoading ? "Saving..." : "Save"}
                    </Button>
                  </>
                ) : (
                  <>
                    <ExerciseTitle>{matched?.name ?? exercise.exerciseType}</ExerciseTitle>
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
                    <Button
                      size="small"
                      onClick={() => {
                        if (window.confirm("Are you sure you want to delete this exercise?")) {
                          // Call the delete mutation here
                          // Assuming a deleteExercise function is available
                          deleteExercise(exercise._id);
                        }
                      }}
                      style={{ marginLeft: "0.5rem" }}
                    >
                      Delete
                    </Button>  
                  </>
                )}
              </Info>
            </JournalCard>
          );
        })
      ) : !fetchLoading ? (
        <NoData>
          <SentimentDissatisfiedIcon style={{ fontSize: "2rem", marginBottom: "0.5rem" }} />
          <div>No exercises found for this period.</div>
        </NoData>
      ) : null}
    </JournalContainer>
  );
};

export default Journal;
