/**
 * Leave Entity - API Functions
 * Approve leave request
 */

import { apiClient } from '@/shared/lib/api/client';
import type { Leave, ApproveLeaveDTO } from '../model/types';

export const approveLeave = async (
  id: string,
  data: ApproveLeaveDTO
): Promise<Leave> => {
  const { data: responseData } = await apiClient.put<Leave>(
    `/leaves/${id}/approve`,
    data
  );
  return responseData;
};
