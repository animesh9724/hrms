/**
 * Leave Entity - API Functions
 * Create new leave request
 */

import { apiClient } from '@/shared/lib/api/client';
import type { Leave, CreateLeaveDTO } from '../model/types';

export const createLeave = async (data: CreateLeaveDTO): Promise<Leave> => {
  const { data: responseData } = await apiClient.post<Leave>('/leaves', data);
  return responseData;
};
