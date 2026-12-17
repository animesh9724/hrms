import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import type { AttendanceMap, AttendanceStatus } from "@/types/attendance";

const statusColors: Record<AttendanceStatus, string> = {
  present: "#22c55e",
  wfh: "#3b82f6",
  leave: "#f97316",
  absent: "#ef4444",
  weekend: "#9ca3af",
  holiday: "#a855f7",
};

export default function AttendanceCalendar({
  attendance,
}: {
  attendance: AttendanceMap;
}) {
  const events = Object.keys(attendance).map((date) => {
    const type = attendance[date] as AttendanceStatus;
    const color = statusColors[type];

    return {
      title: type.toUpperCase(),
      date,
      color,
      display: "background",
      textColor: "#ffffff",
    };
  });

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">
        Attendance Calendar
      </h2>

      <FullCalendar
        plugins={[dayGridPlugin]}
        initialView="dayGridMonth"
        events={events}
        height="auto"
        headerToolbar={{
          left: "prev,next today",
          center: "title",
          right: "",
        }}
      />

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-4 mt-6 text-sm">
        <Legend color="#22c55e" label="Present" />
        <Legend color="#3b82f6" label="Work From Home" />
        <Legend color="#f97316" label="Leave" />
        <Legend color="#ef4444" label="Absent" />
        <Legend color="#9ca3af" label="Weekend" />
        <Legend color="#a855f7" label="Holiday" />
      </div>
    </div>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="w-3 h-3 rounded" style={{ backgroundColor: color }} />
      <span className="text-gray-600">{label}</span>
    </div>
  );
}
