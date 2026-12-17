/**
 * Leave Entity - API Functions
 * Update leave request
 */

import { apiClient } from '@/shared/lib/api/client';
import type { Leave, UpdateLeaveDTO } from '../model/types';

export const updateLeave = async (
  id: string,
  data: UpdateLeaveDTO
): Promise<Leave> => {
  const { data: responseData } = await apiClient.put<Leave>(`/leaves/${id}`, data);
  return responseData;
};
