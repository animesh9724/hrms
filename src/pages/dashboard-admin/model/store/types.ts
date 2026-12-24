/**
 * Page: Dashboard Admin - Store types
 * Combined state assembled from slices.
 * NOTE: dashboard data lives in React Query (source of truth);
 * this store only holds UI state (selected week, etc.).
 */

import type { UiSlice } from './slices/uiSlice';

export type DashboardAdminState = UiSlice;
