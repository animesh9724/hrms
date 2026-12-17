"use client";

import { useState, useEffect } from "react";
import { leaveService, employeeService } from "@/services";
import RequestActions from "./RequestActions";
import Modal from "@/components/modals/SiteModal";

interface LeaveRequestsProps {
  projectId: string;
}

export default function LeaveRequests({ projectId }: LeaveRequestsProps) {
  const [selectedRequest, setSelectedRequest] = useState<any>(null);
  const [allLeaves, setAllLeaves] = useState<any[]>([]);
  const [teamMemberIds, setTeamMemberIds] = useState<string[]>([]);

  useEffect(() => {
    // Get team members
    employeeService.getTeamMembers(projectId).then((response) => {
      if (response.success) {
        setTeamMemberIds(response.data.map((emp) => emp.id));
      }
    });

    // Get leave requests
    leaveService.getPending().then((response) => {
      if (response.success) {
        setAllLeaves(response.data);
      }
    });
  }, [projectId]);

  const pendingLeaves = allLeaves.filter((l) => teamMemberIds.includes(l.employeeId));

  const handleApprove = (id: string) => {
    setAllLeaves((prev) =>
      prev.map((l) => (l.id === id ? { ...l, status: "approved" } : l))
    );
  };

  const handleReject = (id: string) => {
    setAllLeaves((prev) =>
      prev.map((l) => (l.id === id ? { ...l, status: "rejected" } : l))
    );
  };

  return (
    <div className="p-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          Pending Leave Requests
        </h2>
        <button className="text-sm text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 font-medium transition-colors">
          View All
        </button>
      </div>

      {pendingLeaves.length === 0 ? (
        <div className="text-center py-8 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
          <div className="text-gray-400 dark:text-gray-500 mb-2">
            <svg
              className="w-12 h-12 mx-auto"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </div>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            No pending leave requests
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="py-3 px-4 text-left font-semibold text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-600">
                  Employee
                </th>
                <th className="py-3 px-4 text-left font-semibold text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-600">
                  Dates
                </th>
                <th className="py-3 px-4 text-left font-semibold text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-600">
                  Type
                </th>
                <th className="py-3 px-4 text-left font-semibold text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-600">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {pendingLeaves.map((leave) => (
                <tr
                  key={leave.id}
                  className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-150"
                >
                  <td className="py-3 px-4 text-gray-900 dark:text-white font-medium">
                    {leave.employeeName}
                  </td>
                  <td className="py-3 px-4 text-gray-600 dark:text-gray-300">
                    {leave.fromDate} → {leave.toDate}
                  </td>
                  <td className="py-3 px-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800 dark:bg-primary-900/30 dark:text-primary-300">
                      {leave.leaveType}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <RequestActions
                      onView={() => setSelectedRequest(leave)}
                      onApprove={() => handleApprove(leave.id)}
                      onReject={() => handleReject(leave.id)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal
        open={!!selectedRequest}
        onClose={() => setSelectedRequest(null)}
        title="Leave Request Details"
      >
        {selectedRequest && (
          <div className="space-y-4 text-sm">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Employee
                </label>
                <p className="text-gray-900 dark:text-white font-medium">
                  {selectedRequest.employeeName}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Leave Type
                </label>
                <p className="text-gray-900 dark:text-white">
                  {selectedRequest.leaveType}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  From Date
                </label>
                <p className="text-gray-900 dark:text-white">
                  {selectedRequest.fromDate}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  To Date
                </label>
                <p className="text-gray-900 dark:text-white">
                  {selectedRequest.toDate}
                </p>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Reason
              </label>
              <p className="text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-700 p-3 rounded-md">
                {selectedRequest.reason}
              </p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}