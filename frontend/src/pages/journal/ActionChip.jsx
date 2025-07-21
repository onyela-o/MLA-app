import React from "react";
import Chip from "@mui/material/Chip";

const ActionChip = ({ label, icon, onClick, disabled = false, hoverColor, ...props }) => (
  <Chip
    label={label}
    icon={icon}
    onClick={onClick}
    size="small"
    disabled={disabled}
    sx={{
      height: 24,
      fontSize: "0.75rem",
      "&:hover": {
        backgroundColor: hoverColor,
      },
    }}
    {...props}
  />
);

export default ActionChip;
