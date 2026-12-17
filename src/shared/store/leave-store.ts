/**
 * Leave store
 * Zustand store extracted from entities layer.
 */

import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import type { Leave, LeaveBalance, LeaveStats, LeaveFilters } from '@/entities/leave/model/types';

export interface LeaveStore {
  leaves: Leave[];
  selectedLeave: Leave | null;
  leaveBalance: LeaveBalance | null;
  leaveStats: LeaveStats | null;
  filters: LeaveFilters;
  isLoading: boolean;
  error: string | null;
  setLeaves: (leaves: Leave[]) => void;
  setSelectedLeave: (leave: Leave | null) => void;
  setLeaveBalance: (balance: LeaveBalance | null) => void;
  setLeaveStats: (stats: LeaveStats | null) => void;
  setFilters: (filters: LeaveFilters) => void;
  addLeave: (leave: Leave) => void;
  updateLeave: (id: string, updates: Partial<Leave>) => void;
  removeLeave: (id: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

const initialState = {
  leaves: [],
  selectedLeave: null,
  leaveBalance: null,
  leaveStats: null,
  filters: {},
  isLoading: false,
  error: null,
};

export const useLeaveStore = create<LeaveStore>()(
  devtools(
    persist(
      (set) => ({
        ...initialState,
        setLeaves: (leaves) => set({ leaves }),
        setSelectedLeave: (leave) => set({ selectedLeave: leave }),
        setLeaveBalance: (balance) => set({ leaveBalance: balance }),
        setLeaveStats: (stats) => set({ leaveStats: stats }),
        setFilters: (filters) => set({ filters }),
        addLeave: (leave) =>
          set((state) => ({
            leaves: [leave, ...state.leaves],
          })),
        updateLeave: (id, updates) =>
          set((state) => ({
            leaves: state.leaves.map((leave) =>
              leave.id === id ? { ...leave, ...updates } : leave
            ),
            selectedLeave:
              state.selectedLeave?.id === id
                ? { ...state.selectedLeave, ...updates }
                : state.selectedLeave,
          })),
        removeLeave: (id) =>
          set((state) => ({
            leaves: state.leaves.filter((leave) => leave.id !== id),
          })),
        setLoading: (loading) => set({ isLoading: loading }),
        setError: (error) => set({ error }),
        reset: () => set(initialState),
      }),
      {
        name: 'leave-store',
        partialize: (state) => ({
          filters: state.filters,
        }),
      }
    ),
    { name: 'LeaveStore' }
  )
);
