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

      {exercises.length > 0
        ? exercises.map((exercise, index) => {
            const matched = exercisesConst.find(
              (ex) => ex.name.toLowerCase() === exercise.exerciseType?.toLowerCase()
            );
            const Icon = matched?.icon;

            return (
              <Card key={exercise._id || index}>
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
      {fetchError && <p style={{ color: "red" }}>Failed to fetch: {fetchError.message}</p>}
      {updateError && <p style={{ color: "red" }}>Failed to update: {updateError.message}</p>}

      {exercises.length > 0
        ? exercises.map((exercise, index) => {
            const matchedExercise = exercisesConst.find(
              (ex) => ex.name.toLowerCase() === exercise.exerciseType?.toLowerCase()
            );
            const IconComponent = matchedExercise?.icon;

            return (
              <JournalCard key={`${exercise._id}-${exercise.date}-${index}`} index={index}>
                <IconWrapper>{IconComponent && <IconComponent fontSize="large" />}</IconWrapper>
                <Info>
                  {exercise.isEditing ? (
                    <>
                      <FormField>
                        <TextField
                          label="Duration"
                          type="number"
                          fullWidth
                          size="small"
                          variant="outlined"
                          value={exercise.duration || ""}
                          onChange={(e) =>
                            updateField(index, "duration", parseInt(e.target.value, 10))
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
                      </FormField>
                      <FormField>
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
                      <ExerciseTitle>{matched?.name ?? exercise.exerciseType}</ExerciseTitle>
                      <ExerciseTitle>
                        {matchedExercise?.name ?? exercise.exerciseType}
                      </ExerciseTitle>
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
              </JournalCard>
            );
          })
        : !fetchLoading && (
            <NoData>
              <SentimentDissatisfiedIcon style={{ fontSize: "2rem", marginBottom: "0.5rem" }} />
              <div>No exercises found for this period.</div>
            </NoData>
          )}
    </JournalContainer>
  );
};

export default Journal;
