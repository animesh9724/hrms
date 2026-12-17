"use client";

import { ColumnDef } from "@tanstack/react-table";
import DataTable from "./DataTable";

export type LeaveApplication = {
  id: string;
  employeeId: string;
  employeeName: string;
  leaveType: string;
  fromDate: string;
  toDate: string;
  status: string;
  reason: string;
  appliedOn: string;
};

interface Props {
  data: LeaveApplication[];
}

export default function EmployeeLeaveTable({ data }: Props) {
  // ACTION HANDLERS
  const handleView = (row: LeaveApplication) => {
    alert(
      `Viewing Leave Request:\n\nEmployee: ${row.employeeName}\nType: ${row.leaveType}\nFrom: ${row.fromDate}\nTo: ${row.toDate}\nReason: ${row.reason}`
    );
  };

  const columns: ColumnDef<LeaveApplication>[] = [
    {
      accessorKey: "employeeName",
      header: "Employee",
      cell: ({ getValue }) => (
        <span className="font-medium text-dark-900 dark:text-dark-50">
          {getValue() as string}
        </span>
      ),
    },
    {
      accessorKey: "leaveType",
      header: "Leave Type",
      cell: ({ getValue }) => (
        <span className="text-dark-700 dark:text-dark-300">
          {getValue() as string}
        </span>
      ),
    },
    {
      accessorKey: "fromDate",
      header: "From",
      cell: ({ getValue }) => (
        <span className="text-dark-600 dark:text-dark-400">
          {getValue() as string}
        </span>
      ),
    },
    {
      accessorKey: "toDate",
      header: "To",
      cell: ({ getValue }) => (
        <span className="text-dark-600 dark:text-dark-400">
          {getValue() as string}
        </span>
      ),
    },
    {
      accessorKey: "appliedOn",
      header: "Applied On",
      cell: ({ getValue }) => (
        <span className="text-dark-600 dark:text-dark-400">
          {getValue() as string}
        </span>
      ),
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ getValue }) => {
        const status = getValue() as string;

        const color =
          status === "approved"
            ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300"
            : status === "pending"
            ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300"
            : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300";

        return (
          <span className={`px-2 py-1 rounded-md text-xs font-medium ${color}`}>
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </span>
        );
      },
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const leave = row.original;

        return (
          <div className="flex gap-2">
            <button
              onClick={() => handleView(leave)}
              className="px-2 py-1 text-xs border border-dark-300 dark:border-dark-600 rounded-md bg-dark-100 dark:bg-dark-700 hover:bg-dark-200 dark:hover:bg-dark-600 text-dark-700 dark:text-dark-300 transition-colors duration-200"
            >
              View
            </button>
          </div>
        );
      },
    },
  ];

  return (
    <DataTable
      data={data}
      columns={columns}
      pageSizeOptions={[5, 10, 20]}
      containerClassName="bg-white dark:bg-dark-800 rounded-xl shadow-sm border border-dark-200 dark:border-dark-700"
      headRowClassName="bg-dark-50 dark:bg-dark-700 border-b border-dark-200 dark:border-dark-600"
      headCellClassName="px-6 py-4 text-xs font-semibold text-dark-600 dark:text-dark-400 uppercase tracking-wider"
      bodyCellClassName="px-6 py-4"
      paginationClassName="px-6 py-4 border-t border-dark-200 dark:border-dark-600 bg-dark-50 dark:bg-dark-700"
    />
  );
}
