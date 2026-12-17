"use client";

import { ColumnDef } from "@tanstack/react-table";
import DataTable from "./DataTable";

export type TimesheetEntry = {
  id: string;
  employeeId: string;
  employeeName: string;
  projectId: string;
  projectName: string;
  date: string;
  hours: number;
  taskDescription: string;
  status: string; // submitted | pending | rejected
};

interface Props {
  data: TimesheetEntry[];
}

export default function TimesheetTable({ data }: Props) {
  const handleView = (row: TimesheetEntry) => {
    alert(
      `Timesheet Details:
Employee: ${row.employeeName}
Project: ${row.projectName}
Date: ${row.date}
Hours: ${row.hours}
Task: ${row.taskDescription}
Status: ${row.status}`
    );
  };

  const columns: ColumnDef<TimesheetEntry>[] = [
    { accessorKey: "employeeName", header: "Employee" },
    { accessorKey: "projectName", header: "Project" },
    { accessorKey: "date", header: "Date" },
    { accessorKey: "hours", header: "Hours" },

    {
      accessorKey: "status",
      header: "Status",
      cell: ({ getValue }) => {
        const s = getValue() as string;

        const color =
          s === "submitted"
            ? "bg-blue-100 text-blue-700"
            : s === "pending"
            ? "bg-yellow-100 text-yellow-700"
            : "bg-red-100 text-red-700";

        return (
          <span className={`px-2 py-1 rounded-md text-xs font-medium ${color}`}>
            {s.charAt(0).toUpperCase() + s.slice(1)}
          </span>
        );
      },
    },

    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const entry = row.original;
        return (
          <button
            onClick={() => handleView(entry)}
            className="px-2 py-1 text-xs border rounded-md bg-slate-100 hover:bg-slate-200"
          >
            View
          </button>
        );
      },
    },
  ];

  return (
    <DataTable
      data={data}
      columns={columns}
      pageSizeOptions={[5, 10, 20]}
    />
  );
}
