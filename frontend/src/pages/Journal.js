import React, { useState, useEffect } from "react";
import Button from "../components/Button";
import moment from "moment";
import { request, gql } from "graphql-request";
import "./journal.css";
import config from "../config/config";
import Statistics from "./Statistics";

const Journal = ({ currentUser }) => {
  const [startDate, setStartDate] = useState(moment().startOf("week").toDate());
  const [endDate, setEndDate] = useState(moment().endOf("week").toDate());
  const [exercises, setExercises] = useState([]);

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
    console.log("Data updated, refetching exercises...");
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
    <div className="journal-container">
      <h4>Weekly Exercise Journal</h4>
      <br />
      <div className="date-range">
        <Button className="button-small" onClick={goToPreviousWeek}>
          &larr; Previous
        </Button>
        <span>
          {moment(startDate).format("YYYY-MM-DD")} to{" "}
          {moment(endDate).format("YYYY-MM-DD")}
        </span>
        <Button className="button-small" onClick={goToNextWeek}>
          Next &rarr;
        </Button>
      </div>
      <Statistics currentUser={currentUser} onDataUpdate={handleDataUpdate} />{" "}
      {}
      <ul>
        {exercises.length > 0 ? (
          exercises.map((exercise, index) => (
            <li key={index} className="exercise-journal-data">
              {exercise.exerciseType} - {exercise.totalDuration} minutes
            </li>
          ))
        ) : (
          <li>No exercises found for this period.</li>
        )}
      </ul>
    </div>
  );
};

export default Journal;
