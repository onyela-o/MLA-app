import React from "react";
import { Typography, Divider } from "@mui/material";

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
