import React from "react";
import { Duration, ExerciseCard, ExerciseLabel, NoData, SectionTitle } from "./Statistics.styles";

export const OverallEffortSummary = ({ currentUser, exercises }) => {
  return (
    <>
      <SectionTitle>Well done, {currentUser}! This is your overall effort:</SectionTitle>
      {exercises.length > 0 ? (
        exercises.map((item, index) => (
          <ExerciseCard key={index} $index={index}>
            <ExerciseLabel>{item.exerciseType}</ExerciseLabel>
            <Duration>Total Duration: {item.totalDuration} min</Duration>
          </ExerciseCard>
        ))
      ) : (
        <NoData>No data available</NoData>
      )}
    </>
  );
};
