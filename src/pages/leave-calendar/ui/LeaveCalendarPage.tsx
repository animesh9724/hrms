"use client";

import { useEffect, useState } from "react";
import PageHeader from "@/pages/dashboard-employee/ui/components/PageHeader";
import { TeamCalendar } from "@/features/team/calendar";
import { getPreferredRole } from "@/features/role-switcher";

type CalendarViewerRole = "admin" | "hr" | "supervisor" | "employee";

function normalizeCalendarRole(role: string | null): CalendarViewerRole {
  switch (role?.toLowerCase()) {
    case "hr":
    case "human_resources":
      return "hr";
    case "supervisor":
    case "manager":
    case "team_lead":
      return "supervisor";
    case "employee":
    case "user":
      return "employee";
    case "admin":
    case "administrator":
    default:
      return "admin";
  }
}

export function LeaveCalendarPage() {
  const [viewerRole, setViewerRole] = useState<CalendarViewerRole>("admin");

  useEffect(() => {
    setViewerRole(normalizeCalendarRole(getPreferredRole("1")));
  }, []);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Team Calendar"
        subtitle="View your team's attendance, leave, and WFH status across the month."
      />
      <TeamCalendar viewerRole={viewerRole} />
    </div>
  );
}
