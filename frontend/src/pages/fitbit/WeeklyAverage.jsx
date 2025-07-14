import React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";

const TodayTotal = ({ goals }) => {
  // if (!goals) return null;

  return (
    <Card sx={{ maxWidth: 250, marginBottom: 3 }}>
      <CardContent>
        <Typography variant="h5" component="div" gutterBottom>
          Weekly Average
        </Typography>

        <Box sx={{ mb: 1 }}>
          <Typography variant="subtitle1" component="div">
            Active Minutes
          </Typography>
          <Typography variant="body1">47 mins</Typography>
        </Box>

        <Box sx={{ mb: 1 }}>
          <Typography variant="subtitle1" component="div">
            Floors
          </Typography>
          <Typography variant="body1">8</Typography>
        </Box>

        <Box>
          <Typography variant="subtitle1" component="div">
            Steps
          </Typography>
          <Typography variant="body1">7805</Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

export default TodayTotal;
