/**
 * Leave Entity - API Functions
 * Get single leave by ID
 */

import { apiClient } from '@/shared/lib/api/client';
import type { Leave } from '../model/types';

export const getLeaveById = async (id: string): Promise<Leave> => {
  const { data } = await apiClient.get<Leave>(`/leaves/${id}`);
  return data;
};
