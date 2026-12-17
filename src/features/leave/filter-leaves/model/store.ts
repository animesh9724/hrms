/**
 * Feature: Filter Leaves - Filter Store
 * State management for leave filtering
 */

import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { LeaveStatus, LeaveType } from '@/entities/leave';

export interface LeaveFilters {
  // Date range
  startDate: string | null;
  endDate: string | null;
  
  // Status filter
  statuses: LeaveStatus[];
  
  // Type filter
  leaveTypes: LeaveType[];
  
  // Employee filter (for supervisors/admins)
  employeeIds: string[];
  
  // Search query
  searchQuery: string;
}

interface FilterLeavesState {
  filters: LeaveFilters;
  
  // Actions
  setDateRange: (startDate: string | null, endDate: string | null) => void;
  setStatuses: (statuses: LeaveStatus[]) => void;
  setLeaveTypes: (leaveTypes: LeaveType[]) => void;
  setEmployeeIds: (employeeIds: string[]) => void;
  setSearchQuery: (query: string) => void;
  clearFilters: () => void;
  resetFilters: () => void;
}

const defaultFilters: LeaveFilters = {
  startDate: null,
  endDate: null,
  statuses: [],
  leaveTypes: [],
  employeeIds: [],
  searchQuery: '',
};

export const useFilterLeavesStore = create<FilterLeavesState>()(
  devtools(
    persist(
      (set) => ({
        filters: defaultFilters,

        setDateRange: (startDate, endDate) =>
          set((state) => ({
            filters: { ...state.filters, startDate, endDate },
          })),

        setStatuses: (statuses) =>
          set((state) => ({
            filters: { ...state.filters, statuses },
          })),

        setLeaveTypes: (leaveTypes) =>
          set((state) => ({
            filters: { ...state.filters, leaveTypes },
          })),

        setEmployeeIds: (employeeIds) =>
          set((state) => ({
            filters: { ...state.filters, employeeIds },
          })),

        setSearchQuery: (searchQuery) =>
          set((state) => ({
            filters: { ...state.filters, searchQuery },
          })),

        clearFilters: () =>
          set({ filters: defaultFilters }),

        resetFilters: () =>
          set({ filters: defaultFilters }),
      }),
      { name: 'FilterLeavesStore' }
    ),
    { name: 'FilterLeavesStore' }
  )
);
