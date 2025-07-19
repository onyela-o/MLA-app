import { useState } from "react";
import moment from "moment";

export const useJournalDateRange = () => {
  const [startDate, setStartDate] = useState(moment().startOf("isoWeek").toDate());
  const [endDate, setEndDate] = useState(moment().endOf("isoWeek").toDate());

  const goToPreviousWeek = () => {
    setStartDate(moment(startDate).subtract(1, "weeks").startOf("isoWeek").toDate());
    setEndDate(moment(endDate).subtract(1, "weeks").endOf("isoWeek").toDate());
  };

  const goToNextWeek = () => {
    setStartDate(moment(startDate).add(1, "weeks").startOf("isoWeek").toDate());
    setEndDate(moment(endDate).add(1, "weeks").endOf("isoWeek").toDate());
  };

  return {
    startDate,
    endDate,
    goToPreviousWeek,
    goToNextWeek,
  };
};
