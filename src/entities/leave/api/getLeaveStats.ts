/**
 * Leave Entity - API Functions
 * Get leave statistics
 */

import { apiClient } from '@/shared/lib/api/client';
import type { LeaveStats } from '../model/types';

export interface GetLeaveStatsParams {
  employeeId?: string;
  orgUnitId?: string;
  startDate?: string;
  endDate?: string;
  year?: number;
}

export const getLeaveStats = async (
  params?: GetLeaveStatsParams
): Promise<LeaveStats> => {
  const { data } = await apiClient.get<LeaveStats>('/leaves/stats', { params });
  return data;
};
