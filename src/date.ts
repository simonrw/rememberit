import moment from "moment";
import { Moment } from "moment";

export const newDate = (): Moment => {
  return moment();
};

export const formatDay = (date: Moment): string => {
  const day = date.isSame(moment(), "year")
    ? "dddd D MMMM"
    : "dddd D MMMM YYYY";

  return date.calendar({
    sameDay: "[Today]",
    nextDay: "[Tomorrow]",
    lastDay: "[Yesterday]",
    nextWeek: day,
    lastWeek: day,
    sameElse: day,
  });
};

export const formatTime = (date: Moment): string => {
  return date.format("LT");
};
