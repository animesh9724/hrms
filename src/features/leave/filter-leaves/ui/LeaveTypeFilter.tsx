/**
 * Feature: Filter Leaves - Leave Type Filter Component
 * Multi-select filter for leave types
 */

'use client';

import { LeaveType, LEAVE_TYPE_LABELS } from '@/entities/leave';
import { useFilterLeavesStore } from '../model/store';

export const LeaveTypeFilter = () => {
  const { filters, setLeaveTypes } = useFilterLeavesStore();

  const handleToggle = (leaveType: LeaveType) => {
    const newLeaveTypes = filters.leaveTypes.includes(leaveType)
      ? filters.leaveTypes.filter((t) => t !== leaveType)
      : [...filters.leaveTypes, leaveType];
    
    setLeaveTypes(newLeaveTypes);
  };

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">Leave Type</label>
      <div className="flex flex-wrap gap-2">
        {Object.values(LeaveType).map((leaveType) => (
          <button
            key={leaveType}
            type="button"
            onClick={() => handleToggle(leaveType)}
            className={`px-3 py-1.5 text-sm rounded-md border transition-colors ${
              filters.leaveTypes.includes(leaveType)
                ? 'bg-primary text-primary-foreground border-primary'
                : 'bg-background text-foreground border-border hover:border-primary'
            }`}
          >
            {LEAVE_TYPE_LABELS[leaveType]}
          </button>
        ))}
      </div>
    </div>
  );
};
