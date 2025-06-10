import moment from "moment";

const startDateFormat = "MMM D";
const endDateFormat = "MMM D, YYYY";

export const formatDateRange = (start, end) =>
  `${moment(start).format(startDateFormat)} – ${moment(end).format(
    endDateFormat
  )}`;

export const dateFormats = {
  start: startDateFormat,
  end: endDateFormat,
};
