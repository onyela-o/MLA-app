import React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";

const DailyGoals = ({ goals }) => {
  if (!goals) return null;

  const { activeMinutes, floors, steps } = goals;

  return (
    <Card sx={{ maxWidth: 200, marginBottom: 3 }}>
      <CardContent>
        <Typography variant="h5" component="div" gutterBottom>
          Daily Goals
        </Typography>

        <Box sx={{ mb: 1 }}>
          <Typography variant="subtitle1" component="div">
            Active Minutes
          </Typography>
          <Typography variant="body1">{activeMinutes} mins</Typography>
        </Box>

        <Box sx={{ mb: 1 }}>
          <Typography variant="subtitle1" component="div">
            Floors
          </Typography>
          <Typography variant="body1">{floors}</Typography>
        </Box>

        <Box>
          <Typography variant="subtitle1" component="div">
            Steps
          </Typography>
          <Typography variant="body1">{steps}</Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

export default DailyGoals;
