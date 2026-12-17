/**
 * Leave Entity - API Functions
 * Get employee leave balance
 */

import { apiClient } from '@/shared/lib/api/client';
import type { LeaveBalance } from '../model/types';

export const getLeaveBalance = async (
  employeeId: string,
  year?: number
): Promise<LeaveBalance> => {
  const { data } = await apiClient.get<LeaveBalance>(
    `/employees/${employeeId}/leave-balance`,
    { params: { year } }
  );
  return data;
};
