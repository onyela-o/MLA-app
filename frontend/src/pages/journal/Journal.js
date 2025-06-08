import React, { useState, useEffect } from "react";
import moment from "moment";
import { request, gql } from "graphql-request";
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
  const [startDate, setStartDate] = useState(moment().startOf("week").toDate());
  const [endDate, setEndDate] = useState(moment().endOf("week").toDate());
  const [exercises, setExercises] = useState([]);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const fetchExercises = async () => {
    if (!currentUser) return;

    const query = gql`
      query GetWeeklyEntries($username: String!, $startDate: String!, $endDate: String!) {
        userExerciseEntries(username: $username, startDate: $startDate, endDate: $endDate) {
          exerciseType
          duration
          date
          description
        }
      }
    `;

    const variables = {
         username: "mugg",
       startDate: "2025-06-02", // this needs to be dynamic
       endDate: "2025-06-08"  }

    try {
      const data = await request(`${config.apiUrl}/stats/`, query, variables);
      const withEditing = data.userExerciseEntries.map((ex) => ({
        ...ex,
        isEditing: false,
      }));
      setExercises(withEditing);
    } catch (error) {
      console.error("GraphQL fetch failed:", error);
      setExercises([]);
    }
  };

  useEffect(() => {
    fetchExercises();
  }, [currentUser, startDate, endDate]);

  const goToPreviousWeek = () => {
    setStartDate(moment(startDate).subtract(1, "weeks").startOf("week").toDate());
    setEndDate(moment(endDate).subtract(1, "weeks").endOf("week").toDate());
  };

  const goToNextWeek = () => {
    setStartDate(moment(startDate).add(1, "weeks").startOf("week").toDate());
    setEndDate(moment(endDate).add(1, "weeks").endOf("week").toDate());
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

    const mutation = gql`
  mutation UpdateExercise(
    $username: String!
    $date: String!
    $exerciseType: String!
    $duration: Int!
    $description: String!
  ) {
    updateExerciseEntry(
      username: $username
      date: $date
      exerciseType: $exerciseType
      duration: $duration
      description: $description
    )
  }
    `;

    try {
      await request(`${config.apiUrl}/stats/`, mutation, {
        username: currentUser,
        date: ex.date,
        exerciseType: ex.exerciseType,
        duration: ex.duration,
        description: ex.description || "",
      });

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
            <Card key={`${exercise.exerciseType}-${exercise.date}-${index}`} index={index}>
              <IconWrapper>
                {IconComponent && <IconComponent fontSize="large" />}
              </IconWrapper>
              <Info>
                <ExerciseTitle>{matchedExercise?.name ?? exercise.exerciseType}</ExerciseTitle>

                {exercise.isEditing ? (
                  <>
                    <input
                      type="number"
                      value={isNaN(exercise.duration) ? '' : exercise.duration}
                      onChange={(e) => {
                      const value = e.target.value;
                      updateExercise(index, "duration", value === '' ? '' : parseInt(value, 10));
                    }}
                  />
                    <input
                      type="text"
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



