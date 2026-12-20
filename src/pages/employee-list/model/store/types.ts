/**
 * Page: Employee List - Store types
 * Combined state assembled from slices.
 * NOTE: employee data itself lives in React Query (source of truth);
 * this store only holds UI state (filters, selection).
 */

import type { FiltersSlice } from './slices/filtersSlice';
import type { SelectionSlice } from './slices/selectionSlice';

export type EmployeeListState = FiltersSlice & SelectionSlice;
