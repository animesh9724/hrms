"use client";
import React from "react";
import { ColumnDef } from "@tanstack/react-table";
import { Eye, Calendar, Flag, FileText } from "lucide-react";
import { Task } from "@/types/tasks";
import DataTable from "./DataTable";

interface Props {
  data: Task[];
}

export default function TaskTable({ data }: Props) {
  const handleView = (task: Task) => {
    alert(`Task Details:

Title: ${task.title}
Status: ${task.status}
Priority: ${task.priority}
Due: ${task.dueDate}
Project: ${task.project}`);
  };

  const getStatusColor = (status: string) => {
    const colors = {
      completed:
        "bg-green-100 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-300 dark:border-green-800",
      "in-progress":
        "bg-primary-100 text-primary-700 border-primary-200 dark:bg-primary-900/30 dark:text-primary-300 dark:border-primary-800",
      pending:
        "bg-yellow-100 text-yellow-700 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-300 dark:border-yellow-800",
      "on-hold":
        "bg-gray-100 text-gray-700 border-gray-200 dark:bg-dark-700 dark:text-dark-200 dark:border-dark-600",
    };
    return (
      colors[status as keyof typeof colors] ||
      "bg-gray-100 text-gray-700 dark:bg-dark-700 dark:text-dark-200"
    );
  };

  const getPriorityColor = (priority: string) => {
    const colors = {
      low: "text-gray-600 dark:text-dark-400",
      medium: "text-yellow-600 dark:text-yellow-400",
      high: "text-orange-600 dark:text-orange-400",
      urgent: "text-red-600 dark:text-red-400",
    };
    return (
      colors[priority as keyof typeof colors] ||
      "text-gray-600 dark:text-dark-400"
    );
  };

  const getPriorityIcon = (priority: string) => {
    const icons = {
      low: "🔵",
      medium: "🟡",
      high: "🟠",
      urgent: "🔴",
    };
    return icons[priority as keyof typeof icons] || "⚪";
  };

  const columns: ColumnDef<Task>[] = [
    {
      accessorKey: "title",
      header: "Task Title",
      cell: ({ getValue }) => (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary-50 rounded-lg flex items-center justify-center dark:bg-primary-900/30">
            <FileText className="w-4 h-4 text-primary-600 dark:text-primary-400" />
          </div>
          <span className="font-medium text-gray-800 dark:text-dark-100">
            {getValue() as string}
          </span>
        </div>
      ),
    },
    {
      accessorKey: "project",
      header: "Project",
      cell: ({ getValue }) => (
        <span className="text-gray-600 dark:text-dark-400">
          {getValue() as string}
        </span>
      ),
    },
    {
      accessorKey: "priority",
      header: "Priority",
      cell: ({ getValue }) => {
        const priority = getValue() as string;
        return (
          <div className="flex items-center gap-2">
            <span className="text-sm">{getPriorityIcon(priority)}</span>
            <span
              className={`text-sm font-medium ${getPriorityColor(priority)}`}
            >
              {priority.charAt(0).toUpperCase() + priority.slice(1)}
            </span>
          </div>
        );
      },
    },
    {
      accessorKey: "dueDate",
      header: "Due Date",
      cell: ({ getValue }) => (
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-gray-400 dark:text-dark-500" />
          <span className="text-gray-700 dark:text-dark-300">
            {getValue() as string}
          </span>
        </div>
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
            {status.replace("-", " ").replace(/\b\w/g, (l) => l.toUpperCase())}
          </span>
        );
      },
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const task = row.original;
        return (
          <button
            onClick={() => handleView(task)}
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
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent dark:from-dark-100 dark:to-dark-300">
            My Tasks
          </h2>
          <p className="text-gray-600 dark:text-dark-400 mt-2">
            Track and manage your assigned tasks and deadlines
          </p>
        </div>
        <div className="mt-4 lg:mt-0 flex items-center gap-4">
          <div className="text-sm text-gray-600 dark:text-dark-400">
            Total:{" "}
            <strong className="text-gray-800 dark:text-dark-200">
              {data.length} tasks
            </strong>
          </div>
        </div>
      </div>

      <DataTable
        data={data}
        columns={columns}
        pageSizeOptions={[5, 10, 20]}
        containerClassName="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden dark:bg-dark-800 dark:border-dark-700"
        headRowClassName="bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200 dark:from-dark-700 dark:to-dark-600 dark:border-dark-600"
        headCellClassName="px-6 py-4 text-gray-600 font-semibold text-xs uppercase tracking-wider cursor-pointer hover:bg-gray-200/50 transition-colors duration-200 dark:text-dark-300 dark:hover:bg-dark-500"
        bodyRowClassName="hover:bg-gray-50/80 transition-colors duration-150 divide-y divide-gray-200 dark:hover:bg-dark-700 dark:divide-dark-600"
        bodyCellClassName="px-6 py-4 dark:text-dark-200"
        paginationClassName="px-6 py-4 border-t border-gray-200 bg-gray-50/50 dark:border-dark-600 dark:bg-dark-700/50"
      />
    </div>
  );
}
