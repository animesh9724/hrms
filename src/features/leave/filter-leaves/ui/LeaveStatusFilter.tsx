/**
 * Feature: Filter Leaves - Leave Status Filter Component
 * Multi-select filter for leave statuses
 */

'use client';

import { LeaveStatus, LEAVE_STATUS_LABELS } from '@/entities/leave';
import { useFilterLeavesStore } from '../model/store';

export const LeaveStatusFilter = () => {
  const { filters, setStatuses } = useFilterLeavesStore();

  const handleToggle = (status: LeaveStatus) => {
    const newStatuses = filters.statuses.includes(status)
      ? filters.statuses.filter((s) => s !== status)
      : [...filters.statuses, status];
    
    setStatuses(newStatuses);
  };

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">Status</label>
      <div className="flex flex-wrap gap-2">
        {Object.values(LeaveStatus).map((status) => (
          <button
            key={status}
            type="button"
            onClick={() => handleToggle(status)}
            className={`px-3 py-1.5 text-sm rounded-md border transition-colors ${
              filters.statuses.includes(status)
                ? 'bg-primary text-primary-foreground border-primary'
                : 'bg-background text-foreground border-border hover:border-primary'
            }`}
          >
            {LEAVE_STATUS_LABELS[status]}
          </button>
        ))}
      </div>
    </div>
  );
};
