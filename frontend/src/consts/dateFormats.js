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
