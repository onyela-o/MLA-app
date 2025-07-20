import React from "react";
import { CardContent, Box, Card } from "@mui/material";
import { AccessTime, Bedtime, Timelapse, Today } from "@mui/icons-material";

import { formatDurationFromMs } from "../../consts/dateFormats";
import { ActivityStat, CardHeaderWithIcon, NoDataMessage } from "./FitBitCardComponents";
import { cardStyles } from "./FitBit.styles";

export const ActivitySummaryCard = ({ data, icon: Icon, title, noDataMessage }) => {
  const isDataEmpty = !data || Object.keys(data).length === 0; // Check if data is an empty object

  const { activeMinutes, floors, steps } = data;
  const activeMinutesFormatted =
    activeMinutes !== null && activeMinutes !== undefined && activeMinutes !== ""
      ? activeMinutes + " mins"
      : "No data logged";

  return (
    <Card sx={{ cardStyles }}>
      <CardContent>
        <CardHeaderWithIcon icon={Icon} title={title} />
        {isDataEmpty ? (
          <NoDataMessage message={noDataMessage} />
        ) : (
          <>
            <ActivityStat statLabel="Active Minutes" statValue={activeMinutesFormatted} />
            <ActivityStat statLabel="Floors" statValue={floors} />
            <ActivityStat statLabel="Steps" statValue={steps} />
          </>
        )}
      </CardContent>
    </Card>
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
