/**
 * Page: Dashboard Admin - Queries
 * React Query is the source of truth for dashboard data.
 *
 * Each section is a separate query so they cache, load and refetch
 * independently (performant: sections render as their data arrives,
 * and a slow endpoint never blocks the whole page). `refetchInterval`
 * keeps the dashboard near-real-time; `initialData` gives instant
 * paint while a background refetch runs.
 *
 * TODO(api): replace each queryFn with the real endpoint call —
 * the UI already handles loading/refetch states.
 */

'use client';

import { useQuery } from '@tanstack/react-query';
import {
  capacityMetrics,
  departmentBreakdown,
  leaveWfhTrends,
  missingPunchEmployees,
  missingPunchStats,
  orgUnitStats,
  overtimeByWeek,
  performanceTrends,
  projectStatus,
  resourceHealthSummary,
  supervisorWorkload,
} from './data';
import type {
  CapacityMetrics,
  DepartmentBreakdownEntry,
  LeaveWfhTrendEntry,
  MissingPunchEmployee,
  MissingPunchStats,
  OrgUnitStats,
  OvertimeDepartmentEntry,
  PerformanceTrendEntry,
  ProjectStatusEntry,
  ResourceHealthSummary,
  SupervisorWorkloadEntry,
} from './data';

/** Near-real-time refresh cadence for dashboard widgets */
const REFRESH_INTERVAL = 30_000;
const STALE_TIME = 15_000;

export const dashboardKeys = {
  all: ['dashboard-admin'] as const,
  metrics: () => [...dashboardKeys.all, 'metrics'] as const,
  trends: () => [...dashboardKeys.all, 'trends'] as const,
  workload: () => [...dashboardKeys.all, 'workload'] as const,
  alerts: () => [...dashboardKeys.all, 'alerts'] as const,
};

export interface DashboardMetrics {
  orgUnitStats: OrgUnitStats;
  missingPunchStats: MissingPunchStats;
}

export interface DashboardTrends {
  departmentBreakdown: DepartmentBreakdownEntry[];
  leaveWfhTrends: LeaveWfhTrendEntry[];
  overtimeByWeek: Record<string, OvertimeDepartmentEntry[]>;
  capacityMetrics: CapacityMetrics;
  performanceTrends: PerformanceTrendEntry[];
}

export interface DashboardWorkload {
  projectStatus: ProjectStatusEntry[];
  supervisorWorkload: SupervisorWorkloadEntry[];
  resourceHealthSummary: ResourceHealthSummary;
}

export interface DashboardAlerts {
  missingPunchEmployees: MissingPunchEmployee[];
}

const fetchMetrics = async (): Promise<DashboardMetrics> => {
  // TODO(api): GET /dashboard/metrics
  return { orgUnitStats, missingPunchStats };
};

const fetchTrends = async (): Promise<DashboardTrends> => {
  // TODO(api): GET /dashboard/trends
  return {
    departmentBreakdown,
    leaveWfhTrends,
    overtimeByWeek,
    capacityMetrics,
    performanceTrends,
  };
};

const fetchWorkload = async (): Promise<DashboardWorkload> => {
  // TODO(api): GET /dashboard/workload
  return { projectStatus, supervisorWorkload, resourceHealthSummary };
};

const fetchAlerts = async (): Promise<DashboardAlerts> => {
  // TODO(api): GET /dashboard/alerts
  return { missingPunchEmployees };
};

const sharedOptions = {
  staleTime: STALE_TIME,
  refetchInterval: REFRESH_INTERVAL,
  refetchIntervalInBackground: false,
} as const;

export const useDashboardMetricsQuery = () =>
  useQuery({
    queryKey: dashboardKeys.metrics(),
    queryFn: fetchMetrics,
    initialData: () => ({ orgUnitStats, missingPunchStats }),
    ...sharedOptions,
  });

export const useDashboardTrendsQuery = () =>
  useQuery({
    queryKey: dashboardKeys.trends(),
    queryFn: fetchTrends,
    initialData: () => ({
      departmentBreakdown,
      leaveWfhTrends,
      overtimeByWeek,
      capacityMetrics,
      performanceTrends,
    }),
    ...sharedOptions,
  });

export const useDashboardWorkloadQuery = () =>
  useQuery({
    queryKey: dashboardKeys.workload(),
    queryFn: fetchWorkload,
    initialData: () => ({
      projectStatus,
      supervisorWorkload,
      resourceHealthSummary,
    }),
    ...sharedOptions,
  });

export const useDashboardAlertsQuery = () =>
  useQuery({
    queryKey: dashboardKeys.alerts(),
    queryFn: fetchAlerts,
    initialData: () => ({ missingPunchEmployees }),
    ...sharedOptions,
  });
