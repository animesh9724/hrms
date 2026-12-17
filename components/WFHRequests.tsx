"use client";

import { useState, useEffect } from "react";
import { wfhService, employeeService } from "@/services";
import RequestActions from "./RequestActions";
import Modal from "@/components/modals/SiteModal";

interface WfhRequestsProps {
  projectId: string;
}

export default function WfhRequests({ projectId }: WfhRequestsProps) {
  const [selectedRequest, setSelectedRequest] = useState<any>(null);
  const [allWFH, setAllWFH] = useState<any[]>([]);
  const [teamMemberIds, setTeamMemberIds] = useState<string[]>([]);

  useEffect(() => {
    // Get team members
    employeeService.getTeamMembers(projectId).then((response) => {
      if (response.success) {
        setTeamMemberIds(response.data.map((emp) => emp.id));
      }
    });

    // Get WFH requests
    wfhService.getPending().then((response) => {
      if (response.success) {
        setAllWFH(response.data);
      }
    });
  }, [projectId]);

  const pendingWFH = allWFH.filter((w) => teamMemberIds.includes(w.employeeId));

  const handleApprove = (id: string) => {
    setAllWFH((prev) =>
      prev.map((w) => (w.id === id ? { ...w, status: "approved" } : w))
    );
  };

  const handleReject = (id: string) => {
    setAllWFH((prev) =>
      prev.map((w) => (w.id === id ? { ...w, status: "rejected" } : w))
    );
  };

  return (
    <div className="p-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          Pending Work From Home Requests
        </h2>
        <button className="text-sm text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 font-medium transition-colors">
          View All
        </button>
      </div>

      {pendingWFH.length === 0 ? (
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
            No pending WFH requests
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
                  Date
                </th>
                <th className="py-3 px-4 text-left font-semibold text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-600">
                  Reason
                </th>
                <th className="py-3 px-4 text-left font-semibold text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-600">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {pendingWFH.map((wfh) => (
                <tr
                  key={wfh.id}
                  className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-150"
                >
                  <td className="py-3 px-4 text-gray-900 dark:text-white font-medium">
                    {wfh.employeeName}
                  </td>
                  <td className="py-3 px-4 text-gray-600 dark:text-gray-300">
                    {wfh.date}
                  </td>
                  <td className="py-3 px-4 text-gray-600 dark:text-gray-300 max-w-xs">
                    {wfh.reason}
                  </td>
                  <td className="py-3 px-4">
                    <RequestActions
                      onView={() => setSelectedRequest(wfh)}
                      onApprove={() => handleApprove(wfh.id)}
                      onReject={() => handleReject(wfh.id)}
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
        title="Work From Home Request Details"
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
                  Date
                </label>
                <p className="text-gray-900 dark:text-white">
                  {selectedRequest.date}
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
