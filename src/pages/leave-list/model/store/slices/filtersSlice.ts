/**
 * Page: Leave List - Filters slice
 * Status/type/year filters and the active tab
 */

import type { StateCreator } from 'zustand';
import type { LeaveFilters, LeaveTab } from '../../types';
import type { LeaveListState } from '../types';

export const defaultLeaveFilters: LeaveFilters = {
  status: 'all',
  type: 'all',
  year: new Date().getFullYear(),
};

export interface FiltersSlice {
  filters: LeaveFilters;
  activeTab: LeaveTab;
  setFilters: (filters: Partial<LeaveFilters>) => void;
  resetFilters: () => void;
  setActiveTab: (tab: LeaveTab) => void;
}

export const createFiltersSlice: StateCreator<
  LeaveListState,
  [],
  [],
  FiltersSlice
> = (set) => ({
  filters: defaultLeaveFilters,
  activeTab: 'pending',
  setFilters: (filters) =>
    set((state) => ({
      filters: { ...state.filters, ...filters },
    })),
  resetFilters: () => set({ filters: defaultLeaveFilters }),
  setActiveTab: (activeTab) => set({ activeTab }),
});
