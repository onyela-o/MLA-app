import { intervalToDuration } from "date-fns";
import moment from "moment";

const startDateFormat = "MMM D";
const endDateFormat = "MMM D, YYYY";

const formatDate = (date) => {
  if (!date || !moment(date).isValid()) {
    return null;
  }

  return moment(date).format(startDateFormat);
};

export const formatDateRange = (start, end) => {
  const startFormatted = formatDate(start);
  const endFormatted = formatDate(end);

  if (!startFormatted || !endFormatted) {
    return null;
  }

  return `${startFormatted} - ${endFormatted}`;
};

export const dateFormats = {
  start: startDateFormat,
  end: endDateFormat,
};

// Helper to format duration from milliseconds to hours and minutes
export const formatDurationFromMs = (ms) => {
  const roundedMs = Math.round(ms / 60000) * 60000; // round to nearest minute
  const { hours, minutes } = intervalToDuration({ start: 0, end: roundedMs });
  return `${hours}h ${minutes}m`;
};
