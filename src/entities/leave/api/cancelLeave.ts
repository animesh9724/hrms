/**
 * Leave Entity - API Functions
 * Cancel leave request
 */

import { apiClient } from '@/shared/lib/api/client';
import type { Leave, CancelLeaveDTO } from '../model/types';

export const cancelLeave = async (
  id: string,
  data: CancelLeaveDTO
): Promise<Leave> => {
  const { data: responseData } = await apiClient.put<Leave>(
    `/leaves/${id}/cancel`,
    data
  );
  return responseData;
};
