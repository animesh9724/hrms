/**
 * Page: Dashboard Admin - Store types
 * Combined state assembled from slices
 */

import type { MetricsSlice } from './slices/metricsSlice';
import type { WorkloadSlice } from './slices/workloadSlice';
import type { TrendsSlice } from './slices/trendsSlice';
import type { UiSlice } from './slices/uiSlice';

export type DashboardAdminState = MetricsSlice &
  WorkloadSlice &
  TrendsSlice &
  UiSlice;
