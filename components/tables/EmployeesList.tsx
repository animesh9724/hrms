// components/tables/EmployeesTable.tsx
"use client";

import { ColumnDef } from "@tanstack/react-table";
import { useState } from "react";
import DataTable from "./DataTable";
import { Employee } from "data/employees";
import Link from "next/link";

interface Props {
  data: Employee[];
}

export default function EmployeesTable({ data }: Props) {
  const [tableData, setTableData] = useState<Employee[]>(data);

  // ACTION HANDLERS
  const handleView = (employee: Employee) => {
    alert(
      `Viewing Employee:\n\nID: ${employee.id}\nName: ${employee.name}\nRole: ${employee.role}\nEmail: ${employee.email}\nDepartment: ${employee.departmentId}`
    );
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this employee?")) {
      setTableData((prev) => prev.filter((emp) => emp.id !== id));
    }
  };

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case "available":
        return "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300";
      case "wfh":
        return "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300";
      case "on-leave":
        return "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300";
      case "unavailable":
        return "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300";
      default:
        return "bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-300";
    }
  };

  const columns: ColumnDef<Employee>[] = [
    {
      accessorKey: "id",
      header: "Employee ID",
      cell: ({ getValue }) => (
        <span className="font-mono text-sm text-primary-600 dark:text-primary-400">
          {getValue() as string}
        </span>
      ),
    },
    {
      accessorKey: "name",
      header: "Employee Name",
      cell: ({ getValue }) => (
        <span className="font-semibold text-dark-900 dark:text-dark-50">
          {getValue() as string}
        </span>
      ),
    },
    {
      accessorKey: "email",
      header: "Email",
      cell: ({ getValue }) => (
        <span className="text-dark-700 dark:text-dark-300">
          {getValue() as string}
        </span>
      ),
    },
    {
      accessorKey: "role",
      header: "Role",
      cell: ({ getValue }) => (
        <span className="text-dark-600 dark:text-dark-400">
          {getValue() as string}
        </span>
      ),
    },
    {
      accessorKey: "departmentId",
      header: "Department",
      cell: ({ getValue }) => (
        <span className="font-mono text-sm text-dark-600 dark:text-dark-400">
          {getValue() as string}
        </span>
      ),
    },
    {
      accessorKey: "availability",
      header: "Status",
      cell: ({ getValue }) => {
        const availability = getValue() as string;
        const colorClass = getAvailabilityColor(availability);
        return (
          <span
            className={`px-2 py-1 rounded-md text-xs font-medium capitalize ${colorClass}`}
          >
            {availability.replace("-", " ")}
          </span>
        );
      },
    },
    {
      accessorKey: "currentProject",
      header: "Project",
      cell: ({ getValue }) => (
        <span className="font-mono text-sm text-dark-600 dark:text-dark-400">
          {getValue() as string}
        </span>
      ),
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const employee = row.original;

        return (
          <div className="flex gap-2">
            <button
              onClick={() => handleView(employee)}
              className="px-3 py-1.5 text-xs border border-primary-300 dark:border-primary-700 rounded-md bg-primary-50 dark:bg-primary-900/20 hover:bg-primary-100 dark:hover:bg-primary-800/30 text-primary-700 dark:text-primary-300 transition-colors duration-200"
            >
              View
            </button>

            <Link
              href={`/admin/employees/${employee.id}/edit`}
              className="px-3 py-1.5 text-xs border border-dark-300 dark:border-dark-600 rounded-md bg-dark-100 dark:bg-dark-700 hover:bg-dark-200 dark:hover:bg-dark-600 text-dark-700 dark:text-dark-300 transition-colors duration-200 text-center"
            >
              Edit
            </Link>

            <button
              onClick={() => handleDelete(employee.id)}
              className="px-3 py-1.5 text-xs border border-red-300 dark:border-red-700 rounded-md bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-800/30 text-red-700 dark:text-red-300 transition-colors duration-200"
            >
              Delete
            </button>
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
      initialPageSize={10}
      emptyState={
        <div className="text-center py-12">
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
              d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"
            />
          </svg>
          <h3 className="mt-4 text-lg font-medium text-dark-900 dark:text-dark-50">
            No employees found
          </h3>
          <p className="mt-2 text-sm text-dark-600 dark:text-dark-400">
            Get started by adding your first employee.
          </p>
        </div>
      }
    />
  );
}
