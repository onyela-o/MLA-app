from enum import Enum


class ActivityCategory(str, Enum):
    sports = "Sport"
    dance = "Dance"
    yoga = "Yoga"
    pilates = "Pilates"
    strength = "Strength"
    cycling = "Cycling"
    running = "Running"


class Weekday(str, Enum):
    monday = "Monday"
    tuesday = "Tuesday"
    wednesday = "Wednesday"
    thursday = "Thursday"
    friday = "Friday"
    saturday = "Saturday"
    sunday = "Sunday"
