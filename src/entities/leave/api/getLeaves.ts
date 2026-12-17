/**
 * Leave Entity - API Functions
 * Get list of leaves
 */

import { apiClient } from '@/shared/lib/api/client';
import type { Leave } from '../model/types';
import type { LeaveFiltersInput } from '../model/schema';

export interface GetLeavesResponse {
  data: Leave[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export const getLeaves = async (
  filters?: Partial<LeaveFiltersInput>
): Promise<GetLeavesResponse> => {
  const { data } = await apiClient.get<GetLeavesResponse>('/leaves', {
    params: filters,
  });
  return data;
};
