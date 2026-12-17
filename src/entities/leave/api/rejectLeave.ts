/**
 * Leave Entity - API Functions
 * Reject leave request
 */

import { apiClient } from '@/shared/lib/api/client';
import type { Leave, RejectLeaveDTO } from '../model/types';

export const rejectLeave = async (
  id: string,
  data: RejectLeaveDTO
): Promise<Leave> => {
  const { data: responseData } = await apiClient.put<Leave>(
    `/leaves/${id}/reject`,
    data
  );
  return responseData;
};
