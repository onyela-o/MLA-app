import React from "react";
import { Grid, Box } from "@mui/material";
import { SectionTitle } from "./FitBitCardComponents";
import { gridColumnStyles } from "./FitBit.styles";
import { ActivitySummaryCard } from "./FitBitCards";
import { EventAvailable, ShowChart, SportsScore } from "@mui/icons-material";

const ActivitySummarySection = ({ goalsData, dailyActivityData, weeklyActivityData }) => {
  return (
    <Box>
      <SectionTitle title="🏃 Activity Summary" />
      <Grid container spacing={2} direction="row" justifyContent="space-between">
        {/*Daily Goals Card*/}
        {goalsData && (
          <Grid gridColumn={gridColumnStyles}>
            <ActivitySummaryCard title="Daily Goals" data={goalsData} icon={SportsScore} />
          </Grid>
        )}

        {/*Today's Activity Card*/}
        {dailyActivityData && (
          <Grid gridColumn={gridColumnStyles}>
            <ActivitySummaryCard
              title="Today's Activity"
              data={dailyActivityData}
              icon={EventAvailable}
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
            />
          </Grid>
        )}
      </Grid>
    </Box>
  );
};

export default ActivitySummarySection;
