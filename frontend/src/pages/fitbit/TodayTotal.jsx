import React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";

const TodayTotal = ({ goals }) => {
  // if (!goals) return null;

  return (
    <Card sx={{ maxWidth: 200, marginBottom: 3 }}>
      <CardContent>
        <Typography variant="h5" component="div" gutterBottom>
          Today's Total
        </Typography>

        <Box sx={{ mb: 1 }}>
          <Typography variant="subtitle1" component="div">
            Active Minutes
          </Typography>
          <Typography variant="body1">50 mins</Typography>
        </Box>

        <Box sx={{ mb: 1 }}>
          <Typography variant="subtitle1" component="div">
            Floors
          </Typography>
          <Typography variant="body1">10</Typography>
        </Box>

        <Box>
          <Typography variant="subtitle1" component="div">
            Steps
          </Typography>
          <Typography variant="body1">9294</Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

export default TodayTotal;
