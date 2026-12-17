import { useState } from "react";

export interface TimesheetRequest {
  id: string;
  employee: string;
  period: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  submittedOn: string;
  totalHours: number;
}

export function usePendingTimesheets() {
  // Dummy data for pending timesheets
  const [timesheets, setTimesheets] = useState<TimesheetRequest[]>([
    {
      id: "TS1",
      employee: "Alice Johnson",
      period: "2026-01-01 to 2026-01-07",
      status: "PENDING",
      submittedOn: "2026-01-08",
      totalHours: 40,
    },
    {
      id: "TS2",
      employee: "Bob Smith",
      period: "2026-01-01 to 2026-01-07",
      status: "PENDING",
      submittedOn: "2026-01-08",
      totalHours: 38,
    },
  ]);

  const approveTimesheet = (id: string) => {
    setTimesheets((prev) => prev.map(ts => ts.id === id ? { ...ts, status: "APPROVED" } : ts));
  };
  const rejectTimesheet = (id: string) => {
    setTimesheets((prev) => prev.map(ts => ts.id === id ? { ...ts, status: "REJECTED" } : ts));
  };

  return { timesheets, approveTimesheet, rejectTimesheet };
}
