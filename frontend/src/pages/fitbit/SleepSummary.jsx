import React from "react";
import { Card, CardContent, Typography, Grid, Divider, Box } from "@mui/material";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import BedtimeIcon from "@mui/icons-material/Bedtime";
import TimelapseIcon from "@mui/icons-material/Timelapse";
import TodayIcon from "@mui/icons-material/Today";

// Helper to format duration from milliseconds to hours and minutes
const formatDuration = (ms) => {
  const totalMinutes = Math.round(ms / 60000);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${hours}h ${minutes}m`;
};

const SleepSummary = ({ sleepData }) => {
  if (!sleepData || sleepData.length === 0) return null;

  const sorted = [...sleepData].sort((a, b) => new Date(b.dateOfSleep) - new Date(a.dateOfSleep));
  const lastNight = sorted[0];
  const averageMs = sorted.reduce((acc, entry) => acc + entry.duration, 0) / sorted.length;

  return (
    <Box>
      <Typography variant="h5" gutterBottom sx={{ mb: 2 }}>
        💤 Sleep Summary
      </Typography>
      <Grid container spacing={2}>
        {/* Last Night’s Sleep Card */}
        <Grid item xs={12} sm={6}>
          <Card
            sx={{
              borderRadius: 3,
              boxShadow: 4,
            }}
          >
            <CardContent>
              <Typography variant="h6" gutterBottom>
                <BedtimeIcon sx={{ mr: 1, verticalAlign: "middle" }} />
                Last Night’s Sleep
              </Typography>
              <Divider sx={{ my: 1 }} />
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
                <strong>Duration:</strong> {formatDuration(lastNight.duration)}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Weekly Average Card */}
        <Grid item xs={12} sm={6}>
          <Card
            sx={{
              borderRadius: 3,
              boxShadow: 4,
            }}
          >
            <CardContent>
              <Typography variant="h6" gutterBottom>
                <TodayIcon sx={{ mr: 1, verticalAlign: "middle" }} />
                Weekly Sleep Average
              </Typography>
              <Divider sx={{ my: 1 }} />
              <Box sx={{ mb: 1 }}>
                <strong>From:</strong> {new Date(sorted.at(-1).dateOfSleep).toLocaleDateString()}
              </Box>
              <Box sx={{ mb: 1 }}>
                <strong>To:</strong> {new Date(sorted[0].dateOfSleep).toLocaleDateString()}
              </Box>
              <Box>
                <TimelapseIcon sx={{ fontSize: 20, mr: 1 }} />
                <strong>Average Duration:</strong> {formatDuration(averageMs)}
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default SleepSummary;
