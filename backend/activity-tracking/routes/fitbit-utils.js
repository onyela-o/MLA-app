const { startOfToday, subDays, format } = require("date-fns");

const getAfterDate = () => {
  const today = startOfToday();
  const yesterday = subDays(today, 1);
  const sevenDaysBeforeYesterday = subDays(yesterday, 7);
  return format(sevenDaysBeforeYesterday, "yyyy-MM-dd");
};

const getLast7DaysRange = () => {
  const today = startOfToday();
  const startDate = subDays(today, 6); // today + 6 previous days = 7 days

  return {
    startDate: format(startDate, "yyyy-MM-dd"),
    endDate: format(today, "yyyy-MM-dd"),
  };
};

const parseGoalsData = (data) => {
  if (!data || Object.keys(data).length === 0) return null;
  return {
    activeMinutes: data.activeMinutes || null,
    floors: data.floors || null,
    steps: data.steps || null,
  };
};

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

const calculateTotal = (data) => {
  if (!data || data.length === 0) return null;

  return data.reduce((sum, entry) => sum + Number(entry.value), 0);
};

const summariseWeeklyActivity = (activityData) => {
  const { steps, floors, activeMinutes } = activityData;
  const weeklySteps = calculateTotal(steps);
  const weeklyFloors = calculateTotal(floors);
  const weeklyActiveMinutes = calculateTotal(activeMinutes);
  return {
    steps: weeklySteps,
    floors: weeklyFloors,
    activeMinutes: weeklyActiveMinutes,
  };
};

module.exports = {
  getAfterDate,
  getLast7DaysRange,
  parseGoalsData,
  calculateTotal,
  summariseDailyActivity,
  summariseWeeklyActivity,
};
