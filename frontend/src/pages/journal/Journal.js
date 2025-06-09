import React, { useState, useEffect } from "react";
import moment from "moment";
import SentimentDissatisfiedIcon from "@mui/icons-material/SentimentDissatisfied";
import config from "../../config/config";
import Button from "../../components/Button";
import { exercises as exercisesConst } from "../../consts/exercises";
import { useMediaQuery, useTheme } from "@mui/material";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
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
} from "./Journal.styles";
import { formatDateRange } from "../../consts/dateFormats";

const Journal = ({ currentUser }) => {
  const [startDate, setStartDate] = useState(moment().startOf("isoWeek").toDate());
  const [endDate, setEndDate] = useState(moment().endOf("isoWeek").toDate());
  const [exercises, setExercises] = useState([]);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const fetchExercises = async () => {
    if (!currentUser) return;

    try {
      const res = await fetch(`${config.apiUrl}/exercises`);
      const allExercises = await res.json();

      const filtered = allExercises.filter((ex) => {
        const date = new Date(ex.date);
        return (
          ex.username.toLowerCase() === currentUser.toLowerCase() &&
          date >= new Date(startDate) &&
          date <= new Date(endDate)
        );
      });

      const withEditing = filtered.map((ex) => ({
        ...ex,
        isEditing: false,
      }));

      setExercises(withEditing);
    } catch (error) {
      console.error("REST fetch failed:", error);
      setExercises([]);
    }
  };

  useEffect(() => {
    if (currentUser) {
      fetchExercises();
    }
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

  const updateExercise = (index, field, value) => {
    const updated = [...exercises];
    updated[index][field] = value;
    setExercises(updated);
  };

  const saveExercise = async (index) => {
    const ex = exercises[index];

    try {
      const response = await fetch(`${config.apiUrl}/exercises/update/${ex._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: ex.username,
          exerciseType: ex.exerciseType,
          description: ex.description || "",
          duration: Number(ex.duration),
          date: ex.date,
        }),
      });

      if (!response.ok) throw new Error("Failed to update");

      toggleEdit(index);
      window.dispatchEvent(new Event("exerciseUpdated"));
    } catch (err) {
      console.error("Exercise update failed:", err);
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

      {exercises.length > 0 ? (
        exercises.map((exercise, index) => {
          const matchedExercise = exercisesConst.find(
            (ex) => ex.name.toLowerCase() === exercise.exerciseType?.toLowerCase()
          );
          const IconComponent = matchedExercise?.icon;

          return (
            <Card key={`${exercise._id}-${exercise.date}-${index}`} index={index}>
              <IconWrapper>
                {IconComponent && <IconComponent fontSize="large" />}
              </IconWrapper>
              <Info>
                <ExerciseTitle>{matchedExercise?.name ?? exercise.exerciseType}</ExerciseTitle>

                {exercise.isEditing ? (
                  <>
                    <input
                      type="number"
                      placeholder="duration"
                      value={isNaN(exercise.duration) ? "" : exercise.duration}
                      onChange={(e) => {
                        const value = e.target.value;
                        updateExercise(index, "duration", value === "" ? "" : parseInt(value, 10));
                      }}
                    />
                    <input
                      type="text"
                      placeholder="description"
                      value={exercise.description || ""}
                      onChange={(e) => updateExercise(index, "description", e.target.value)}
                    />
                    <Button size="small" onClick={() => saveExercise(index)}>
                      Save
                    </Button>
                  </>
                ) : (
                  <>
                    <Duration>{exercise.duration} mins</Duration>
                    <div>{moment(exercise.date).format("dddd, MMM D")}</div>
                    {exercise.description && <div>{exercise.description}</div>}
                    <Button size="small" onClick={() => toggleEdit(index)}>
                      Edit
                    </Button>
                  </>
                )}
              </Info>
            </Card>
          );
        })
      ) : (
        <NoData>
          <SentimentDissatisfiedIcon style={{ fontSize: "2rem", marginBottom: "0.5rem" }} />
          <div>No exercises found for this period.</div>
        </NoData>
      )}
    </JournalContainer>
  );
};

export default Journal;





