/**
 * Page: Dashboard Admin - Trends slice
 * Chart datasets: department breakdown, leave/WFH trends, overtime by week,
 * performance trends
 */

import type { StateCreator } from 'zustand';
import {
  departmentBreakdown,
  leaveWfhTrends,
  overtimeByWeek,
  performanceTrends,
  type DepartmentBreakdownEntry,
  type LeaveWfhTrendEntry,
  type OvertimeDepartmentEntry,
  type PerformanceTrendEntry,
} from '../../data';
import type { DashboardAdminState } from '../types';

export interface TrendsSlice {
  departmentBreakdown: DepartmentBreakdownEntry[];
  leaveWfhTrends: LeaveWfhTrendEntry[];
  overtimeByWeek: Record<string, OvertimeDepartmentEntry[]>;
  performanceTrends: PerformanceTrendEntry[];
  setDepartmentBreakdown: (data: DepartmentBreakdownEntry[]) => void;
  setLeaveWfhTrends: (data: LeaveWfhTrendEntry[]) => void;
  setOvertimeByWeek: (
    data: Record<string, OvertimeDepartmentEntry[]>
  ) => void;
  setPerformanceTrends: (data: PerformanceTrendEntry[]) => void;
}

export const createTrendsSlice: StateCreator<
  DashboardAdminState,
  [],
  [],
  TrendsSlice
> = (set) => ({
  departmentBreakdown,
  leaveWfhTrends,
  overtimeByWeek,
  performanceTrends,
  setDepartmentBreakdown: (data) => set({ departmentBreakdown: data }),
  setLeaveWfhTrends: (data) => set({ leaveWfhTrends: data }),
  setOvertimeByWeek: (data) => set({ overtimeByWeek: data }),
  setPerformanceTrends: (data) => set({ performanceTrends: data }),
});
