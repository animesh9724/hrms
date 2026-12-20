/**
 * Page: Employee List - Selection slice
 * Tracks the selected employee and the detail dialog visibility
 */

import type { StateCreator } from 'zustand';
import type { EmployeeListState } from '../types';

export interface SelectionSlice {
  selectedEmployeeId: string | null;
  isDetailOpen: boolean;
  selectEmployee: (id: string | null) => void;
  openEmployeeDetail: (id: string) => void;
  closeEmployeeDetail: () => void;
}

export const createSelectionSlice: StateCreator<
  EmployeeListState,
  [],
  [],
  SelectionSlice
> = (set) => ({
  selectedEmployeeId: null,
  isDetailOpen: false,
  selectEmployee: (id) => set({ selectedEmployeeId: id }),
  openEmployeeDetail: (id) =>
    set({ selectedEmployeeId: id, isDetailOpen: true }),
  closeEmployeeDetail: () =>
    set({ selectedEmployeeId: null, isDetailOpen: false }),
});
