/**
 * WFH Entity - Selectors
 * Derived state and computed values
 */

import type { Wfh, WfhStatus } from './types';

/**
 * Filter WFH requests by status
 */
export const selectWfhByStatus = (wfhs: Wfh[], status: WfhStatus): Wfh[] => {
  return wfhs.filter((wfh) => wfh.status === status);
};

/**
 * Get pending WFH requests
 */
export const selectPendingWfhs = (wfhs: Wfh[]): Wfh[] => {
  return wfhs.filter((wfh) => wfh.status === 'PENDING');
};

/**
 * Get approved WFH requests
 */
export const selectApprovedWfhs = (wfhs: Wfh[]): Wfh[] => {
  return wfhs.filter((wfh) => wfh.status === 'APPROVED');
};

/**
 * Get upcoming WFH requests (approved and in future)
 */
export const selectUpcomingWfhs = (wfhs: Wfh[]): Wfh[] => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return wfhs
    .filter(
      (wfh) =>
        wfh.status === 'APPROVED' && new Date(wfh.startDate) >= today
    )
    .sort(
      (a, b) =>
        new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
    );
};

/**
 * Get WFH requests for a specific employee
 */
export const selectWfhByEmployee = (
  wfhs: Wfh[],
  employeeId: string
): Wfh[] => {
  return wfhs.filter((wfh) => wfh.employeeId === employeeId);
};

/**
 * Get WFH requests pending approval by specific approver
 */
export const selectWfhPendingApproval = (
  wfhs: Wfh[],
  approverId: string
): Wfh[] => {
  return wfhs.filter(
    (wfh) => wfh.status === 'PENDING' && wfh.approverId === approverId
  );
};

/**
 * Get WFH requests within date range
 */
export const selectWfhByDateRange = (
  wfhs: Wfh[],
  startDate: Date,
  endDate: Date
): Wfh[] => {
  return wfhs.filter((wfh) => {
    const wfhStart = new Date(wfh.startDate);
    const wfhEnd = new Date(wfh.endDate);
    return wfhStart <= endDate && wfhEnd >= startDate;
  });
};

/**
 * Get active WFH requests (currently in progress)
 */
export const selectActiveWfhs = (wfhs: Wfh[]): Wfh[] => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return wfhs.filter((wfh) => {
    const start = new Date(wfh.startDate);
    const end = new Date(wfh.endDate);
    start.setHours(0, 0, 0, 0);
    end.setHours(0, 0, 0, 0);
    return wfh.status === 'APPROVED' && start <= today && end >= today;
  });
};

/**
 * Get total WFH days for an employee
 */
export const selectTotalWfhDays = (
  wfhs: Wfh[],
  employeeId: string,
  year?: number
): number => {
  const filteredWfhs = wfhs.filter((wfh) => {
    const matchesEmployee = wfh.employeeId === employeeId;
    const isApproved = wfh.status === 'APPROVED';
    
    if (!year) return matchesEmployee && isApproved;
    
    const wfhYear = new Date(wfh.startDate).getFullYear();
    return matchesEmployee && isApproved && wfhYear === year;
  });

  return filteredWfhs.reduce((total, wfh) => total + wfh.totalDays, 0);
};

/**
 * Get WFH statistics
 */
export const selectWfhStats = (wfhs: Wfh[]) => {
  const today = new Date();
  const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  const startOfWeek = new Date(today);
  startOfWeek.setDate(today.getDate() - today.getDay());

  return {
    total: wfhs.length,
    pending: wfhs.filter((w) => w.status === 'PENDING').length,
    approved: wfhs.filter((w) => w.status === 'APPROVED').length,
    rejected: wfhs.filter((w) => w.status === 'REJECTED').length,
    cancelled: wfhs.filter((w) => w.status === 'CANCELLED').length,
    thisMonth: wfhs.filter(
      (w) => new Date(w.createdAt) >= startOfMonth
    ).length,
    thisWeek: wfhs.filter(
      (w) => new Date(w.createdAt) >= startOfWeek
    ).length,
    today: wfhs.filter(
      (w) => new Date(w.createdAt).toDateString() === today.toDateString()
    ).length,
  };
};

/**
 * Check if employee has overlapping WFH
 */
export const hasOverlappingWfh = (
  wfhs: Wfh[],
  employeeId: string,
  startDate: Date,
  endDate: Date,
  excludeWfhId?: string
): boolean => {
  return wfhs.some((wfh) => {
    if (wfh.id === excludeWfhId) return false;
    if (wfh.employeeId !== employeeId) return false;
    if (wfh.status === 'REJECTED' || wfh.status === 'CANCELLED') return false;

    const wfhStart = new Date(wfh.startDate);
    const wfhEnd = new Date(wfh.endDate);

    return wfhStart <= endDate && wfhEnd >= startDate;
  });
};

/**
 * Sort WFH requests
 */
export const sortWfhs = (
  wfhs: Wfh[],
  sortBy: 'date' | 'status' | 'employee' = 'date',
  order: 'asc' | 'desc' = 'desc'
): Wfh[] => {
  const sorted = [...wfhs].sort((a, b) => {
    switch (sortBy) {
      case 'date':
        return new Date(a.startDate).getTime() - new Date(b.startDate).getTime();
      case 'status':
        return a.status.localeCompare(b.status);
      case 'employee':
        return (a.employeeName || '').localeCompare(b.employeeName || '');
      default:
        return 0;
    }
  });

  return order === 'desc' ? sorted.reverse() : sorted;
};

/**
 * Group WFH requests by month
 */
export const groupWfhByMonth = (
  wfhs: Wfh[]
): Record<string, Wfh[]> => {
  return wfhs.reduce((groups, wfh) => {
    const date = new Date(wfh.startDate);
    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    
    if (!groups[monthKey]) {
      groups[monthKey] = [];
    }
    groups[monthKey].push(wfh);
    
    return groups;
  }, {} as Record<string, Wfh[]>);
};

/**
 * Get WFH summary for employee
 */
export const getEmployeeWfhSummary = (
  wfhs: Wfh[],
  employeeId: string,
  year?: number
) => {
  const employeeWfhs = selectWfhByEmployee(wfhs, employeeId);
  const filteredWfhs = year
    ? employeeWfhs.filter(
        (w) => new Date(w.startDate).getFullYear() === year
      )
    : employeeWfhs;

  return {
    total: filteredWfhs.length,
    totalDays: filteredWfhs.reduce((sum, w) => sum + w.totalDays, 0),
    approved: filteredWfhs.filter((w) => w.status === 'APPROVED').length,
    pending: filteredWfhs.filter((w) => w.status === 'PENDING').length,
    rejected: filteredWfhs.filter((w) => w.status === 'REJECTED').length,
    cancelled: filteredWfhs.filter((w) => w.status === 'CANCELLED').length,
    approvedDays: filteredWfhs
      .filter((w) => w.status === 'APPROVED')
      .reduce((sum, w) => sum + w.totalDays, 0),
  };
};
