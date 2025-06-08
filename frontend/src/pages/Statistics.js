import React, { useState, useEffect } from "react";
import { request, gql } from "graphql-request";
import config from "../config/config";
import "./statistics.css";

const Statistics = ({ currentUser }) => {
  const [exercises, setExercises] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchStatistics = async () => {
    if (!currentUser) return;
    setLoading(true);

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
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!currentUser) return;

    fetchStatistics();

    const handleExerciseUpdate = () => {
      console.log("Statistics: exerciseUpdated event received");
      fetchStatistics();
    };

    window.addEventListener("exerciseUpdated", handleExerciseUpdate);

    return () => {
      window.removeEventListener("exerciseUpdated", handleExerciseUpdate);
    };
  }, [currentUser]);

  return (
    <div className="stats-container">
      <h4>Well done, {currentUser}! This is your overall effort:</h4>

      <button onClick={fetchStatistics} disabled={loading} style={{ marginBottom: "1rem" }}>
        {loading ? "Refreshing..." : "Refresh Stats"}
      </button>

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

