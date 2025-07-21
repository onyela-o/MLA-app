import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Stack,
  BottomNavigation,
  BottomNavigationAction,
  Box,
} from "@mui/material";
import {
  TravelExplore,
  FitnessCenter,
  LockReset,
  BarChart,
  Book,
  Person,
  Logout,
  Watch,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { useTheme } from "styled-components";

const Navbar = ({ onLogout, isMobile }) => {
  const navigate = useNavigate();
  const theme = useTheme();

  const iconColor = theme.colors.text;
  const fontFamily = theme.fonts.base;
  const backgroundColor = theme.colors.background;
  const surfaceColor = theme.colors.surface;

  const onNavigate = (route) => {
    switch (route) {
      case "TrackExercise":
        navigate("/trackExercise");
        break;
      case "Statistics":
        navigate("/statistics");
        break;
      case "Journal":
        navigate("/journal");
        break;
      case "FitBit":
        navigate("/fitbit");
        break;
      case "ChangePassword":
        navigate("/changePassword");
        break;
      case "Profile":
        navigate("/myProfile");
        break;
      case "ActivityFinder":
        navigate("/activityfinder");
        break;
      default:
        navigate("/");
        break;
    }
  };

  if (isMobile) {
    return (
      <Box
        sx={{
          width: "100%",
          position: "fixed",
          bottom: 0,
          left: 0,
          zIndex: 1201,
        }}
      >
        <BottomNavigation showLabels sx={{ backgroundColor: surfaceColor }}>
          {[
            { label: "Track", icon: <FitnessCenter />, route: "TrackExercise" },
            { label: "Stats", icon: <BarChart />, route: "Statistics" },
            { label: "Journal", icon: <Book />, route: "Journal" },
            { label: "FitBit", icon: <Watch />, route: "FitBit" },
            { label: "Find Activities", icon: <TravelExplore />, route: "ActivityFinder" },
            { label: "Profile", icon: <Person />, route: "Profile" },
            { label: "Change Password", icon: <LockReset />, route: "ChangePassword" },
            { label: "Logout", icon: <Logout />, route: "Logout" },
          ].map(({ label, icon, route }) => (
            <BottomNavigationAction
              key={label}
              label={label}
              icon={React.cloneElement(icon, { htmlColor: iconColor })}
              onClick={route === "Logout" ? onLogout : () => onNavigate(route)}
              ssx={{ fontFamily, color: iconColor }}
            />
          ))}
        </BottomNavigation>
      </Box>
    );
  }

  return (
    <AppBar
      position="fixed"
      color="default"
      sx={{
        top: 0,
        bottom: "auto",
        backgroundColor: backgroundColor,
        boxShadow: "0 0 8px rgba(0,0,0,0.1)",
      }}
    >
      <Toolbar sx={{ justifyContent: "space-around" }}>
        {[
          { label: "Track", icon: <FitnessCenter />, route: "TrackExercise" },
          { label: "Stats", icon: <BarChart />, route: "Statistics" },
          { label: "Journal", icon: <Book />, route: "Journal" },
          { label: "FitBit", icon: <Watch />, route: "FitBit" },
          { label: "Find Activities", icon: <TravelExplore />, route: "ActivityFinder" },
          { label: "Profile", icon: <Person />, route: "Profile" },
          { label: "Change Password", icon: <LockReset />, route: "ChangePassword" },
          { label: "Logout", icon: <Logout />, route: "Logout" },
        ].map(({ label, icon, route }) => (
          <Stack
            key={label}
            alignItems="center"
            spacing={0.5}
            onClick={route === "Logout" ? onLogout : () => onNavigate(route)}
            sx={{ cursor: "pointer" }}
          >
            {React.cloneElement(icon, { htmlColor: iconColor })}
            <Typography variant="caption" sx={{ color: iconColor, fontFamily }}>
              {label}
            </Typography>
          </Stack>
        ))}
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
