from enum import Enum


class ActivityCategory(str, Enum):
    sports = "sport"
    dance = "dance"
    yoga = "yoga"
    pilates = "pilates"
    strength = "strength"
    cycling = "cycling"
    running = "running"


class Weekday(str, Enum):
    monday = "Monday"
    tuesday = "Tuesday"
    wednesday = "Wednesday"
    thursday = "Thursday"
    friday = "Friday"
    saturday = "Saturday"
    sunday = "Sunday"
