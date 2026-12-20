/**
 * Page: Dashboard Admin - UI slice
 * Local UI state: selected week for overtime drill-down
 */

import type { StateCreator } from 'zustand';
import type { DashboardAdminState } from '../types';

export interface UiSlice {
  selectedWeek: string;
  setSelectedWeek: (week: string) => void;
}

export const createUiSlice: StateCreator<
  DashboardAdminState,
  [],
  [],
  UiSlice
> = (set) => ({
  selectedWeek: 'W4', // Default to latest week
  setSelectedWeek: (week) => set({ selectedWeek: week }),
});
