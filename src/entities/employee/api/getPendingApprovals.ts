/**
 * Employee Entity - API Functions
 * Get pending approvals for a supervisor
 */

import { apiClient } from '@/shared/lib/api/client';
import type { PendingApproval } from '../model/types';

export interface GetPendingApprovalsParams {
  type?: 'LEAVE' | 'WFH' | 'TIMESHEET';
  priority?: 'LOW' | 'MEDIUM' | 'HIGH';
  limit?: number;
}

export const getPendingApprovals = async (
  supervisorId: string,
  params?: GetPendingApprovalsParams
): Promise<PendingApproval[]> => {
  const { data } = await apiClient.get<PendingApproval[]>(
    `/employees/${supervisorId}/pending-approvals`,
    { params }
  );
  return data;
};
