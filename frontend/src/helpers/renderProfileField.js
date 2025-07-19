import { Typography } from "@mui/material";

export const renderProfileField = (label, value) => {
  const formattedLabel = label.replace(/([A-Z])/g, " $1");
  const displayValue =
    label === "dateOfBirth" && value ? new Date(value).toDateString() : value || "Not set";

  return (
    <Typography variant="body1" key={label}>
      <strong>{formattedLabel}:</strong> {displayValue}
    </Typography>
  );
};
