const { format } = require("date-fns");

const getTodayActivityValue = (data) => {
  const todayStr = format(new Date(), "yyyy-MM-dd");
  const item = data.find((entry) => entry.dateTime === todayStr);
  if (!item) return null; // not found → null
  const value = Number(item.value);
  return isNaN(value) ? null : value; // if value is 0 or any number, return it as is
};

const summariseDailyActivity = (steps, floors, activeMinutes) => {
  return {
    steps: getTodayActivityValue(steps),
    floors: getTodayActivityValue(floors),
    activeMinutes: getTodayActivityValue(activeMinutes),
  };
};

const calculateAverages = (weeklyData) => {
  if (!weeklyData || weeklyData.length === 0) return null;
  const total = weeklyData?.reduce((total, day) => {
    total += day.value;
    return total;
  }, 0);
  return Math.round(total / weeklyData.length);
};

const summariseWeeklyActivity = (activityData) => {
  const { steps, floors, activeMinutes } = activityData;
  const weeklySteps = calculateAverages(steps);
  const weeklyFloors = calculateAverages(floors);
  const weeklyActiveMinutes = calculateAverages(activeMinutes);
  return {
    steps: weeklySteps,
    floors: weeklyFloors,
    activeMinutes: weeklyActiveMinutes,
  };
};

module.exports = {
  summariseDailyActivity,
  summariseWeeklyActivity,
};
