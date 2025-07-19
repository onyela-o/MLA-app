import { gql } from "graphql-request";

const GET_USER_STATS = gql`
  query GetUserStats($username: String!) {
    userStats(username: $username) {
      exerciseType
      totalDuration
    }
  }
`;

export { GET_USER_STATS };

const GET_USER_EXERCISE_STREAK = gql`
  query GetUserExerciseStreak($username: String!) {
    userStreakSummary(username: $username) {
      totalDays
      longestStreak
      currentStreak
      lastDateInStreak
    }
  }
`;

export { GET_USER_STATS, GET_USER_EXERCISE_STREAK };

