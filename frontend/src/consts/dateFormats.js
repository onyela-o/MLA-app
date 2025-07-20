import { intervalToDuration } from "date-fns";
import moment from "moment";

const startDateFormat = "MMM D";
const endDateFormat = "MMM D, YYYY";

const formatDate = (date, isEnd = false) => {
  if (!date || !moment(date).isValid()) {
    return null;
  }

  return moment(date).format(isEnd ? endDateFormat : startDateFormat);
};

export const formatDateRange = (start, end) => {
  const startFormatted = formatDate(start, false);
  const endFormatted = formatDate(end, true);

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

export const getReadableDate = () => {
  const now = new Date();
  const readableDate = now.toLocaleString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Europe/London",
  });
  return readableDate.replace(/,/g, ""); // e.g., "20 July 2025 21:15"
};
