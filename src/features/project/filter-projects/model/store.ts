/**
 * Feature: Filter Projects - Filter Store
 * State management for project filtering
 */

import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { ProjectStatus } from '@/entities/project';

export interface ProjectFilters {
  // Status filter
  statuses: ProjectStatus[];
  
  // Search query
  searchQuery: string;
  
  // Department filter
  departments: string[];
  
  // Supervisor filter
  supervisors: string[];
}

interface FilterProjectsState {
  filters: ProjectFilters;
  
  // Actions
  setStatuses: (statuses: ProjectStatus[]) => void;
  setSearchQuery: (query: string) => void;
  setDepartments: (departments: string[]) => void;
  setSupervisors: (supervisors: string[]) => void;
  clearFilters: () => void;
  resetFilters: () => void;
}

const defaultFilters: ProjectFilters = {
  statuses: [],
  searchQuery: '',
  departments: [],
  supervisors: [],
};

export const useFilterProjectsStore = create<FilterProjectsState>()(
  devtools(
    (set) => ({
      filters: defaultFilters,
      
      setStatuses: (statuses) =>
        set((state) => ({
          filters: { ...state.filters, statuses },
        })),
      
      setSearchQuery: (searchQuery) =>
        set((state) => ({
          filters: { ...state.filters, searchQuery },
        })),
      
      setDepartments: (departments) =>
        set((state) => ({
          filters: { ...state.filters, departments },
        })),
      
      setSupervisors: (supervisors) =>
        set((state) => ({
          filters: { ...state.filters, supervisors },
        })),
      
      clearFilters: () =>
        set({
          filters: defaultFilters,
        }),
      
      resetFilters: () =>
        set({
          filters: defaultFilters,
        }),
    }),
    { name: 'FilterProjectsStore' }
  )
);
