// components/dashboard/ContactQueries.tsx
"use client";

import { ContactQuery } from "@/types/company";
import Link from "next/link";

interface ContactQueriesProps {
  queries: ContactQuery[];
}

export default function ContactQueries({ queries }: ContactQueriesProps) {
  const getStatusColor = (status: string) => {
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
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const newQueries = queries.filter((q) => q.status === "new");
  const inProgressQueries = queries.filter((q) => q.status === "in-progress");

  return (
    <div className="bg-white dark:bg-dark-800 rounded-xl shadow-sm border border-dark-200 dark:border-dark-700 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-dark-900 dark:text-dark-50">
          Contact Queries
        </h3>
        <Link
          href="/admin/contact-queries"
          className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 text-sm font-medium transition-colors duration-200"
        >
          View All
        </Link>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border border-blue-200 dark:border-blue-800">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 dark:bg-blue-800/30 rounded-lg">
              <svg
                className="w-5 h-5 text-blue-600 dark:text-blue-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                />
              </svg>
            </div>
            <div>
              <p className="text-2xl font-bold text-blue-900 dark:text-blue-100">
                {newQueries.length}
              </p>
              <p className="text-sm text-blue-700 dark:text-blue-300">
                New Queries
              </p>
            </div>
          </div>
        </div>
        <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 border border-yellow-200 dark:border-yellow-800">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-yellow-100 dark:bg-yellow-800/30 rounded-lg">
              <svg
                className="w-5 h-5 text-yellow-600 dark:text-yellow-400"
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
            </div>
            <div>
              <p className="text-2xl font-bold text-yellow-900 dark:text-yellow-100">
                {inProgressQueries.length}
              </p>
              <p className="text-sm text-yellow-700 dark:text-yellow-300">
                In Progress
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Queries List */}
      <div className="space-y-3">
        {queries.slice(0, 4).map((query) => (
          <div
            key={query.id}
            className="flex items-center justify-between p-3 bg-dark-50 dark:bg-dark-700/50 rounded-lg border border-dark-200 dark:border-dark-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors duration-200"
          >
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h4 className="font-medium text-dark-900 dark:text-dark-50 truncate">
                  {query.companyName}
                </h4>
                <span
                  className={`px-2 py-1 rounded-md text-xs font-medium ${getStatusColor(
                    query.status
                  )}`}
                >
                  {query.status.replace("-", " ").charAt(0).toUpperCase() +
                    query.status.replace("-", " ").slice(1)}
                </span>
              </div>
              <p className="text-sm text-dark-600 dark:text-dark-400 truncate">
                {query.message}
              </p>
              <div className="flex items-center gap-2 mt-1 text-xs text-dark-500 dark:text-dark-400">
                <span>{query.contactPerson}</span>
                <span>•</span>
                <span>{query.email}</span>
              </div>
            </div>
            <div className="text-right ml-4">
              <div className="text-xs text-dark-500 dark:text-dark-400 whitespace-nowrap">
                {formatDate(query.submittedAt)}
              </div>
            </div>
          </div>
        ))}
      </div>

      {queries.length === 0 && (
        <div className="text-center py-8">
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
            No contact queries
          </h3>
          <p className="mt-2 text-sm text-dark-600 dark:text-dark-400">
            New contact queries will appear here.
          </p>
        </div>
      )}
    </div>
  );
}
