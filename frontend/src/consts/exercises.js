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
import SportsIcon from "@mui/icons-material/SportsGymnastics";

export const exercises = [
  {
    id: "running",
    name: "Running",
    icon: DirectionsRunIcon,
  },
  { id: "swimming", name: "Swimming", icon: PoolIcon },
  {
    id: "cycling",
    name: "Cycling",
    icon: DirectionsBikeIcon,
  },
  { id: "rugby", name: "Rugby", icon: RugbyIcon },
  {
    id: "gym",
    name: "Gym",
    icon: SportsIcon,
  },
  {
    id: "weightlifting",
    name: "Weightlifting",
    icon: FitnessCenterIcon,
  },
  { id: "yoga", name: "Yoga", icon: SelfImprovementIcon },
  {
    id: "pilates",
    name: "Pilates",
    icon: AccessibilityNewIcon,
  },
  { id: "rowing", name: "Rowing", icon: RowingIcon },
  { id: "hiking", name: "Hiking", icon: HikingIcon },
  { id: "other", name: "Other", icon: HelpOutlineIcon },
];
