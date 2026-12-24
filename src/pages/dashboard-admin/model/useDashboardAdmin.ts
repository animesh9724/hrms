/**
 * Page: Dashboard Admin - Model hook
 * Aggregates the dashboard queries (React Query = source of truth)
 * and the per-request store (selectedWeek UI state).
 */

'use client';

import {
  useDashboardAlertsQuery,
  useDashboardMetricsQuery,
  useDashboardTrendsQuery,
  useDashboardWorkloadQuery,
} from './queries';
import { useDashboardAdminStore } from './store';

export function useDashboardAdmin() {
  const metricsQuery = useDashboardMetricsQuery();
  const trendsQuery = useDashboardTrendsQuery();
  const workloadQuery = useDashboardWorkloadQuery();
  const alertsQuery = useDashboardAlertsQuery();

  const selectedWeek = useDashboardAdminStore((s) => s.selectedWeek);
  const setSelectedWeek = useDashboardAdminStore((s) => s.setSelectedWeek);

  const queries = [
    metricsQuery,
    trendsQuery,
    workloadQuery,
    alertsQuery,
  ];

  return {
    orgUnitStats: metricsQuery.data?.orgUnitStats,
    missingPunchStats: metricsQuery.data?.missingPunchStats,
    departmentBreakdown: trendsQuery.data?.departmentBreakdown,
    leaveWfhTrends: trendsQuery.data?.leaveWfhTrends,
    overtimeByWeek: trendsQuery.data?.overtimeByWeek,
    capacityMetrics: trendsQuery.data?.capacityMetrics,
    performanceTrends: trendsQuery.data?.performanceTrends,
    projectStatus: workloadQuery.data?.projectStatus,
    supervisorWorkload: workloadQuery.data?.supervisorWorkload,
    resourceHealthSummary: workloadQuery.data?.resourceHealthSummary,
    missingPunchEmployees: alertsQuery.data?.missingPunchEmployees,
    selectedWeek,
    setSelectedWeek,
    isLoading: queries.some((q) => q.isLoading),
    isFetching: queries.some((q) => q.isFetching),
    isError: queries.some((q) => q.isError),
    dataUpdatedAt: Math.max(...queries.map((q) => q.dataUpdatedAt)),
    refetchAll: () => queries.forEach((q) => q.refetch()),
  };
}
