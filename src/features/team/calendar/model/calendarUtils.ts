import { addMonths, subMonths, startOfMonth, endOfMonth, eachDayOfInterval, format } from "date-fns";

export function getMonthDays(year: number, month: number) {
  const start = startOfMonth(new Date(year, month, 1));
  const end = endOfMonth(start);
  return eachDayOfInterval({ start, end }).map((date) => format(date, "yyyy-MM-dd"));
}

export function getPrevMonth(year: number, month: number) {
  const prev = subMonths(new Date(year, month, 1), 1);
  return { year: prev.getFullYear(), month: prev.getMonth() };
}

export function getNextMonth(year: number, month: number) {
  const next = addMonths(new Date(year, month, 1), 1);
  return { year: next.getFullYear(), month: next.getMonth() };
}
