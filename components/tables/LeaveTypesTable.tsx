// components/tables/LeaveTypesTable.tsx
"use client";

import { ColumnDef } from "@tanstack/react-table";
import { useState } from "react";
import DataTable from "./DataTable";
import { LeaveType } from "@/types/leaveType";
import Link from "next/link";

interface Props {
  data: LeaveType[];
}

export default function LeaveTypesTable({ data }: Props) {
  const [tableData, setTableData] = useState<LeaveType[]>(data);

  // ACTION HANDLERS
  const handleView = (leaveType: LeaveType) => {
    alert(
      `Viewing Leave Type:\n\nID: ${leaveType.id}\nName: ${leaveType.name}\nMax Days: ${leaveType.maxDays}\nDescription: ${leaveType.description}`
    );
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this leave type?")) {
      setTableData((prev) => prev.filter((type) => type.id !== id));
    }
  };

  const getStatusBadge = (isActive: boolean) => {
    return isActive ? (
      <span className="px-2 py-1 bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300 rounded-md text-xs font-medium">
        Active
      </span>
    ) : (
      <span className="px-2 py-1 bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300 rounded-md text-xs font-medium">
        Inactive
      </span>
    );
  };

  const getApprovalBadge = (requiresApproval: boolean) => {
    return requiresApproval ? (
      <span className="px-2 py-1 bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 rounded-md text-xs font-medium">
        Approval Required
      </span>
    ) : (
      <span className="px-2 py-1 bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-300 rounded-md text-xs font-medium">
        Auto-Approved
      </span>
    );
  };

  const getPaidBadge = (isPaid: boolean) => {
    return isPaid ? (
      <span className="px-2 py-1 bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300 rounded-md text-xs font-medium">
        Paid
      </span>
    ) : (
      <span className="px-2 py-1 bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300 rounded-md text-xs font-medium">
        Unpaid
      </span>
    );
  };

  const columns: ColumnDef<LeaveType>[] = [
    {
      accessorKey: "id",
      header: "Leave Type ID",
      cell: ({ getValue }) => (
        <span className="font-mono text-sm text-primary-600 dark:text-primary-400">
          {getValue() as string}
        </span>
      ),
    },
    {
      accessorKey: "name",
      header: "Leave Type Name",
      cell: ({ row }) => {
        const leaveType = row.original;
        return (
          <div className="flex items-center gap-3">
            <div
              className="w-4 h-4 rounded-full"
              style={{ backgroundColor: leaveType.colorCode }}
            />
            <span className="font-semibold text-dark-900 dark:text-dark-50">
              {leaveType.name}
            </span>
          </div>
        );
      },
    },
    {
      accessorKey: "description",
      header: "Description",
      cell: ({ getValue }) => (
        <span className="text-dark-600 dark:text-dark-400 line-clamp-2">
          {getValue() as string}
        </span>
      ),
    },
    {
      accessorKey: "maxDays",
      header: "Max Days",
      cell: ({ getValue }) => (
        <span className="font-medium text-dark-900 dark:text-dark-50">
          {getValue() as number} days
        </span>
      ),
    },
    {
      accessorKey: "requiresApproval",
      header: "Approval",
      cell: ({ row }) => getApprovalBadge(row.original.requiresApproval),
    },
    {
      accessorKey: "isPaid",
      header: "Payment",
      cell: ({ row }) => getPaidBadge(row.original.isPaid),
    },
    {
      accessorKey: "isActive",
      header: "Status",
      cell: ({ row }) => getStatusBadge(row.original.isActive),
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
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const leaveType = row.original;

        return (
          <div className="flex gap-2">
            <button
              onClick={() => handleView(leaveType)}
              className="px-3 py-1.5 text-xs border border-primary-300 dark:border-primary-700 rounded-md bg-primary-50 dark:bg-primary-900/20 hover:bg-primary-100 dark:hover:bg-primary-800/30 text-primary-700 dark:text-primary-300 transition-colors duration-200"
            >
              View
            </button>

            <Link
              href={`/admin/leave-types/${leaveType.id}/edit`}
              className="px-3 py-1.5 text-xs border border-dark-300 dark:border-dark-600 rounded-md bg-dark-100 dark:bg-dark-700 hover:bg-dark-200 dark:hover:bg-dark-600 text-dark-700 dark:text-dark-300 transition-colors duration-200 text-center"
            >
              Edit
            </Link>

            <button
              onClick={() => handleDelete(leaveType.id)}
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
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <h3 className="mt-4 text-lg font-medium text-dark-900 dark:text-dark-50">
            No leave types found
          </h3>
          <p className="mt-2 text-sm text-dark-600 dark:text-dark-400">
            Get started by creating your first leave type.
          </p>
        </div>
      }
    />
  );
}
