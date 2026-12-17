/**
 * Leave Entity - API Functions
 * Delete leave request
 */

import { apiClient } from '@/shared/lib/api/client';

export const deleteLeave = async (id: string): Promise<void> => {
  await apiClient.delete(`/leaves/${id}`);
};
