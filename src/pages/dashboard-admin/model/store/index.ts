'use client';

/**
 * Page: Dashboard Admin - Store
 * Per-request Zustand store composed from slices.
 * A fresh store is created per page mount via StoreProvider.
 * Dashboard data is owned by React Query, not this store.
 */

import { createStore } from 'zustand';
import { createStoreContext } from '@/shared/store/create-store-context';
import type { DashboardAdminState } from './types';
import { createUiSlice } from './slices/uiSlice';

export const createDashboardAdminStore = () =>
  createStore<DashboardAdminState>()((...a) => ({
    ...createUiSlice(...a),
  }));

export const {
  StoreProvider: DashboardAdminStoreProvider,
  useStoreContext: useDashboardAdminStore,
} = createStoreContext<DashboardAdminState>(createDashboardAdminStore);

export type { DashboardAdminState } from './types';
