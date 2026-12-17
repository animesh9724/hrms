// components/tables/CompaniesTable.tsx
"use client";

import { ColumnDef } from "@tanstack/react-table";
import { useState } from "react";
import DataTable from "./DataTable";
import { Company } from "@/types/company";
import Link from "next/link";

interface Props {
  data: Company[];
}

export default function CompaniesTable({ data }: Props) {
  const [tableData, setTableData] = useState<Company[]>(data);

  // ACTION HANDLERS
  const handleView = (company: Company) => {
    alert(
      `Viewing Company:\n\nID: ${company.id}\nName: ${company.name}\nEmail: ${company.email}\nStatus: ${company.status}`
    );
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this company?")) {
      setTableData((prev) => prev.filter((company) => company.id !== id));
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300";
      case "inactive":
        return "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300";
      case "suspended":
        return "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300";
      default:
        return "bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-300";
    }
  };

  const getSubscriptionBadge = (subscription: string) => {
    switch (subscription) {
      case "enterprise":
        return "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300";
      case "premium":
        return "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300";
      case "basic":
        return "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300";
      case "free":
        return "bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-300";
      default:
        return "bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-300";
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const columns: ColumnDef<Company>[] = [
    {
      accessorKey: "id",
      header: "Company ID",
      cell: ({ getValue }) => (
        <span className="font-mono text-sm text-primary-600 dark:text-primary-400">
          {getValue() as string}
        </span>
      ),
    },
    {
      accessorKey: "name",
      header: "Company Name",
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
      accessorKey: "industry",
      header: "Industry",
      cell: ({ getValue }) => (
        <span className="text-dark-600 dark:text-dark-400">
          {getValue() as string}
        </span>
      ),
    },
    {
      accessorKey: "size",
      header: "Size",
      cell: ({ getValue }) => (
        <span className="text-dark-600 dark:text-dark-400">
          {getValue() as string} employees
        </span>
      ),
    },
    {
      accessorKey: "subscription",
      header: "Subscription",
      cell: ({ row }) => (
        <span
          className={`px-2 py-1 rounded-md text-xs font-medium capitalize ${getSubscriptionBadge(
            row.original.subscription
          )}`}
        >
          {row.original.subscription}
        </span>
      ),
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => (
        <span
          className={`px-2 py-1 rounded-md text-xs font-medium capitalize ${getStatusBadge(
            row.original.status
          )}`}
        >
          {row.original.status}
        </span>
      ),
    },
    {
      accessorKey: "joinedDate",
      header: "Joined Date",
      cell: ({ getValue }) => (
        <span className="text-dark-600 dark:text-dark-400">
          {formatDate(getValue() as string)}
        </span>
      ),
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const company = row.original;

        return (
          <div className="flex gap-2">
            <button
              onClick={() => handleView(company)}
              className="px-3 py-1.5 text-xs border border-primary-300 dark:border-primary-700 rounded-md bg-primary-50 dark:bg-primary-900/20 hover:bg-primary-100 dark:hover:bg-primary-800/30 text-primary-700 dark:text-primary-300 transition-colors duration-200"
            >
              View
            </button>

            <Link
              href={`/super-admin/companies/${company.id}/edit`}
              className="px-3 py-1.5 text-xs border border-dark-300 dark:border-dark-600 rounded-md bg-dark-100 dark:bg-dark-700 hover:bg-dark-200 dark:hover:bg-dark-600 text-dark-700 dark:text-dark-300 transition-colors duration-200 text-center"
            >
              Edit
            </Link>

            <button
              onClick={() => handleDelete(company.id)}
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
            No companies found
          </h3>
          <p className="mt-2 text-sm text-dark-600 dark:text-dark-400">
            Get started by creating your first company.
          </p>
        </div>
      }
    />
  );
}
