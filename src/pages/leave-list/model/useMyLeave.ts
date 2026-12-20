/**
 * Page: Leave List (My Leave)
 * Model layer - Custom hook backed by the per-request leave list store
 */

'use client';

import { useMemo } from 'react';
import { LeaveStatus } from '@/entities/leave/model/types';
import { useLeaveListStore } from './store';
import type { LeaveTab } from './types';

export type { Approver, LeaveFilters, LeaveTab } from './types';

export function useMyLeave() {
  const leaves = useLeaveListStore((s) => s.leaves);
  const balances = useLeaveListStore((s) => s.balances);
  const approvers = useLeaveListStore((s) => s.approvers);
  const defaultApproverId = useLeaveListStore((s) => s.defaultApproverId);
  const isLoading = useLeaveListStore((s) => s.isLoading);
  const filters = useLeaveListStore((s) => s.filters);
  const setFilters = useLeaveListStore((s) => s.setFilters);
  const activeTab = useLeaveListStore((s) => s.activeTab);
  const setActiveTab = useLeaveListStore((s) => s.setActiveTab);
  const isApplyDialogOpen = useLeaveListStore((s) => s.isApplyDialogOpen);
  const editingLeave = useLeaveListStore((s) => s.editingLeave);
  const openApplyDialog = useLeaveListStore((s) => s.openApplyDialog);
  const openEditLeaveDialog = useLeaveListStore(
    (s) => s.openEditLeaveDialog
  );
  const closeLeaveDialog = useLeaveListStore((s) => s.closeLeaveDialog);
  const submitLeaveRequest = useLeaveListStore((s) => s.submitLeaveRequest);

  // Filter leaves
  const filteredLeaves = useMemo(() => {
    return leaves.filter((leave) => {
      // Filter by status
      if (filters.status !== 'all' && leave.status !== filters.status) {
        return false;
      }

      // Filter by type
      if (filters.type !== 'all' && leave.leaveType !== filters.type) {
        return false;
      }

      // Filter by year
      const leaveYear = new Date(leave.startDate).getFullYear();
      if (leaveYear !== filters.year) {
        return false;
      }

      return true;
    });
  }, [leaves, filters]);

  // Filter leaves by tab
  const getLeavesByTab = (tab: LeaveTab) => {
    switch (tab) {
      case 'pending':
        return filteredLeaves.filter((l) => l.status === LeaveStatus.PENDING);
      case 'approved':
        return filteredLeaves.filter((l) => l.status === LeaveStatus.APPROVED);
      case 'past':
        return filteredLeaves.filter(
          (l) =>
            l.status === LeaveStatus.REJECTED ||
            l.status === LeaveStatus.CANCELLED
        );
      default:
        return filteredLeaves;
    }
  };

  // Calculate stats
  const stats = useMemo(() => {
    const currentYearLeaves = leaves.filter(
      (leave) => new Date(leave.startDate).getFullYear() === new Date().getFullYear()
    );

    return {
      total: currentYearLeaves.length,
      pending: currentYearLeaves.filter((l) => l.status === 'PENDING').length,
      approved: currentYearLeaves.filter((l) => l.status === 'APPROVED').length,
      rejected: currentYearLeaves.filter((l) => l.status === 'REJECTED').length,
    };
  }, [leaves]);

  return {
    leaves: filteredLeaves,
    balances,
    stats,
    filters,
    setFilters,
    approvers,
    defaultApproverId,
    isLoading,
    activeTab,
    setActiveTab,
    getLeavesByTab,
    isApplyDialogOpen,
    editingLeave,
    openApplyDialog,
    openEditLeaveDialog,
    closeLeaveDialog,
    submitLeaveRequest,
  };
}
