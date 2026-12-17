"use client";

import { ColumnDef } from "@tanstack/react-table";
import { useState } from "react";
import DataTable from "./DataTable";
import { ContactQuery } from "@/types/company";

interface Props {
  data: ContactQuery[];
}

export default function ContactQueriesTable({ data }: Props) {
  const [tableData, setTableData] = useState<ContactQuery[]>(data);

  // ACTION HANDLERS
  const handleView = (query: ContactQuery) => {
    // Show detailed view in a modal or expanded view
    alert(
      `Contact Query Details:\n\nCompany: ${
        query.companyName
      }\nContact Person: ${query.contactPerson}\nEmail: ${
        query.email
      }\nPhone: ${query.phone}\n\nMessage:\n${
        query.message
      }\n\nSubmitted: ${new Date(query.submittedAt).toLocaleString()}`
    );
  };

  const handleStatusUpdate = (
    id: string,
    newStatus: "new" | "in-progress" | "resolved"
  ) => {
    setTableData((prev) =>
      prev.map((query) =>
        query.id === id ? { ...query, status: newStatus } : query
      )
    );
    // In real app, this would call an API to update the status
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this contact query?")) {
      setTableData((prev) => prev.filter((query) => query.id !== id));
      // In real app, this would call an API to delete the query
    }
  };

  const handleRespond = (query: ContactQuery) => {
    // Open email client or internal messaging system
    const subject = `Re: Your inquiry - ${query.companyName}`;
    const body = `Dear ${query.contactPerson},\n\nThank you for your inquiry. `;

    window.open(
      `mailto:${query.email}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`,
      "_blank"
    );
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "new":
        return "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300";
      case "in-progress":
        return "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300";
      case "resolved":
        return "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300";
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

  const columns: ColumnDef<ContactQuery>[] = [
    {
      accessorKey: "companyName",
      header: "Company",
      cell: ({ getValue }) => (
        <span className="font-semibold text-dark-900 dark:text-dark-50">
          {getValue() as string}
        </span>
      ),
    },
    {
      accessorKey: "contactPerson",
      header: "Contact Person",
      cell: ({ getValue }) => (
        <span className="text-dark-700 dark:text-dark-300">
          {getValue() as string}
        </span>
      ),
    },
    {
      accessorKey: "email",
      header: "Email",
      cell: ({ getValue }) => (
        <a
          href={`mailto:${getValue()}`}
          className="text-primary-600 dark:text-primary-400 hover:underline"
        >
          {getValue() as string}
        </a>
      ),
    },
    {
      accessorKey: "phone",
      header: "Phone",
      cell: ({ getValue }) => (
        <a
          href={`tel:${getValue()}`}
          className="text-dark-600 dark:text-dark-400 hover:text-primary-600 dark:hover:text-primary-400"
        >
          {getValue() as string}
        </a>
      ),
    },
    {
      accessorKey: "message",
      header: "Message",
      cell: ({ getValue }) => (
        <span className="text-dark-600 dark:text-dark-400 line-clamp-2 max-w-[200px]">
          {getValue() as string}
        </span>
      ),
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => {
        const query = row.original;
        return (
          <select
            value={query.status}
            onChange={(e) =>
              handleStatusUpdate(query.id, e.target.value as any)
            }
            className={`px-2 py-1 rounded-md text-xs font-medium border-0 focus:ring-2 focus:ring-primary-500 cursor-pointer ${getStatusBadge(
              query.status
            )}`}
          >
            <option value="new">New</option>
            <option value="in-progress">In Progress</option>
            <option value="resolved">Resolved</option>
          </select>
        );
      },
    },
    {
      accessorKey: "submittedAt",
      header: "Submitted",
      cell: ({ getValue }) => (
        <span className="text-dark-600 dark:text-dark-400 text-sm">
          {formatDate(getValue() as string)}
        </span>
      ),
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const query = row.original;

        return (
          <div className="flex gap-2">
            <button
              onClick={() => handleView(query)}
              className="px-3 py-1.5 text-xs border border-primary-300 dark:border-primary-700 rounded-md bg-primary-50 dark:bg-primary-900/20 hover:bg-primary-100 dark:hover:bg-primary-800/30 text-primary-700 dark:text-primary-300 transition-colors duration-200"
              title="View Details"
            >
              View
            </button>

            <button
              onClick={() => handleRespond(query)}
              className="px-3 py-1.5 text-xs border border-green-300 dark:border-green-700 rounded-md bg-green-50 dark:bg-green-900/20 hover:bg-green-100 dark:hover:bg-green-800/30 text-green-700 dark:text-green-300 transition-colors duration-200"
              title="Send Response"
            >
              Respond
            </button>

            <button
              onClick={() => handleDelete(query.id)}
              className="px-3 py-1.5 text-xs border border-red-300 dark:border-red-700 rounded-md bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-800/30 text-red-700 dark:text-red-300 transition-colors duration-200"
              title="Delete Query"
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
              d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            />
          </svg>
          <h3 className="mt-4 text-lg font-medium text-dark-900 dark:text-dark-50">
            No contact queries found
          </h3>
          <p className="mt-2 text-sm text-dark-600 dark:text-dark-400">
            New contact queries will appear here when submitted through the
            contact form.
          </p>
        </div>
      }
    />
  );
}
