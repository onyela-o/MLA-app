import { useState, useEffect } from "react";
import moment from "moment";
import { request, gql } from "graphql-request";
import SentimentDissatisfiedIcon from "@mui/icons-material/SentimentDissatisfied";
import styled from "styled-components";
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

const Journal = ({ currentUser }) => {
  const [startDate, setStartDate] = useState(moment().startOf("week").toDate());
  const [endDate, setEndDate] = useState(moment().endOf("week").toDate());
  const [exercises, setExercises] = useState([]);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const fetchExercises = async () => {
    const query = gql`
      query GetWeeklyStats(
        $username: String!
        $startDate: String!
        $endDate: String!
      ) {
        weeklyUserStats(
          username: $username
          startDate: $startDate
          endDate: $endDate
        ) {
          exerciseType
          totalDuration
        }
      }
    `;

    try {
      const variables = {
        username: currentUser,
        startDate: moment(startDate).format("YYYY-MM-DD"),
        endDate: moment(endDate).format("YYYY-MM-DD"),
      };

      const data = await request(`${config.apiUrl}/stats/`, query, variables);
      setExercises(data.weeklyUserStats);
    } catch (error) {
      console.error("Failed to fetch the exercises via GraphQL", error);
      setExercises([]);
    }
  };

  const handleDataUpdate = () => {
    fetchExercises();
  };

  useEffect(() => {
    fetchExercises();
  }, [currentUser, startDate, endDate]);

  const goToPreviousWeek = () => {
    setStartDate(
      moment(startDate).subtract(1, "weeks").startOf("week").toDate()
    );
    setEndDate(moment(endDate).subtract(1, "weeks").endOf("week").toDate());
  };

  const goToNextWeek = () => {
    setStartDate(moment(startDate).add(1, "weeks").startOf("week").toDate());
    setEndDate(moment(endDate).add(1, "weeks").endOf("week").toDate());
  };

  return (
    <JournalContainer>
      <Header>Weekly Exercise Journal</Header>

      <DateNav>
        <Button
          outlined
          size="small"
          onClick={goToPreviousWeek}
          aria-label="Previous week"
        >
          {isMobile ? "←" : "← Previous"}
        </Button>

        <DateText>
          <CalendarMonthIcon fontSize="small" />
          {moment(startDate).format("MMM D")} –{" "}
          {moment(endDate).format("MMM D, YYYY")}
        </DateText>

        <Button size="small" onClick={goToNextWeek} aria-label="Next week">
          {isMobile ? "→" : "Next →"}
        </Button>
      </DateNav>
      {exercises.length > 0 ? (
        exercises.map((exercise, index) => {
          const matchedExercise = exercisesConst.find(
            (ex) =>
              ex.name.toLowerCase() === exercise.exerciseType?.toLowerCase()
          );
          return (
            <Card key={index} index={index}>
              <IconWrapper>{matchedExercise?.icon}</IconWrapper>
              <Info>
                <ExerciseTitle>
                  {matchedExercise?.name ?? exercise.exerciseType}
                </ExerciseTitle>
                <Duration>{exercise.totalDuration} mins</Duration>
              </Info>
            </Card>
          );
        })
      ) : (
        <NoData>
          <SentimentDissatisfiedIcon
            style={{ fontSize: "2rem", marginBottom: "0.5rem" }}
          />
          <div>No exercises found for this period.</div>
        </NoData>
      )}
    </JournalContainer>
  );
};

export default Journal;
