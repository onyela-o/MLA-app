import React from "react";
import { Box, CardContent, Card, Grid } from "@mui/material";
import { cardStyles, gridColumnStyles, gridInnerContainerStyles } from "./FitBit.styles";
import { EventAvailable, ShowChart, SportsScore } from "@mui/icons-material";
import {
  ActivityStat,
  CardHeaderWithIcon,
  NoDataMessage,
  SectionTitle,
} from "./FitBitCardComponents";

export const ActivitySummaryCard = ({ data, icon: Icon, title, noDataMessage }) => {
  const isDataEmpty = !data || Object.keys(data).length === 0; // Check if data is an empty object

  const { activeMinutes, floors, steps } = data;
  const activeMinutesFormatted =
    activeMinutes !== null && activeMinutes !== undefined && activeMinutes !== ""
      ? activeMinutes + " mins"
      : "No data logged";

  return (
    <Card sx={cardStyles}>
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

const ActivitySummarySection = ({ goalsData, dailyActivityData, weeklyActivityData }) => {
  return (
    <Box>
      <SectionTitle title="🏃 Activity Summary" />
      <Grid container sx={gridInnerContainerStyles}>
        {/*Daily Goals Card*/}
        {goalsData && (
          <Grid gridColumn={gridColumnStyles}>
            <ActivitySummaryCard
              title="Daily Goals"
              data={goalsData}
              icon={SportsScore}
              noDataMessage="No daily goals set."
            />
          </Grid>
        )}

        {/*Today's Activity Card*/}
        {dailyActivityData && (
          <Grid gridColumn={gridColumnStyles}>
            <ActivitySummaryCard
              title="Today's Activity"
              data={dailyActivityData}
              icon={EventAvailable}
              noDataMessage="No activity logged for today."
            />
          </Grid>
        )}

        {/*Weekly Activity Card*/}
        {weeklyActivityData && (
          <Grid gridColumn={gridColumnStyles}>
            <ActivitySummaryCard
              title="Weekly Activity"
              data={weeklyActivityData}
              icon={ShowChart}
              noDataMessage="No activity logged for the week."
            />
          </Grid>
        )}
      </Grid>
    </Box>
  );
};

export default ActivitySummarySection;
