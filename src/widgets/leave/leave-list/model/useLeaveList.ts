/**
 * Widget: Leave List - Business Logic
 * Hook for fetching and managing leave list data
 */

import { useQuery } from '@tanstack/react-query';
import { getLeaves } from '@/entities/leave';
import { useFilteredLeaves } from '@/features/leave/filter-leaves';
import type { Leave, LeaveStatus } from '@/entities/leave';
import type { LeaveFilters } from '@/features/leave/filter-leaves';

interface UseLeaveListOptions {
  employeeId?: string;
  supervisorId?: string;
  projectId?: string;
  organizationWide?: boolean;
  filters?: Partial<LeaveFilters>;
  limit?: number;
  sortBy?: 'startDate' | 'endDate' | 'status' | 'leaveType';
  sortOrder?: 'asc' | 'desc';
}

/**
 * Hook to fetch and manage leave list
 */
export const useLeaveList = (options: UseLeaveListOptions) => {
  const {
    employeeId,
    supervisorId,
    projectId,
    organizationWide,
    filters = {},
    limit,
    sortBy = 'startDate',
    sortOrder = 'desc',
  } = options;

  // Build query key based on context
  const queryKey = ['leaves', {
    employeeId,
    supervisorId,
    projectId,
    organizationWide,
    filters,
  }];

  const query = useQuery({
    queryKey,
    queryFn: async () => {
      // Determine which API to call based on context
      if (employeeId) {
        return getLeaves({ employeeId, ...filters });
      }
      if (supervisorId) {
        return getLeaves({ supervisorId, ...filters });
      }
      if (projectId) {
        return getLeaves({ projectId, ...filters });
      }
      if (organizationWide) {
        return getLeaves({ organizationWide: true, ...filters });
      }
      return [];
    },
    enabled: !!(employeeId || supervisorId || projectId || organizationWide),
    staleTime: 2 * 60 * 1000, // 2 minutes
  });

  // Sort leaves
  const sortedLeaves = query.data ? sortLeaves(query.data, sortBy, sortOrder) : [];

  // Apply limit if specified
  const limitedLeaves = limit ? sortedLeaves.slice(0, limit) : sortedLeaves;

  return {
    leaves: limitedLeaves,
    totalCount: query.data?.length || 0,
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
  };
};

/**
 * Sort leaves by field
 */
const sortLeaves = (
  leaves: Leave[],
  sortBy: string,
  sortOrder: 'asc' | 'desc'
): Leave[] => {
  const sorted = [...leaves].sort((a, b) => {
    let comparison = 0;

    switch (sortBy) {
      case 'startDate':
        comparison = new Date(a.startDate).getTime() - new Date(b.startDate).getTime();
        break;
      case 'endDate':
        comparison = new Date(a.endDate).getTime() - new Date(b.endDate).getTime();
        break;
      case 'status':
        comparison = a.status.localeCompare(b.status);
        break;
      case 'leaveType':
        comparison = a.leaveType.localeCompare(b.leaveType);
        break;
      default:
        comparison = 0;
    }

    return sortOrder === 'asc' ? comparison : -comparison;
  });

  return sorted;
};

/**
 * Group leaves by field
 */
export const groupLeaves = (
  leaves: Leave[],
  groupBy: 'employee' | 'orgUnit' | 'leaveType' | 'status'
): Record<string, Leave[]> => {
  return leaves.reduce((groups, leave) => {
    let key: string;

    switch (groupBy) {
      case 'employee':
        key = leave.employeeId;
        break;
      case 'orgUnit':
        key = leave.employeeId; // Would need to fetch employee.orgUnitId
        break;
      case 'leaveType':
        key = leave.leaveType;
        break;
      case 'status':
        key = leave.status;
        break;
      default:
        key = 'default';
    }

    if (!groups[key]) {
      groups[key] = [];
    }
    groups[key].push(leave);

    return groups;
  }, {} as Record<string, Leave[]>);
};

/**
 * Calculate leave statistics
 */
export const calculateLeaveStats = (leaves: Leave[]) => {
  const total = leaves.length;
  const pending = leaves.filter(l => l.status === 'PENDING').length;
  const approved = leaves.filter(l => l.status === 'APPROVED').length;
  const rejected = leaves.filter(l => l.status === 'REJECTED').length;
  const cancelled = leaves.filter(l => l.status === 'CANCELLED').length;

  return {
    total,
    pending,
    approved,
    rejected,
    cancelled,
  };
};
