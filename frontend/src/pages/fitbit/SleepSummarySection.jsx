import React from "react";
import { Card, Grid, Box } from "@mui/material";
import { isYesterday } from "date-fns";
import { formatDurationFromMs } from "../../consts/dateFormats";
import { SectionTitle } from "./FitBitCardComponents";
import { cardStyles, gridColumnStyles } from "./FitBit.styles";
import { LastNightSleepCardContent, WeeklySleepAverageCardContent } from "./FitBitCards";

const findLastNight = (sleepData) =>
  sleepData?.find((entry) => isYesterday(new Date(entry.dateOfSleep))) || null;

const SleepSummarySection = ({ sleepData }) => {
  const sortedSleepData = [...sleepData].sort(
    (a, b) => new Date(b.dateOfSleep) - new Date(a.dateOfSleep)
  );
  const lastNight = findLastNight(sortedSleepData);
  const averageMs =
    sortedSleepData.reduce((acc, entry) => acc + entry.duration, 0) / sortedSleepData.length;
  const weeklyAverage = formatDurationFromMs(averageMs);

  return (
    <Box>
      <SectionTitle title="💤 Sleep Summary" />
      <Grid container spacing={2} direction="row" justifyContent="space-between">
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
