"use client";

import { ColumnDef } from "@tanstack/react-table";
import { useState } from "react";
import DataTable from "./DataTable";

type WfhRequest = {
  id: string;
  employeeName: string;
  date: string;
  reason: string;
  status: string; // pending | approved | rejected
};

interface Props {
  data: WfhRequest[];
}

export default function WfhApplicationsTable({ data }: Props) {
  const [tableData, setTableData] = useState<WfhRequest[]>(data);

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

  const handleView = (id: string) => {
    alert("Viewing WFH request: " + id);
  };

  const columns: ColumnDef<WfhRequest>[] = [
    { accessorKey: "employeeName", header: "Employee" },
    { accessorKey: "date", header: "Date" },
    { accessorKey: "reason", header: "Reason" },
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

        const label =
          status === "approved"
            ? "Approved"
            : status === "pending"
            ? "Pending"
            : "Rejected";

        return (
          <span className={`px-2 py-1 text-xs font-medium rounded-md ${color}`}>
            {label}
          </span>
        );
      },
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const item = row.original;

        return (
          <div className="flex gap-2">
            <button
              onClick={() => handleView(item.id)}
              className="px-2 py-1 text-xs border border-dark-300 dark:border-dark-600 rounded-md bg-dark-100 dark:bg-dark-700 hover:bg-dark-200 dark:hover:bg-dark-600 text-dark-700 dark:text-dark-300 transition-colors"
            >
              View
            </button>

            <button
              onClick={() => handleApprove(item.id)}
              disabled={item.status !== "pending"}
              className="px-2 py-1 text-xs border border-green-300 dark:border-green-700 rounded-md text-green-700 dark:text-green-300 border-green-300 dark:border-green-700 hover:bg-green-50 dark:hover:bg-green-900/30 disabled:opacity-40 transition-colors"
            >
              Approve
            </button>

            <button
              onClick={() => handleReject(item.id)}
              disabled={item.status !== "pending"}
              className="px-2 py-1 text-xs border border-red-300 dark:border-red-700 rounded-md text-red-700 dark:text-red-300 border-red-300 dark:border-red-700 hover:bg-red-50 dark:hover:bg-red-900/30 disabled:opacity-40 transition-colors"
            >
              Reject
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
    />
  );
}
