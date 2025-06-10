import { gql } from "graphql-request";

const GET_USER_STATS = gql`
query GetUserStats($username: String!) {
        userStats(username: $username) {
          exerciseType
          totalDuration
        }
}`;


export { GET_USER_STATS };