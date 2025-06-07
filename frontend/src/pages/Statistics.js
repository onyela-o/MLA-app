import React, { useState, useEffect } from "react";
import { request, gql } from "graphql-request";
import "./statistics.css";
import config from "../config/config";

const Statistics = ({ currentUser }) => {
  const [exercises, setExercises] = useState([]);

  useEffect(() => {
    const fetchStatistics = async () => {
      const query = gql`
        query GetUserStats($username: String!) {
          userStats(username: $username) {
            exerciseType
            totalDuration
          }
        }
      `;

      try {
        const data = await request(`${config.apiUrl}/stats/`, query, {
          username: currentUser,
        });

        setExercises(data.userStats);
      } catch (error) {
        console.error("GraphQL fetch error:", error?.message);
      }
    };

    fetchStatistics();
  }, [currentUser]);

  return (
    <div className="stats-container">
      <h4>Well done, {currentUser}! This is your overall effort:</h4>
      {exercises.length > 0 ? (
        exercises.map((item, index) => (
          <div key={index} className="exercise-data">
            <div>
              <strong>{item.exerciseType}</strong>
            </div>
            <div>Total Duration: {item.totalDuration} min</div>
          </div>
        ))
      ) : (
        <p>No data available</p>
      )}
    </div>
  );
};

export default Statistics;
