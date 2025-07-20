import React from "react";
import { Box, CardContent, Divider, Typography } from "@mui/material";
import { AccessTime, Bedtime, Timelapse, Today } from "@mui/icons-material";
import { formatDurationFromMs } from "../../consts/dateFormats";

// test
export const SectionTitle = ({ title }) => {
  return (
    <Typography variant="h5" gutterBottom sx={{ mb: 2 }}>
      {title}
    </Typography>
  );
};

export const CardHeaderWithIcon = ({ icon: Icon, title }) => {
  return (
    <>
      <Typography variant="h6" gutterBottom>
        <Icon sx={{ mr: 1, verticalAlign: "middle" }} />
        {title}
      </Typography>
      <Divider sx={{ my: 1 }} />
    </>
  );
};

export const NoDataMessage = ({ message }) => {
  return (
    <Typography variant="body2" color="text.secondary">
      {message}
    </Typography>
  );
};

export const ActivityStat = ({ statLabel, statValue }) => {
  const displayValue =
    statValue !== null && statValue !== undefined && statValue !== ""
      ? statValue
      : "No data logged";

  return (
    <Box sx={{ mb: 1 }}>
      <Typography variant="subtitle1" component="div">
        {statLabel}
      </Typography>
      <Typography variant="body1">{displayValue}</Typography>
    </Box>
  );
};

export const LastNightSleepCardContent = ({ lastNight }) => {
  return (
    <>
      <CardContent>
        <CardHeaderWithIcon icon={Bedtime} title="Last Night’s Sleep" />
        {lastNight ? (
          <>
            <Box sx={{ mb: 1 }}>
              <AccessTime sx={{ fontSize: 20, mr: 1 }} />
              <strong>Start:</strong>{" "}
              {new Date(lastNight.startTime).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </Box>
            <Box sx={{ mb: 1 }}>
              <AccessTime sx={{ fontSize: 20, mr: 1 }} />
              <strong>End:</strong>{" "}
              {new Date(lastNight.endTime).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </Box>
            <Box>
              <Timelapse sx={{ fontSize: 20, mr: 1 }} />
              <strong>Duration:</strong> {formatDurationFromMs(lastNight.duration)}
            </Box>
          </>
        ) : (
          <NoDataMessage message="You didn't log any sleep last night." />
        )}
      </CardContent>
    </>
  );
};

export const WeeklySleepAverageCardContent = ({ weeklyAverage, sortedSleepData }) => {
  return (
    <>
      <CardContent>
        <CardHeaderWithIcon icon={Today} title="Weekly Sleep Average" />
        {sortedSleepData.length ? (
          <>
            <Box>
              <strong>Average Duration:</strong> {weeklyAverage}
            </Box>
            <Box sx={{ mb: 1 }}>
              Based on <strong>{sortedSleepData.length}</strong> nights of sleep
              <br />
              logged between <br />
              {`${new Date(sortedSleepData.at(-1).dateOfSleep).toLocaleDateString()}
                and ${new Date(sortedSleepData[0].dateOfSleep).toLocaleDateString()}`}
            </Box>
          </>
        ) : (
          <NoDataMessage message="You haven't logged any sleep all week." />
        )}
      </CardContent>
    </>
  );
};
