import React from "react";
import { Card, Grid, Box } from "@mui/material";
import { isYesterday } from "date-fns";
import { formatDurationFromMs } from "../../consts/dateFormats";
import {
  LastNightSleepCardContent,
  SectionTitle,
  WeeklySleepAverageCardContent,
} from "./FitBitCardComponents";
import { cardStyles, gridColumnStyles, gridInnerContainerStyles } from "./FitBit.styles";

const findLastNight = (sleepData) =>
  sleepData?.find((entry) => isYesterday(new Date(entry.dateOfSleep))) || null;

const SleepSummarySection = ({ sleepData }) => {
  const sortedSleepData =
    Array.isArray(sleepData) && sleepData.length
      ? [...sleepData].sort((a, b) => new Date(b.dateOfSleep) - new Date(a.dateOfSleep))
      : [];

  const lastNight = sortedSleepData.length ? findLastNight(sortedSleepData) : null;

  const averageMs = sortedSleepData.length
    ? sortedSleepData.reduce((acc, entry) => acc + entry.duration, 0) / sortedSleepData.length
    : null;

  const weeklyAverage = averageMs !== null ? formatDurationFromMs(averageMs) : null;

  return (
    <Box>
      <SectionTitle title="💤 Sleep Summary" />
      <Grid container sx={gridInnerContainerStyles}>
        {/* Last Night’s Sleep Card */}
        <Grid gridColumn={gridColumnStyles}>
          <Card sx={cardStyles}>
            <LastNightSleepCardContent lastNight={lastNight} />
          </Card>
        </Grid>

        {/* Weekly Average Card */}
        <Grid gridColumn={gridColumnStyles}>
          <Card sx={cardStyles}>
            <WeeklySleepAverageCardContent
              weeklyAverage={weeklyAverage}
              sortedSleepData={sortedSleepData}
            />
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default SleepSummarySection;
