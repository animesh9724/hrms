"use client";

import { ColumnDef } from "@tanstack/react-table";
import { useState } from "react";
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

export default function LeavesTable({ data }: Props) {
  const [tableData, setTableData] = useState<LeaveApplication[]>(data);

  // ACTION HANDLERS
  const handleApprove = (id: string) => {
    setTableData((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: "approved" } : item
      )
    );
  };

  const handleReject = (id: string) => {
    setTableData((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: "rejected" } : item
      )
    );
  };

  const handleView = (row: LeaveApplication) => {
    alert(
      `Viewing Leave Request:\n\nEmployee: ${row.employeeName}\nType: ${row.leaveType}\nFrom: ${row.fromDate}\nTo: ${row.toDate}\nReason: ${row.reason}`
    );
  };

  const columns: ColumnDef<LeaveApplication>[] = [
    { accessorKey: "employeeName", header: "Employee Name" },
    { accessorKey: "leaveType", header: "Leave Type" },
    { accessorKey: "fromDate", header: "From" },
    { accessorKey: "toDate", header: "To" },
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
              className="px-2 py-1 text-xs border border-dark-300 dark:border-dark-600 rounded-md bg-dark-100 dark:bg-dark-700 hover:bg-dark-200 dark:hover:bg-dark-600 text-dark-700 dark:text-dark-300 transition-colors"
            >
              View
            </button>

            {leave.status === "pending" && (
              <>
                <button
                  onClick={() => handleApprove(leave.id)}
                  className="px-2 py-1 text-xs border border-green-300 dark:border-green-700 rounded-md bg-green-100 dark:bg-green-900/30 hover:bg-green-200 dark:hover:bg-green-800/50 text-green-700 dark:text-green-300 transition-colors"
                >
                  Approve
                </button>

                <button
                  onClick={() => handleReject(leave.id)}
                  className="px-2 py-1 text-xs border border-red-300 dark:border-red-700 rounded-md bg-red-100 dark:bg-red-900/30 hover:bg-red-200 dark:hover:bg-red-800/50 text-red-700 dark:text-red-300 transition-colors"
                >
                  Reject
                </button>
              </>
            )}
          </div>
        );
      },
    },
  ];

  return (
    <DataTable
      data={tableData}
      columns={columns}
      pageSizeOptions={[5, 10, 20]}
    />
  );
}