/**
 * Page: Leave List - Dialog slice
 * Apply/edit leave dialog state and submission handling
 */

import type { StateCreator } from 'zustand';
import {
  ApproverType,
  DayType,
  LeaveStatus,
  type Leave,
} from '@/entities/leave/model/types';
import { calculateLeaveDays } from '@/entities/leave/lib/calculateLeaveDays';
import type { LeaveRequestPayload } from '../../types';
import type { LeaveListState } from '../types';

const CURRENT_EMPLOYEE_ID = 'EMP-001';

const computeTotalDays = (payload: LeaveRequestPayload): number => {
  if (payload.dayType === DayType.HALF_DAY) return 0.5;
  if (payload.dayType === DayType.ONE_AND_HALF_DAY) return 1.5;
  return calculateLeaveDays({
    startDate: payload.startDate,
    endDate: payload.endDate,
    excludeWeekends: true,
  });
};

export interface DialogSlice {
  isApplyDialogOpen: boolean;
  editingLeave: Leave | null;
  openApplyDialog: () => void;
  openEditLeaveDialog: (leave: Leave) => void;
  closeLeaveDialog: () => void;
  submitLeaveRequest: (payload: LeaveRequestPayload) => void;
}

export const createDialogSlice: StateCreator<
  LeaveListState,
  [],
  [],
  DialogSlice
> = (set, get) => ({
  isApplyDialogOpen: false,
  editingLeave: null,
  openApplyDialog: () =>
    set({ isApplyDialogOpen: true, editingLeave: null }),
  openEditLeaveDialog: (leave) =>
    set({ isApplyDialogOpen: true, editingLeave: leave }),
  closeLeaveDialog: () =>
    set({ isApplyDialogOpen: false, editingLeave: null }),
  submitLeaveRequest: (payload) => {
    const { editingLeave, addLeave, updateLeave, closeLeaveDialog } = get();
    const now = new Date().toISOString();
    const today = now.split('T')[0];

    if (editingLeave) {
      updateLeave(editingLeave.id, {
        leaveType: payload.leaveType,
        startDate: payload.startDate,
        endDate: payload.endDate,
        dayType: payload.dayType,
        reason: payload.reason,
        approverId: payload.approverId,
        approverModified: payload.approverModified,
        attachments: payload.attachments,
        comments: payload.comments,
        totalDays: computeTotalDays(payload),
        updatedAt: now,
      });
    } else {
      const leave: Leave = {
        id: `L-${Date.now()}`,
        employeeId: CURRENT_EMPLOYEE_ID,
        leaveType: payload.leaveType,
        startDate: payload.startDate,
        endDate: payload.endDate,
        totalDays: computeTotalDays(payload),
        dayType: payload.dayType,
        reason: payload.reason,
        status: LeaveStatus.PENDING,
        appliedDate: today,
        approverId: payload.approverId,
        approverModified: payload.approverModified,
        attachments: payload.attachments,
        comments: payload.comments,
        approverType: ApproverType.SUPERVISOR,
        createdAt: now,
        updatedAt: now,
      };
      addLeave(leave);
    }
    closeLeaveDialog();
  },
});
