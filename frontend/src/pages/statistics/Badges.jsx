import React from "react";
import { BadgeBox, BadgeCircle, BadgeNumber, MascotImage } from "./Statistics.styles";
import mascot from "./you-can-do-it.png";
import StarsIcon from "@mui/icons-material/Stars";
import { useTheme } from "styled-components";

export const BADGE_VALUES = [1, 3, 10, 15, 30, 90, 180, 365];

const getBadgeMessage = (currentStreak, numberOfBadges) => {
  if (currentStreak === 0) {
    return `No streak yet — today's a great day to start! Add a workout today and earn your first badge!`;
  }

  return `You've worked out ${currentStreak} day${currentStreak !== 1 ? "s" : ""} in a row! That’s earned you ${numberOfBadges} badge${numberOfBadges !== 1 ? "s" : ""} so far — well done!`;
};

export const IndividualBadge = ({ number, backgroundColor, iconColor, numberColor }) => {
  return (
    <BadgeCircle $backgroundColor={backgroundColor} data-testid="badge-circle">
      <StarsIcon sx={{ fontSize: 150, color: iconColor }} />
      <BadgeNumber $numberColor={numberColor}>{number}</BadgeNumber>
    </BadgeCircle>
  );
};

export const BadgesContainer = ({ currentStreak }) => {
  const theme = useTheme();

  const numberOfBadges = BADGE_VALUES.filter((value) => value <= currentStreak).length;

  return (
    <>
      <p>{getBadgeMessage(currentStreak, numberOfBadges)}</p>
      <MascotImage
        src={mascot}
        alt="A purple mascot lifting weights with the words 'You can do it!' below"
      />

      <BadgeBox>
        {BADGE_VALUES.map((value, index) => {
          const isLocked = value > currentStreak;

          return (
            <IndividualBadge
              key={value}
              number={value}
              backgroundColor={
                isLocked ? theme.colors.badgeLockedCircle : theme.colors.badgeStar[index]
              }
              iconColor={isLocked ? theme.colors.badgeLockedStar : theme.colors.badgeCircle[index]}
              numberColor={isLocked ? theme.colors.badgeLockedStar : theme.colors.text}
            />
          );
        })}
      </BadgeBox>
    </>
  );
};
