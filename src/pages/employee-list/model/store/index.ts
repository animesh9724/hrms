'use client';

/**
 * Page: Employee List - Store
 * Per-request Zustand store composed from slices.
 * A fresh store is created per page mount via StoreProvider.
 * Server data (employees) is owned by React Query, not this store.
 */

import { createStore } from 'zustand';
import { createStoreContext } from '@/shared/store/create-store-context';
import type { EmployeeListState } from './types';
import { createFiltersSlice } from './slices/filtersSlice';
import { createSelectionSlice } from './slices/selectionSlice';

export const createEmployeeListStore = () =>
  createStore<EmployeeListState>()((...a) => ({
    ...createFiltersSlice(...a),
    ...createSelectionSlice(...a),
  }));

export const {
  StoreProvider: EmployeeListStoreProvider,
  useStoreContext: useEmployeeListStore,
} = createStoreContext<EmployeeListState>(createEmployeeListStore);

export type { EmployeeListState } from './types';
export type {
  EmployeeListFilters,
  AvailabilityFilter,
  SortField,
  SortDirection,
} from './slices/filtersSlice';
