import React, { useState, useEffect } from "react";
import { useUserStats } from "../hooks/useUserStats";
import "./statistics.css";

const Statistics = ({ currentUser }) => {
  const [exercises, setExercises] = useState([]);
  const { fetchUserStats, loading, error } = useUserStats();

  const fetchStatistics = async () => {
    if (!currentUser) return;

    try {
      const data = await fetchUserStats(currentUser);
      setExercises(data?.userStats || []);
    } catch (err) {
      console.error("Failed to fetch stats:", err?.message);
    }
  };

  useEffect(() => {
    if (!currentUser) return;
    fetchStatistics();
  }, [currentUser]);


  useEffect(() => {
    if (!currentUser)  return; 
    fetchStatistics();
  }, [currentUser]);

  return (
    <div className="stats-container">
      <h4>Well done, {currentUser}! This is your overall effort:</h4>

      <button onClick={fetchStatistics} disabled={loading} style={{ marginBottom: "1rem" }}>
        {loading ? "Refreshing..." : "Refresh Stats"}
      </button>

      {error && <p style={{ color: "red" }}>Failed to load stats: {error.message}</p>}

      {exercises.length > 0 ? (
        exercises.map((item, index) => (
          <div key={index} className="exercise-data">
            <div><strong>{item.exerciseType}</strong></div>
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


