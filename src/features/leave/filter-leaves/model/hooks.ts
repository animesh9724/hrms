/**
 * Feature: Filter Leaves - Business Logic Hooks
 * Hooks for filtering leaves
 */

import { useMemo } from 'react';
import { useFilterLeavesStore } from './store';
import type { Leave } from '@/entities/leave';

/**
 * Hook to get current filters
 */
export const useLeaveFilters = () => {
  const { filters, setDateRange, setStatuses, setLeaveTypes, setEmployeeIds, setSearchQuery, clearFilters } = useFilterLeavesStore();
  
  return {
    filters,
    setDateRange,
    setStatuses,
    setLeaveTypes,
    setEmployeeIds,
    setSearchQuery,
    clearFilters,
  };
};

/**
 * Hook to filter leaves based on current filter state
 */
export const useFilteredLeaves = (leaves: Leave[]) => {
  const { filters } = useFilterLeavesStore();
  
  const filteredLeaves = useMemo(() => {
    let result = [...leaves];
    
    // Filter by status
    if (filters.statuses.length > 0) {
      result = result.filter((leave) => filters.statuses.includes(leave.status));
    }
    
    // Filter by leave type
    if (filters.leaveTypes.length > 0) {
      result = result.filter((leave) => filters.leaveTypes.includes(leave.leaveType));
    }
    
    // Filter by employee IDs
    if (filters.employeeIds.length > 0) {
      result = result.filter((leave) => filters.employeeIds.includes(leave.employeeId));
    }
    
    // Filter by date range
    if (filters.startDate) {
      result = result.filter((leave) => new Date(leave.startDate) >= new Date(filters.startDate!));
    }
    
    if (filters.endDate) {
      result = result.filter((leave) => new Date(leave.endDate) <= new Date(filters.endDate!));
    }
    
    // Filter by search query (searches in reason and comments)
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      result = result.filter(
        (leave) =>
          leave.reason?.toLowerCase().includes(query) ||
          leave.comments?.toLowerCase().includes(query)
      );
    }
    
    return result;
  }, [leaves, filters]);
  
  return filteredLeaves;
};

/**
 * Hook to check if any filters are active
 */
export const useHasActiveFilters = () => {
  const { filters } = useFilterLeavesStore();
  
  return (
    filters.statuses.length > 0 ||
    filters.leaveTypes.length > 0 ||
    filters.employeeIds.length > 0 ||
    filters.startDate !== null ||
    filters.endDate !== null ||
    filters.searchQuery !== ''
  );
};
