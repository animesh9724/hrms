"use client";

import { ColumnDef } from "@tanstack/react-table";
import type { AttendanceRecordWithDetails } from "@/services/attendance.service";
import DataTable from "./DataTable";

interface Props {
  data: AttendanceRecordWithDetails[];
}

export default function AttendanceTable({ data }: Props) {
  const statusConfig: Record<
    string,
    { color: string; darkColor: string; icon: string }
  > = {
    present: {
      color: "bg-green-50 text-green-700 border-green-200",
      darkColor:
        "dark:bg-green-900/30 dark:text-green-300 dark:border-green-800",
      icon: "✅",
    },
    absent: {
      color: "bg-red-50 text-red-700 border-red-200",
      darkColor: "dark:bg-red-900/30 dark:text-red-300 dark:border-red-800",
      icon: "❌",
    },
    leave: {
      color: "bg-yellow-50 text-yellow-700 border-yellow-200",
      darkColor:
        "dark:bg-yellow-900/30 dark:text-yellow-300 dark:border-yellow-800",
      icon: "📝",
    },
    weekend: {
      color: "bg-gray-50 text-gray-700 border-gray-200",
      darkColor: "dark:bg-dark-700 dark:text-dark-300 dark:border-dark-600",
      icon: "🏖️",
    },
    holiday: {
      color: "bg-purple-50 text-purple-700 border-purple-200",
      darkColor:
        "dark:bg-purple-900/30 dark:text-purple-300 dark:border-purple-800",
      icon: "🎉",
    },
    wfh: {
      color: "bg-blue-50 text-blue-700 border-blue-200",
      darkColor: "dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800",
      icon: "🏠",
    },
  };

  const columns: ColumnDef<AttendanceRecordWithDetails>[] = [
    {
      accessorKey: "date",
      header: "Date",
      cell: ({ getValue }) => {
        const date = getValue() as string;
        return (
          <div className="flex flex-col">
            <span className="font-medium text-dark-900 dark:text-dark-50">
              {new Date(date).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </span>
            <span className="text-xs text-dark-500 dark:text-dark-400">
              {new Date(date).toLocaleDateString("en-US", { weekday: "short" })}
            </span>
          </div>
        );
      },
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ getValue }) => {
        const status = getValue() as keyof typeof statusConfig;
        const config = statusConfig[status] || statusConfig.present;

        return (
          <div
            className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg border text-sm font-medium transition-colors ${config.color} ${config.darkColor}`}
          >
            <span>{config.icon}</span>
            <span>{status.charAt(0).toUpperCase() + status.slice(1)}</span>
          </div>
        );
      },
    },
    {
      accessorKey: "checkIn",
      header: "Check-In",
      cell: ({ getValue }) => {
        const checkIn = getValue() as string | undefined;
        return (
          <span
            className={`font-medium ${
              checkIn
                ? "text-dark-900 dark:text-dark-50"
                : "text-dark-400 dark:text-dark-500"
            }`}
          >
            {checkIn || "--:--"}
          </span>
        );
      },
    },
    {
      accessorKey: "checkOut",
      header: "Check-Out",
      cell: ({ getValue }) => {
        const checkOut = getValue() as string | undefined;
        return (
          <span
            className={`font-medium ${
              checkOut
                ? "text-dark-900 dark:text-dark-50"
                : "text-dark-400 dark:text-dark-500"
            }`}
          >
            {checkOut || "--:--"}
          </span>
        );
      },
    },
    {
      accessorKey: "totalHours",
      header: "Total Hours",
      cell: ({ getValue, row }) => {
        const totalHours = getValue() as number | undefined;
        const status = row.original.status;

        if (
          status === "weekend" ||
          status === "holiday" ||
          status === "leave" ||
          status === "absent"
        ) {
          return <span className="text-dark-400 dark:text-dark-500">--</span>;
        }

        if (!totalHours) {
          return <span className="text-dark-400 dark:text-dark-500">--</span>;
        }

        return (
          <span
            className={`font-semibold ${
              totalHours >= 8
                ? "text-green-600 dark:text-green-400"
                : totalHours > 0
                ? "text-orange-600 dark:text-orange-400"
                : "text-dark-400 dark:text-dark-500"
            }`}
          >
            {totalHours.toFixed(1)}h
          </span>
        );
      },
    },
  ];

  return (
    <DataTable
      data={data}
      columns={columns}
      pageSizeOptions={[10, 20, 30, 50]}
      containerClassName="bg-white dark:bg-dark-800 rounded-xl shadow-sm border border-dark-200 dark:border-dark-700 overflow-hidden transition-colors duration-200"
      headRowClassName="bg-dark-50 dark:bg-dark-700 border-b border-dark-200 dark:border-dark-600"
      headCellClassName="px-6 py-4 text-xs font-semibold text-dark-600 dark:text-dark-400 uppercase tracking-wider cursor-pointer hover:bg-dark-100 dark:hover:bg-dark-600 transition-colors"
      bodyCellClassName="px-6 py-4 whitespace-nowrap"
      paginationClassName="px-6 py-4 border-t border-dark-200 dark:border-dark-600 bg-dark-50 dark:bg-dark-700 transition-colors duration-200"
      emptyState={
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-dark-100 dark:bg-dark-700 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-8 h-8 text-dark-400 dark:text-dark-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <p className="text-dark-500 dark:text-dark-400 text-lg">
            No attendance records found
          </p>
          <p className="text-dark-400 dark:text-dark-500 text-sm mt-1">
            Your attendance history will appear here
          </p>
        </div>
      }
    />
  );
}
