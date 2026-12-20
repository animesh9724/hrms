/**
 * Page: Employee List - Model hook
 * React Query is the source of truth for employee data (cached across
 * navigations); the per-request zustand store holds UI state only
 * (filters, selection, detail dialog).
 */

'use client';

import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import type { Employee } from '@/data/employees';
import { departments } from '@/data/departments';
import { employeeService } from '@/services';
import { useEmployeeListStore } from './store';
import type { EmployeeListFilters } from './store';

export const employeeListKeys = {
  all: ['employee-list'] as const,
  employees: () => [...employeeListKeys.all, 'employees'] as const,
};

export interface EmployeeStats {
  total: number;
  available: number;
  wfh: number;
  onLeave: number;
  unavailable: number;
}

export function useEmployeeList() {
  // --- Server state: React Query owns the data ---
  const {
    data: employees = [],
    isLoading,
    isFetching,
    error,
    refetch,
  } = useQuery({
    queryKey: employeeListKeys.employees(),
    queryFn: async () => {
      const response = await employeeService.getAll();
      if (!response.success) {
        throw new Error(response.error ?? 'Failed to fetch employees');
      }
      return response.data;
    },
  });

  // --- UI state: per-request zustand store ---
  const filters = useEmployeeListStore((s) => s.filters);
  const setFilters = useEmployeeListStore((s) => s.setFilters);
  const resetFilters = useEmployeeListStore((s) => s.resetFilters);
  const selectedEmployeeId = useEmployeeListStore((s) => s.selectedEmployeeId);
  const isDetailOpen = useEmployeeListStore((s) => s.isDetailOpen);
  const openEmployeeDetail = useEmployeeListStore((s) => s.openEmployeeDetail);
  const closeEmployeeDetail = useEmployeeListStore((s) => s.closeEmployeeDetail);

  const filteredEmployees = useMemo(() => {
    const {
      searchQuery,
      departmentId,
      availability,
      employmentType,
      sortBy,
      sortDirection,
    } = filters;

    const query = searchQuery.trim().toLowerCase();

    const filtered = employees.filter((emp) => {
      if (departmentId !== 'all' && emp.departmentId !== departmentId) {
        return false;
      }
      if (availability !== 'all' && emp.availability !== availability) {
        return false;
      }
      if (employmentType !== 'all' && emp.employmentType !== employmentType) {
        return false;
      }
      if (query) {
        return (
          emp.name.toLowerCase().includes(query) ||
          emp.email.toLowerCase().includes(query) ||
          emp.role.toLowerCase().includes(query)
        );
      }
      return true;
    });

    const direction = sortDirection === 'asc' ? 1 : -1;
    return [...filtered].sort((a, b) => {
      const aValue = a[sortBy];
      const bValue = b[sortBy];
      if (aValue === bValue) return 0;
      return (aValue > bValue ? 1 : -1) * direction;
    });
  }, [employees, filters]);

  const stats = useMemo<EmployeeStats>(() => {
    const count = (availability: Employee['availability']) =>
      employees.filter((e) => e.availability === availability).length;
    return {
      total: employees.length,
      available: count('available'),
      wfh: count('wfh'),
      onLeave: count('on-leave'),
      unavailable: count('unavailable'),
    };
  }, [employees]);

  const selectedEmployee =
    employees.find((e) => e.id === selectedEmployeeId) ?? null;

  const departmentOptions = useMemo(
    () => departments.map((d) => ({ id: d.id, name: d.name })),
    []
  );

  const employmentTypeOptions = useMemo(() => {
    const types = new Set(
      employees.map((e) => e.employmentType).filter(Boolean) as string[]
    );
    return Array.from(types).sort();
  }, [employees]);

  const updateFilters = (partial: Partial<EmployeeListFilters>) =>
    setFilters(partial);

  return {
    employees: filteredEmployees,
    totalCount: employees.length,
    stats,
    filters,
    setFilters: updateFilters,
    resetFilters,
    isLoading,
    isFetching,
    error: error instanceof Error ? error.message : null,
    refetch,
    selectedEmployee,
    isDetailOpen,
    openEmployeeDetail,
    closeEmployeeDetail,
    departmentOptions,
    employmentTypeOptions,
  };
}
