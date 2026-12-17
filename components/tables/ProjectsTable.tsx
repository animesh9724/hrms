"use client";

import { ColumnDef } from "@tanstack/react-table";
import DataTable from "./DataTable";

type Project = {
  id: string;
  name: string;
  client: string;
  startDate: string;
  endDate: string;
  status: string;
  priority: string;
  progress: number;
};

interface Props {
  data: Project[];
}

export default function ProjectsTable({ data }: Props) {
  const columns: ColumnDef<Project>[] = [
    { accessorKey: "name", header: "Project Name" },
    { accessorKey: "client", header: "Client" },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ getValue }) => {
        const status = getValue() as string;
        const color =
          status === "completed"
            ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300"
            : status === "ongoing"
            ? "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300"
            : "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300";
        const label =
          status === "completed"
            ? "Completed"
            : status === "ongoing"
            ? "Ongoing"
            : "Delayed";
        return (
          <span className={`px-2 py-1 text-xs font-medium rounded-md ${color}`}>
            {label}
          </span>
        );
      },
    },
    {
      accessorKey: "priority",
      header: "Priority",
      cell: ({ getValue }) => {
        const priority = getValue() as string;
        const color =
          priority === "high"
            ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300"
            : priority === "medium"
            ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300"
            : "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300";
        return (
          <span className={`px-2 py-1 text-xs font-medium rounded-md ${color}`}>
            {priority.toUpperCase()}
          </span>
        );
      },
    },
    {
      accessorKey: "progress",
      header: "Progress",
      cell: ({ getValue }) => {
        const value = getValue() as number;
        return (
          <div className="w-full">
            <div className="w-full bg-dark-200 dark:bg-dark-600 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all duration-300 ${
                  value < 50
                    ? "bg-red-400 dark:bg-red-500"
                    : value < 80
                    ? "bg-yellow-400 dark:bg-yellow-500"
                    : "bg-green-500 dark:bg-green-400"
                }`}
                style={{ width: `${value}%` }}
              ></div>
            </div>
            <p className="text-xs text-dark-600 dark:text-dark-400 mt-1">
              {value}%
            </p>
          </div>
        );
      },
    },
  ];

  return (
    <DataTable data={data} columns={columns} pageSizeOptions={[5, 10, 20]} />
  );
}