import { useState, useEffect } from "react";

export interface TeamCalendarEvent {
  date: string;
  type: "leave" | "wfh" | "available";
  member: string;
  description: string;
}

export function useTeamCalendar() {
  // Dummy events
  const [events, setEvents] = useState<TeamCalendarEvent[]>([
    { date: "2026-02-01", type: "leave", member: "Alice", description: "Annual Leave" },
    { date: "2026-02-02", type: "wfh", member: "Bob", description: "WFH" },
    { date: "2026-02-03", type: "available", member: "Charlie", description: "Available" },
    { date: "2026-02-04", type: "leave", member: "Diana", description: "Sick Leave" },
    { date: "2026-02-05", type: "wfh", member: "Eve", description: "WFH - Personal" },
  ]);

  // In real app, fetch from service here
  useEffect(() => {
    // setEvents(fetchTeamCalendar());
  }, []);

  return { events };
}
