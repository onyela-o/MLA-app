import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Stack,
  BottomNavigation,
  BottomNavigationAction,
  useMediaQuery,
  Box,
} from "@mui/material";
import {
  FitnessCenter,
  BarChart,
  Book,
  Person,
  Logout,
} from "@mui/icons-material";
import { useTheme } from "@mui/material/styles";
import { useNavigate } from "react-router-dom";

const NavbarComponent = ({ onLogout }) => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const onNavigate = (route) => {
    console.log("Navigating to:", route);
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
      case "Profile":
        navigate("/profile");
        break;
      default:
        console.error("Invalid route:", route);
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
        <BottomNavigation showLabels>
          <BottomNavigationAction
            label="Track"
            icon={<FitnessCenter />}
            onClick={() => onNavigate("TrackExercise")}
          />
          <BottomNavigationAction
            label="Stats"
            icon={<BarChart />}
            onClick={() => onNavigate("Statistics")}
          />
          <BottomNavigationAction
            label="Journal"
            icon={<Book />}
            onClick={() => onNavigate("Journal")}
          />
          <BottomNavigationAction
            label="Profile"
            icon={<Person />}
            onClick={() => onNavigate("Profile")}
          />
          <BottomNavigationAction
            label="Logout"
            icon={<Logout />}
            onClick={onLogout}
          />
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
        backgroundColor: "#fff",
        boxShadow: "0 0 8px rgba(0,0,0,0.1)",
      }}
    >
      <Toolbar sx={{ justifyContent: "space-around" }}>
        <Stack
          alignItems="center"
          spacing={0.5}
          onClick={() => onNavigate("TrackExercise")}
          sx={{ cursor: "pointer" }}
        >
          <FitnessCenter color="action" />
          <Typography variant="caption" color="textSecondary">
            Track
          </Typography>
        </Stack>
        <Stack
          alignItems="center"
          spacing={0.5}
          onClick={() => onNavigate("Statistics")}
          sx={{ cursor: "pointer" }}
        >
          <BarChart color="action" />
          <Typography variant="caption" color="textSecondary">
            Stats
          </Typography>
        </Stack>
        <Stack
          alignItems="center"
          spacing={0.5}
          onClick={() => onNavigate("Journal")}
          sx={{ cursor: "pointer" }}
        >
          <Book color="action" />
          <Typography variant="caption" color="textSecondary">
            Journal
          </Typography>
        </Stack>
        <Stack
          alignItems="center"
          spacing={0.5}
          onClick={() => onNavigate("Profile")}
          sx={{ cursor: "pointer" }}
        >
          <Person color="action" />
          <Typography variant="caption" color="textSecondary">
            Profile
          </Typography>
        </Stack>
        <Stack
          alignItems="center"
          spacing={0.5}
          onClick={onLogout}
          sx={{ cursor: "pointer" }}
        >
          <Logout color="action" />
          <Typography variant="caption" color="textSecondary">
            Logout
          </Typography>
        </Stack>
      </Toolbar>
    </AppBar>
  );
};

export default NavbarComponent;
