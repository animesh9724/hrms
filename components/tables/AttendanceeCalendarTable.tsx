"use client";

import { EmployeeAttendanceView } from "@/types/new-attendance";

interface AttendanceCalendarTableProps {
  data: EmployeeAttendanceView[];
  month: string;
  year: string;
}

export default function AttendanceCalendarTable({
  data,
  month,
  year,
}: AttendanceCalendarTableProps) {
  // Get all dates for the selected month
  const getDatesInMonth = () => {
    const yearNum = parseInt(year);
    const monthNum = parseInt(month) - 1;
    const daysInMonth = new Date(yearNum, monthNum + 1, 0).getDate();

    return Array.from({ length: daysInMonth }, (_, i) => {
      const date = new Date(yearNum, monthNum, i + 1);
      return {
        date: date.toISOString().split("T")[0],
        day: i + 1,
        dayOfWeek: date.getDay(), // 0 = Sunday, 1 = Monday, etc.
        isWeekend: date.getDay() === 0 || date.getDay() === 6,
      };
    });
  };

  const dates = getDatesInMonth();

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "present":
        return (
          <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
            <svg
              className="w-3 h-3 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={3}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
        );
      case "absent":
        return (
          <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
            <svg
              className="w-3 h-3 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={3}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </div>
        );
      case "wfh":
        return (
          <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
            <span className="text-xs text-white font-bold">W</span>
          </div>
        );
      case "leave":
        return (
          <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
            <span className="text-xs text-white font-bold">L</span>
          </div>
        );
      case "holiday":
        return (
          <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
            <span className="text-xs text-white font-bold">H</span>
          </div>
        );
      case "weekend":
        return (
          <div className="w-6 h-6 bg-gray-400 rounded-full flex items-center justify-center">
            <span className="text-xs text-white font-bold">W</span>
          </div>
        );
      default:
        return (
          <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center">
            <span className="text-xs text-gray-600 font-bold">?</span>
          </div>
        );
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "present":
        return "text-green-600";
      case "absent":
        return "text-red-600";
      case "wfh":
        return "text-blue-600";
      case "leave":
        return "text-yellow-600";
      case "holiday":
        return "text-purple-600";
      case "weekend":
        return "text-gray-500";
      default:
        return "text-gray-400";
    }
  };

  if (data.length === 0) {
    return (
      <div className="bg-white dark:bg-dark-800 rounded-xl shadow-sm border border-dark-200 dark:border-dark-700 p-8 text-center">
        <svg
          className="w-12 h-12 mx-auto text-dark-400 dark:text-dark-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
          />
        </svg>
        <h3 className="mt-4 text-lg font-medium text-dark-900 dark:text-dark-50">
          No attendance records found
        </h3>
        <p className="mt-2 text-sm text-dark-600 dark:text-dark-400">
          Try adjusting your filters to see attendance data.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-dark-800 rounded-xl shadow-sm border border-dark-200 dark:border-dark-700 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-dark-50 dark:bg-dark-700">
            <tr>
              <th className="px-4 py-3 text-left font-semibold text-dark-900 dark:text-dark-50 border-r border-dark-200 dark:border-dark-600 min-w-[200px] sticky left-0 bg-dark-50 dark:bg-dark-700 z-10">
                Employee / Date
              </th>
              {dates.map((dateObj) => (
                <th
                  key={dateObj.date}
                  className={`px-2 py-3 text-center font-semibold text-dark-900 dark:text-dark-50 border-r border-dark-200 dark:border-dark-600 min-w-[60px] ${
                    dateObj.isWeekend ? "bg-red-50 dark:bg-red-900/20" : ""
                  }`}
                >
                  <div className="flex flex-col items-center">
                    <span className="text-xs font-normal text-dark-600 dark:text-dark-400">
                      {
                        ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][
                          dateObj.dayOfWeek
                        ]
                      }
                    </span>
                    <span className="text-sm font-medium">{dateObj.day}</span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-dark-200 dark:divide-dark-600">
            {data.map((employee) => (
              <tr
                key={employee.employeeId}
                className="hover:bg-dark-50 dark:hover:bg-dark-700/50 transition-colors"
              >
                <td className="px-4 py-3 border-r border-dark-200 dark:border-dark-600 sticky left-0 bg-white dark:bg-dark-800 z-10 min-w-[200px]">
                  <div>
                    <div className="font-medium text-dark-900 dark:text-dark-50">
                      {employee.employeeName}
                    </div>
                    <div className="text-xs text-dark-600 dark:text-dark-400 mt-1">
                      {employee.departmentName} • {employee.employeeId}
                    </div>
                  </div>
                </td>
                {dates.map((dateObj) => {
                  const status = employee.attendance[dateObj.date] || "absent";
                  return (
                    <td
                      key={`${employee.employeeId}-${dateObj.date}`}
                      className={`px-2 py-3 text-center border-r border-dark-200 dark:border-dark-600 ${
                        dateObj.isWeekend ? "bg-red-50 dark:bg-red-900/20" : ""
                      }`}
                    >
                      <div
                        className="flex justify-center"
                        title={`${
                          status.charAt(0).toUpperCase() + status.slice(1)
                        } - ${dateObj.date}`}
                      >
                        {getStatusIcon(status)}
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Legend */}
      <div className="px-6 py-4 border-t border-dark-200 dark:border-dark-600 bg-dark-50 dark:bg-dark-700">
        <div className="flex flex-wrap items-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            {getStatusIcon("present")}
            <span className="text-dark-700 dark:text-dark-300">Present</span>
          </div>
          <div className="flex items-center gap-2">
            {getStatusIcon("absent")}
            <span className="text-dark-700 dark:text-dark-300">Absent</span>
          </div>
          <div className="flex items-center gap-2">
            {getStatusIcon("wfh")}
            <span className="text-dark-700 dark:text-dark-300">
              Work From Home
            </span>
          </div>
          <div className="flex items-center gap-2">
            {getStatusIcon("leave")}
            <span className="text-dark-700 dark:text-dark-300">Leave</span>
          </div>
          <div className="flex items-center gap-2">
            {getStatusIcon("holiday")}
            <span className="text-dark-700 dark:text-dark-300">Holiday</span>
          </div>
          <div className="flex items-center gap-2">
            {getStatusIcon("weekend")}
            <span className="text-dark-700 dark:text-dark-300">Weekend</span>
          </div>
        </div>
      </div>
    </div>
  );
}
