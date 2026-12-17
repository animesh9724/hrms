// components/tables/DepartmentsTable.tsx
"use client";

import { ColumnDef } from "@tanstack/react-table";
import { useState } from "react";
import DataTable from "./DataTable";
import { Department } from "@/data/departments";
import Link from "next/link";

interface Props {
  data: Department[];
}

export default function DepartmentsTable({ data }: Props) {
  const [tableData, setTableData] = useState<Department[]>(data);

  // ACTION HANDLERS
  const handleView = (department: Department) => {
    alert(
      `Viewing Department:\n\nID: ${department.id}\nName: ${department.name}\nCompany ID: ${department.companyId}\nDesignations: ${department.designations.length}`
    );
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this department?")) {
      setTableData((prev) => prev.filter((dept) => dept.id !== id));
    }
  };

  const columns: ColumnDef<Department>[] = [
    {
      accessorKey: "id",
      header: "Department ID",
      cell: ({ getValue }) => (
        <span className="font-mono text-sm text-primary-600 dark:text-primary-400">
          {getValue() as string}
        </span>
      ),
    },
    {
      accessorKey: "name",
      header: "Department Name",
      cell: ({ getValue }) => (
        <span className="font-semibold text-dark-900 dark:text-dark-50">
          {getValue() as string}
        </span>
      ),
    },
    {
      accessorKey: "companyId",
      header: "Company ID",
      cell: ({ getValue }) => (
        <span className="font-mono text-sm text-dark-600 dark:text-dark-400">
          {getValue() as string}
        </span>
      ),
    },
    {
      accessorKey: "designations",
      header: "Designations",
      cell: ({ row }) => {
        const designations = row.original.designations;
        return (
          <div className="flex flex-wrap gap-1">
            {designations.slice(0, 2).map((designation) => (
              <span
                key={designation.id}
                className="px-2 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-md text-xs font-medium"
              >
                {designation.name}
              </span>
            ))}
            {designations.length > 2 && (
              <span className="px-2 py-1 bg-dark-100 dark:bg-dark-700 text-dark-600 dark:text-dark-400 rounded-md text-xs font-medium">
                +{designations.length - 2} more
              </span>
            )}
          </div>
        );
      },
    },
    {
      accessorKey: "designationsCount",
      header: "Total Designations",
      cell: ({ row }) => (
        <span className="px-2 py-1 bg-dark-100 dark:bg-dark-700 text-dark-700 dark:text-dark-300 rounded-md text-xs font-medium">
          {row.original.designations.length}
        </span>
      ),
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const department = row.original;

        return (
          <div className="flex gap-2">
            <button
              onClick={() => handleView(department)}
              className="px-3 py-1.5 text-xs border border-primary-300 dark:border-primary-700 rounded-md bg-primary-50 dark:bg-primary-900/20 hover:bg-primary-100 dark:hover:bg-primary-800/30 text-primary-700 dark:text-primary-300 transition-colors duration-200"
            >
              View
            </button>

            <Link
              href={`/admin/departments/${department.id}/edit`}
              className="px-3 py-1.5 text-xs border border-dark-300 dark:border-dark-600 rounded-md bg-dark-100 dark:bg-dark-700 hover:bg-dark-200 dark:hover:bg-dark-600 text-dark-700 dark:text-dark-300 transition-colors duration-200 text-center"
            >
              Edit
            </Link>

            <button
              onClick={() => handleDelete(department.id)}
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
              d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
            />
          </svg>
          <h3 className="mt-4 text-lg font-medium text-dark-900 dark:text-dark-50">
            No departments found
          </h3>
          <p className="mt-2 text-sm text-dark-600 dark:text-dark-400">
            Get started by creating your first department.
          </p>
        </div>
      }
    />
  );
}
