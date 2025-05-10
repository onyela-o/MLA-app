import React, { useState, useEffect } from 'react';
import { request, gql } from 'graphql-request';
import { Button } from 'react-bootstrap';
import moment from 'moment';
import './journal.css';
import config from '../config';

const Journal = ({ currentUser }) => {

  const [startDate, setStartDate] = useState(moment().startOf('week').toDate());
  const [endDate, setEndDate] = useState(moment().endOf('week').toDate());
  const [exercises, setExercises] = useState([]);

  const fetchExercises = async () => {
    const query = gql`
      query WeeklyStats($username: String!, $startDate: String!, $endDate: String!) {
        weeklyUserStats(username: $username, startDate: $startDate, endDate: $endDate) {
          exerciseType
          totalDuration
        }
      }
    `;

    const variables = {
      username: currentUser,
      startDate: moment(startDate).format('YYYY-MM-DD'),
      endDate: moment(endDate).format('YYYY-MM-DD'),
    };

    try {
      const data = await request(`${config.apiUrl}/stats/`, query, variables);
      console.log('GraphQL response:', data);
      setExercises(data.weeklyUserStats || []);
    } catch (error) {
      console.error('Failed to fetch weekly stats:', error);
      setExercises([]);
    }
  };

  useEffect(() => {
    fetchExercises();
  }, [currentUser, startDate, endDate]);

  const goToPreviousWeek = () => {
    setStartDate(moment(startDate).subtract(1, 'weeks').startOf('week').toDate());
    setEndDate(moment(endDate).subtract(1, 'weeks').endOf('week').toDate());
  };

  const goToNextWeek = () => {
    setStartDate(moment(startDate).add(1, 'weeks').startOf('week').toDate());
    setEndDate(moment(endDate).add(1, 'weeks').endOf('week').toDate());
  };


  return (
    <div className="journal-container">
      <h4>Weekly Exercise Journal</h4>
      <div className="date-range">
        <Button className="button-small" onClick={goToPreviousWeek}>&larr; Previous</Button>
        <span>{moment(startDate).format('YYYY-MM-DD')} to {moment(endDate).format('YYYY-MM-DD')}</span>
        <Button className="button-small" onClick={goToNextWeek}>Next &rarr;</Button>
      </div>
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