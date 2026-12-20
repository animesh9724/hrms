/**
 * Page: Leave List - Leaves slice
 * Holds leave requests, balances and approvers
 */

import type { StateCreator } from 'zustand';
import type {
  Leave,
  LeaveBalanceByType,
} from '@/entities/leave/model/types';
import {
  approvers as mockApprovers,
  defaultApproverId,
  initialLeaves,
  leaveBalances,
} from '../../mock-data';
import type { Approver } from '../../types';
import type { LeaveListState } from '../types';

export interface LeavesSlice {
  leaves: Leave[];
  balances: LeaveBalanceByType[];
  approvers: Approver[];
  defaultApproverId: string;
  selectedLeave: Leave | null;
  isLoading: boolean;
  setLeaves: (leaves: Leave[]) => void;
  addLeave: (leave: Leave) => void;
  updateLeave: (id: string, updates: Partial<Leave>) => void;
  removeLeave: (id: string) => void;
  selectLeave: (leave: Leave | null) => void;
  setLoading: (loading: boolean) => void;
}

export const createLeavesSlice: StateCreator<
  LeaveListState,
  [],
  [],
  LeavesSlice
> = (set) => ({
  leaves: initialLeaves,
  balances: leaveBalances,
  approvers: mockApprovers,
  defaultApproverId,
  selectedLeave: null,
  isLoading: false,
  setLeaves: (leaves) => set({ leaves }),
  addLeave: (leave) =>
    set((state) => ({ leaves: [leave, ...state.leaves] })),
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
  selectLeave: (leave) => set({ selectedLeave: leave }),
  setLoading: (isLoading) => set({ isLoading }),
});
