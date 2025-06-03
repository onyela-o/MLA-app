import DirectionsRunIcon from "@mui/icons-material/DirectionsRun";
import DirectionsBikeIcon from "@mui/icons-material/DirectionsBike";
import PoolIcon from "@mui/icons-material/Pool";
import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";
import RowingIcon from "@mui/icons-material/Rowing";
import HikingIcon from "@mui/icons-material/Terrain";
import RugbyIcon from "@mui/icons-material/SportsRugby"; // for Rugby
import SelfImprovementIcon from "@mui/icons-material/SelfImprovement"; // for Yoga
import AccessibilityNewIcon from "@mui/icons-material/AccessibilityNew"; // for Pilates
import HelpOutlineIcon from "@mui/icons-material/HelpOutline"; // fallback

export const exercises = [
  {
    id: "running",
    name: "Running",
    icon: <DirectionsRunIcon fontSize="large" />,
  },
  { id: "swimming", name: "Swimming", icon: <PoolIcon fontSize="large" /> },
  {
    id: "cycling",
    name: "Cycling",
    icon: <DirectionsBikeIcon fontSize="large" />,
  },
  { id: "rugby", name: "Rugby", icon: <RugbyIcon fontSize="large" /> },
  {
    id: "gym",
    name: "Gym",
    icon: <FitnessCenterIcon fontSize="large" />,
  },
  {
    id: "weightlifting",
    name: "Weightlifting",
    icon: <FitnessCenterIcon fontSize="large" />,
  },
  { id: "yoga", name: "Yoga", icon: <SelfImprovementIcon fontSize="large" /> },
  {
    id: "pilates",
    name: "Pilates",
    icon: <AccessibilityNewIcon fontSize="large" />,
  },
  { id: "rowing", name: "Rowing", icon: <RowingIcon fontSize="large" /> },
  { id: "hiking", name: "Hiking", icon: <HikingIcon fontSize="large" /> },
  { id: "other", name: "Other", icon: <HelpOutlineIcon fontSize="large" /> },
];
