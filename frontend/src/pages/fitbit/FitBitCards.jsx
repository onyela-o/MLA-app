import React from "react";
import { CardContent, Box } from "@mui/material";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import BedtimeIcon from "@mui/icons-material/Bedtime";
import TimelapseIcon from "@mui/icons-material/Timelapse";
import TodayIcon from "@mui/icons-material/Today";
import { formatDurationFromMs } from "../../consts/dateFormats";
import { CardHeaderWithIcon, NoDataMessage } from "./FitBitCardComponents";

export const LastNightSleepCardContent = ({ lastNight }) => {
  return (
    <>
      <CardContent>
        <CardHeaderWithIcon icon={BedtimeIcon} title="Last Night’s Sleep" />
        {lastNight ? (
          <>
            <Box sx={{ mb: 1 }}>
              <AccessTimeIcon sx={{ fontSize: 20, mr: 1 }} />
              <strong>Start:</strong>{" "}
              {new Date(lastNight.startTime).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </Box>
            <Box sx={{ mb: 1 }}>
              <AccessTimeIcon sx={{ fontSize: 20, mr: 1 }} />
              <strong>End:</strong>{" "}
              {new Date(lastNight.endTime).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </Box>
            <Box>
              <TimelapseIcon sx={{ fontSize: 20, mr: 1 }} />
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
        <CardHeaderWithIcon icon={TodayIcon} title="Weekly Sleep Average" />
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
