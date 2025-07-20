import React from "react";
import { Grid, Box } from "@mui/material";
import { SectionTitle } from "./FitBitCardComponents";
import { gridColumnStyles, gridInnerContainerStyles } from "./FitBit.styles";
import { ActivitySummaryCard } from "./FitBitCards";
import { EventAvailable, ShowChart, SportsScore } from "@mui/icons-material";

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
