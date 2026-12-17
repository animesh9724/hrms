"use client";

import { ColumnDef } from "@tanstack/react-table";
import DataTable from "./DataTable";

type TeamMember = {
  id: string;
  name: string;
  role: string;
  email: string;
  project: string;
  availability: string;
};

interface Props {
  data: TeamMember[];
}

export default function TeamTable({ data }: Props) {
  const columns: ColumnDef<TeamMember>[] = [
    { accessorKey: "name", header: "Name" },
    { accessorKey: "role", header: "Role" },
    { accessorKey: "email", header: "Email" },
    { accessorKey: "project", header: "Project" },
    {
      accessorKey: "availability",
      header: "Availability",
      cell: ({ getValue }) => {
        const status = getValue() as string;
        const color =
          status === "available"
            ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300"
            : status === "wfh"
            ? "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300"
            : "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300";
        const label =
          status === "available"
            ? "Available"
            : status === "wfh"
            ? "Work From Home"
            : "On Leave";
        return (
          <span className={`px-2 py-1 text-xs font-medium rounded-md ${color}`}>
            {label}
          </span>
        );
      },
    },
  ];

  return (
    <DataTable data={data} columns={columns} pageSizeOptions={[5, 10, 20]} />
  );
}
