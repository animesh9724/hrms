import EnhancedAttendanceTable from "@/components/tables/EmployeeAttendance";
import type { AttendanceRecord, AttendanceStatus } from "@/types/attendance";

interface AttendanceHistoryProps {
  statusFilter: AttendanceStatus | "all";
  onStatusFilterChange: (filter: AttendanceStatus | "all") => void;
  data: AttendanceRecord[];
}

export default function AttendanceHistory({
  statusFilter,
  onStatusFilterChange,
  data,
}: AttendanceHistoryProps) {
  return (
    <div className="lg:col-span-2 space-y-8">
      <div className="bg-white dark:bg-dark-800 rounded-xl shadow-sm border border-dark-200 dark:border-dark-700 p-6 transition-colors duration-200">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
          <h2 className="text-xl font-semibold text-dark-900 dark:text-dark-50">
            Attendance History
          </h2>

          <StatusFilter value={statusFilter} onChange={onStatusFilterChange} />
        </div>

        <EnhancedAttendanceTable data={data} />
      </div>
    </div>
  );
}

// Status Filter Sub-component
function StatusFilter({
  value,
  onChange,
}: {
  value: AttendanceStatus | "all";
  onChange: (value: AttendanceStatus | "all") => void;
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value as AttendanceStatus | "all")}
      className="mt-4 sm:mt-0 border border-dark-300 dark:border-dark-600 rounded-lg px-3 py-2 text-sm bg-white dark:bg-dark-800 text-dark-900 dark:text-dark-50 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
    >
      <option value="all">All Status</option>
      <option value="present">Present</option>
      <option value="absent">Absent</option>
      <option value="wfh">WFH</option>
      <option value="leave">Leave</option>
      <option value="holiday">Holiday</option>
      <option value="weekend">Weekend</option>
    </select>
  );
}
