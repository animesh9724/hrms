/**
 * Employee Entity - API Functions
 * Get direct reports for a supervisor
 */

import { apiClient } from '@/shared/lib/api/client';
import type { DirectReport } from '../model/types';

export const getDirectReports = async (
  supervisorId: string
): Promise<DirectReport[]> => {
  const { data } = await apiClient.get<DirectReport[]>(
    `/employees/${supervisorId}/direct-reports`
  );
  return data;
};
