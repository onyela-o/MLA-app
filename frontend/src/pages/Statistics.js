import React, { useState, useEffect } from "react";
import { request, gql } from "graphql-request";
import "./statistics.css";
import config from "../config/config";
import Button from "../components/Button";
import Dashboard from "../components/Dashboard";
import {
  StatsContainer,
  SectionTitle,
  ExerciseCard,
  ExerciseLabel,
  Duration,
  DashboardWrapper,
  NoData
} from './Statistics.styles';


const Statistics = ({ currentUser, onDataUpdate }) => {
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

        const initialized = data.userStats.map((item) => ({
          ...item,
          isEditing: false,
        }));

        setExercises(initialized);
      } catch (error) {
        // console.error("GraphQL fetch error:", error?.message);
      }
    };

    fetchStatistics();
  }, [currentUser]);

  const handleSave = async (exerciseType, newDuration, index) => {
    const updated = [...exercises];
    updated[index].totalDuration = newDuration;
    updated[index].isEditing = false;
    setExercises(updated);

    const mutation = gql`
      mutation UpdateUserExercise(
        $username: String!
        $exerciseType: String!
        $newDuration: Int!
      ) {
        updateUserExercise(
          username: $username
          exerciseType: $exerciseType
          newDuration: $newDuration
        ) {
          exerciseType
          totalDuration
        }
      }
    `;

    try {
      const response = await request(`${config.apiUrl}/stats/`, mutation, {
        username: currentUser,
        exerciseType,
        newDuration,
      });

      if (response.updateUserStat.success) {
        // console.log("Exercise was updated successfully");
        if (onDataUpdate) {
          onDataUpdate();
        }
      }
    } catch (error) {
      // console.error("mutation error:", error);
    }
  };

  return (
  <>
    <StatsContainer>
      <SectionTitle>
        Well done, {currentUser}! This is your overall effort:
      </SectionTitle>

      {exercises.length > 0 ? (
        exercises.map((item, index) => (
          <ExerciseCard key={index} index={index}>
            <ExerciseLabel>{item.exerciseType}</ExerciseLabel>

            <Duration>
              Total Duration:{' '}
              {item.isEditing ? (
                <input
                  type="number"
                  value={item.totalDuration}
                  onChange={(e) => {
                    const updated = [...exercises];
                    updated[index].totalDuration =
                      parseInt(e.target.value, 10) || 0;
                    setExercises(updated);
                  }}
                />
              ) : (
                `${item.totalDuration} min`
              )}
            </Duration>

            {item.isEditing ? (
              <Button
                onClick={() =>
                  handleSave(item.exerciseType, item.totalDuration, index)
                }
              >
                Save
              </Button>
            ) : (
              <Button
                onClick={() => {
                  const updated = [...exercises];
                  updated[index].isEditing = true;
                  setExercises(updated);
                }}
              >
                Edit
              </Button>
            )}
          </ExerciseCard>
        ))
      ) : (
        <NoData>No data available</NoData>
      )}
    </StatsContainer>

    <DashboardWrapper>
      <Dashboard currentUser={currentUser} />
    </DashboardWrapper>
  </>
);}

export default Statistics;