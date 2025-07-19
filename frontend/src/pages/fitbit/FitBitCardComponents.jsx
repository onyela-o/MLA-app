import React from "react";
import { Typography, Divider, Box } from "@mui/material";

export const SectionTitle = ({ title }) => {
  return (
    <Typography variant="h5" gutterBottom sx={{ mb: 2 }}>
      {title}
    </Typography>
  );
};

export const CardHeaderWithIcon = ({ icon: Icon, title }) => {
  return (
    <>
      <Typography variant="h6" gutterBottom>
        <Icon sx={{ mr: 1, verticalAlign: "middle" }} />
        {title}
      </Typography>
      <Divider sx={{ my: 1 }} />
    </>
  );
};

export const NoDataMessage = ({ message }) => {
  return (
    <Typography variant="body2" color="text.secondary">
      {message}
    </Typography>
  );
};

export const ActivityStat = ({ statLabel, statValue }) => {
  const displayValue =
    statValue !== null && statValue !== undefined && statValue !== ""
      ? statValue
      : "No data logged";

  return (
    <Box sx={{ mb: 1 }}>
      <Typography variant="subtitle1" component="div">
        {statLabel}
      </Typography>
      <Typography variant="body1">{displayValue}</Typography>
    </Box>
  );
};
