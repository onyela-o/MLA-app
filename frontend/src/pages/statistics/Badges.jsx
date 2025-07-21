import React from "react";
import { MascotImage } from "./Statistics.styles";
import mascot from "./you-can-do-it.png";
import StarsIcon from "@mui/icons-material/Stars";
import { Box } from "@mui/material";
import { useTheme } from "styled-components";

const IconWithBadge = ({ number, isGreyedOut, iconColor, backgroundColor, numberColor }) => {
  return (
    <Box
      position="relative"
      display="inline-block"
      sx={{
        backgroundColor,
        borderRadius: "50%",
        width: 100,
        height: 100,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <StarsIcon sx={{ fontSize: 150, color: iconColor }} />

      <Box
        position="absolute"
        top="50%"
        left="50%"
        sx={{
          transform: "translate(-50%, -50%)",
          color: numberColor,
          fontWeight: "bold",
          fontSize: 32,
          userSelect: "none",
          pointerEvents: "none",
        }}
      >
        {number}
      </Box>
    </Box>
  );
};

const badgeValues = [3, 5, 10, 15, 30, 90, 180, 365];

export const BadgesContainer = ({ currentStreak }) => {
  const theme = useTheme();

  return (
    <>
      <MascotImage
        src={mascot}
        alt="A purple mascot lifting weights with the words You can do it! below"
      />

      <Box
        display="flex"
        flexWrap="wrap"
        gap={5}
        justifyContent="center"
        mt={4}
        sx={{
          maxWidth: 4 * (100 + 40), // badge width + estimated gap
          margin: "0 auto",
        }}
      >
        {badgeValues.map((value, index) => {
          const isLocked = value > currentStreak;

          return (
            <IconWithBadge
              key={value}
              number={value}
              backgroundColor={
                isLocked ? theme.colors.badgeLockedCircle : theme.colors.badgeStar[index]
              }
              iconColor={isLocked ? theme.colors.badgeLockedStar : theme.colors.badgeCircle[index]}
              numberColor={isLocked ? theme.colors.badgeLockedStar : theme.colors.text}
              IconComponent={StarsIcon}
            />
          );
        })}
      </Box>
    </>
  );
};
