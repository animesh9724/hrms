import { useMemo } from "react";
import { teamMembers, teamCalendarMatrix } from "../../calendar/model/dummyTeamCalendarData";
import { getMonthDays } from "../../calendar/model/calendarUtils";
import { format } from "date-fns";

export function useTeamAttendanceStats(date: Date) {
  // For today
  const todayStr = format(date, "yyyy-MM-dd");
  const total = teamMembers.length;
  let present = 0, leave = 0, wfh = 0, noShow = 0;

  for (const member of teamMembers) {
    const status = teamCalendarMatrix[member.id]?.[todayStr];
    if (status === "office") present++;
    else if (status === "leave") leave++;
    else if (status === "wfh") wfh++;
    else noShow++;
  }

  return {
    total,
    present,
    leave,
    wfh,
    noShow,
  };
}
