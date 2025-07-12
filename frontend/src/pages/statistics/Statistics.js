import React, { useState, useEffect } from "react";
import { request, gql } from "graphql-request";
import config from "../../config/config";
import Button from "../../components/Button";
import Dashboard from "../../components/dashboard/Dashboard";
import {
  StatsContainer,
  SectionTitle,
  ExerciseCard,
  ExerciseLabel,
  Duration,
  DashboardWrapper,
  NoData
} from './Statistics.styles';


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
