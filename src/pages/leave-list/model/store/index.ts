'use client';

/**
 * Page: Leave List - Store
 * Per-request Zustand store composed from slices.
 * A fresh store is created per page mount via StoreProvider.
 */

import { createStore } from 'zustand';
import { createStoreContext } from '@/shared/store/create-store-context';
import type { LeaveListState } from './types';
import { createLeavesSlice } from './slices/leavesSlice';
import { createFiltersSlice } from './slices/filtersSlice';
import { createDialogSlice } from './slices/dialogSlice';

export const createLeaveListStore = () =>
  createStore<LeaveListState>()((...a) => ({
    ...createLeavesSlice(...a),
    ...createFiltersSlice(...a),
    ...createDialogSlice(...a),
  }));

export const {
  StoreProvider: LeaveListStoreProvider,
  useStoreContext: useLeaveListStore,
} = createStoreContext<LeaveListState>(createLeaveListStore);

export type { LeaveListState } from './types';
export type { LeaveFilters, LeaveTab, LeaveRequestPayload, Approver } from '../types';
export { defaultLeaveFilters } from './slices/filtersSlice';
