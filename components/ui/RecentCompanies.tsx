"use client";

import { Company } from "@/types/company";
import Link from "next/link";

interface RecentCompaniesProps {
  companies: Company[];
}

export default function RecentCompanies({ companies }: RecentCompaniesProps) {
  const recentCompanies = companies
    .sort(
      (a, b) =>
        new Date(b.joinedDate).getTime() - new Date(a.joinedDate).getTime()
    )
    .slice(0, 5);

  const getStatusColor = (status: string) => {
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

  const getSubscriptionColor = (subscription: string) => {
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

  return (
    <div className="bg-white dark:bg-dark-800 rounded-xl shadow-sm border border-dark-200 dark:border-dark-700 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-dark-900 dark:text-dark-50">
          Recent Companies
        </h3>
        <Link
          href="/admin/companies"
          className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 text-sm font-medium transition-colors duration-200"
        >
          View All
        </Link>
      </div>

      <div className="space-y-4">
        {recentCompanies.map((company) => (
          <div
            key={company.id}
            className="flex items-center justify-between p-4 bg-dark-50 dark:bg-dark-700/50 rounded-lg border border-dark-200 dark:border-dark-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors duration-200 group"
          >
            <div className="flex items-center space-x-4 flex-1">
              <div className="flex-shrink-0 w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center group-hover:bg-primary-200 dark:group-hover:bg-primary-800/40 transition-colors duration-200">
                <span className="text-primary-600 dark:text-primary-400 font-semibold text-sm">
                  {company.name
                    .split(" ")
                    .map((word) => word[0])
                    .join("")
                    .toUpperCase()}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-semibold text-dark-900 dark:text-dark-50 truncate">
                    {company.name}
                  </h4>
                  <span
                    className={`px-2 py-1 rounded-md text-xs font-medium ${getStatusColor(
                      company.status
                    )}`}
                  >
                    {company.status.charAt(0).toUpperCase() +
                      company.status.slice(1)}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-sm text-dark-600 dark:text-dark-400">
                  <span>{company.industry}</span>
                  <span>•</span>
                  <span>{company.size} employees</span>
                  <span>•</span>
                  <span
                    className={`px-2 py-0.5 rounded text-xs ${getSubscriptionColor(
                      company.subscription
                    )}`}
                  >
                    {company.subscription.charAt(0).toUpperCase() +
                      company.subscription.slice(1)}
                  </span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm font-medium text-dark-900 dark:text-dark-50">
                {formatDate(company.joinedDate)}
              </div>
              <div className="text-xs text-dark-500 dark:text-dark-400 mt-1">
                Joined
              </div>
            </div>
          </div>
        ))}
      </div>

      {recentCompanies.length === 0 && (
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
              d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
            />
          </svg>
          <h3 className="mt-4 text-lg font-medium text-dark-900 dark:text-dark-50">
            No companies found
          </h3>
          <p className="mt-2 text-sm text-dark-600 dark:text-dark-400">
            Companies will appear here once they join the platform.
          </p>
        </div>
      )}
    </div>
  );
}
