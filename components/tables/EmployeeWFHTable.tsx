"use client";

import { ColumnDef } from "@tanstack/react-table";
import DataTable from "./DataTable";
import { Eye } from "lucide-react";

export type WfhRequest = {
  id: string;
  employeeId: string;
  employeeName: string;
  date: string;
  reason: string;
  status: string;
  appliedOn: string;
};

interface Props {
  data: WfhRequest[];
}

export default function EmployeeWfhTable({ data }: Props) {
  const handleView = (row: WfhRequest) => {
    alert(
      `Viewing WFH Request:\n\nEmployee: ${row.employeeName}\nDate: ${row.date}\nReason: ${row.reason}\nStatus: ${row.status}`
    );
  };

  const getStatusColor = (status: string) => {
    const colors = {
      approved:
        "bg-green-100 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-300 dark:border-green-800",
      pending:
        "bg-yellow-100 text-yellow-700 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-300 dark:border-yellow-800",
      rejected:
        "bg-red-100 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-800",
    };
    return (
      colors[status as keyof typeof colors] ||
      "bg-gray-100 text-gray-700 dark:bg-dark-700 dark:text-dark-200"
    );
  };

  const columns: ColumnDef<WfhRequest>[] = [
    {
      accessorKey: "employeeName",
      header: "Employee Name",
      cell: ({ getValue }) => (
        <span className="text-gray-800 dark:text-dark-100 font-medium">
          {getValue() as string}
        </span>
      ),
    },
    {
      accessorKey: "date",
      header: "Date",
      cell: ({ getValue }) => (
        <span className="text-gray-700 dark:text-dark-300">
          {getValue() as string}
        </span>
      ),
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ getValue }) => {
        const status = getValue() as string;
        return (
          <span
            className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(
              status
            )}`}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </span>
        );
      },
    },
    {
      accessorKey: "appliedOn",
      header: "Applied On",
      cell: ({ getValue }) => (
        <span className="text-gray-600 dark:text-dark-400">
          {getValue() as string}
        </span>
      ),
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const request = row.original;
        return (
          <button
            onClick={() => handleView(request)}
            className="flex items-center gap-2 px-3 py-2 text-sm border border-gray-300 rounded-xl bg-white text-gray-700 hover:bg-gray-50 transition-colors duration-200 dark:border-dark-600 dark:bg-dark-700 dark:text-dark-200 dark:hover:bg-dark-600"
          >
            <Eye className="w-4 h-4" />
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
      containerClassName="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden dark:bg-dark-800 dark:border-dark-700"
      headRowClassName="bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200 dark:from-dark-700 dark:to-dark-600 dark:border-dark-600"
      headCellClassName="px-6 py-4 text-gray-600 font-semibold text-xs uppercase tracking-wider cursor-pointer hover:bg-gray-200/50 transition-colors duration-200 dark:text-dark-300 dark:hover:bg-dark-500"
      bodyRowClassName="hover:bg-gray-50/80 transition-colors duration-150 divide-y divide-gray-200 dark:hover:bg-dark-700 dark:divide-dark-600"
      bodyCellClassName="px-6 py-4"
      paginationClassName="px-6 py-4 border-t border-gray-200 bg-gray-50/50 dark:border-dark-600 dark:bg-dark-700/50"
    />
  );
}
