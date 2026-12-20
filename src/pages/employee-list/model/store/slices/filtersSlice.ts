/**
 * Page: Employee List - Filters slice
 * Search, department, availability, employment type and sorting state
 */

import type { StateCreator } from 'zustand';
import type { Employee } from '@/data/employees';
import type { EmployeeListState } from '../types';

export type AvailabilityFilter = 'all' | Employee['availability'];
export type SortField = 'name' | 'role' | 'joiningDate';
export type SortDirection = 'asc' | 'desc';

export interface EmployeeListFilters {
  searchQuery: string;
  departmentId: string;
  availability: AvailabilityFilter;
  employmentType: string;
  sortBy: SortField;
  sortDirection: SortDirection;
}

export const defaultEmployeeListFilters: EmployeeListFilters = {
  searchQuery: '',
  departmentId: 'all',
  availability: 'all',
  employmentType: 'all',
  sortBy: 'name',
  sortDirection: 'asc',
};

export interface FiltersSlice {
  filters: EmployeeListFilters;
  setFilters: (filters: Partial<EmployeeListFilters>) => void;
  resetFilters: () => void;
}

export const createFiltersSlice: StateCreator<
  EmployeeListState,
  [],
  [],
  FiltersSlice
> = (set) => ({
  filters: defaultEmployeeListFilters,
  setFilters: (filters) =>
    set((state) => ({
      filters: { ...state.filters, ...filters },
    })),
  resetFilters: () => set({ filters: defaultEmployeeListFilters }),
});
