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
    const query = gql`
      query GetWeeklyEntries($username: String!, $startDate: String!, $endDate: String!) {
      userExerciseEntries(username: $username, startDate: $startDate, endDate: $endDate) {
        exerciseType
        duration
        date
        description
      }
  }`;

      const variables = {
        
       username: "mugg",
       startDate: "2025-06-02",
       endDate: "2025-06-08",
       };

        //username: currentUser,
        //startDate: moment(startDate).format("YYYY-MM-DD"),
        //endDate: moment(endDate).format("YYYY-MM-DD"),
      
      console.log("Sending variables:", variables);

  
     try {

      const data = await request(`${config.apiUrl}/stats/`, query, variables); //  failing
      console.log("GraphQL raw response:", data); // not printing this
      console.log(data);
      console.log("graphql") // not printing this
      setExercises(data.userExerciseEntries);
      console.log(exercises)
      console.log(data.userExerciseEntries);
    } catch (error) {
      console.error("GraphQL fetch failed:", error);
      setExercises([]);
      console.log(currentUser)
    }
  };

  useEffect(() => {
    fetchExercises();
  }, [currentUser, startDate, endDate]);

  useEffect(() => {
  console.log("Updated exercises:", exercises);
}, [exercises]);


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
          {formatDateRange(startDate, endDate)}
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
          const IconComponent = matchedExercise?.icon;

          return (
            <Card key={`${exercise.exerciseType}-${exercise.date}-${index}`}
           index={index}>
               <IconWrapper>
                {IconComponent && <IconComponent fontSize="large" />}
              </IconWrapper>
              <Info>
                <ExerciseTitle>
                  {matchedExercise?.name ?? exercise.exerciseType}
                </ExerciseTitle>
                <Duration>{exercise.duration} mins</Duration>
                <div>{moment(exercise.date).format("dddd, MMM D")}</div>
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

