/**
 * Employee Entity - API Functions
 * Get employee's supervisor
 */

import { apiClient } from '@/shared/lib/api/client';
import type { Employee } from '../model/types';

export const getEmployeeSupervisor = async (
  employeeId: string
): Promise<Employee | null> => {
  const { data } = await apiClient.get<Employee | null>(
    `/employees/${employeeId}/supervisor`
  );
  return data;
};
