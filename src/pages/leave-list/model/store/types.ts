/**
 * Page: Leave List - Store types
 * Combined state assembled from slices
 */

import type { LeavesSlice } from './slices/leavesSlice';
import type { FiltersSlice } from './slices/filtersSlice';
import type { DialogSlice } from './slices/dialogSlice';

export type LeaveListState = LeavesSlice & FiltersSlice & DialogSlice;
