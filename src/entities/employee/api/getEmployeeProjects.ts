/**
 * Employee Entity - API Functions
 * Get employee's assigned projects
 */

import { apiClient } from '@/shared/lib/api/client';

export interface EmployeeProject {
  id: string;
  name: string;
  description: string;
  role: string;
  status: 'ACTIVE' | 'COMPLETED' | 'ON_HOLD' | 'CANCELLED';
  startDate: string;
  endDate?: string;
  supervisorId: string;
  supervisorName: string;
}

export const getEmployeeProjects = async (
  employeeId: string
): Promise<EmployeeProject[]> => {
  const { data } = await apiClient.get<EmployeeProject[]>(
    `/employees/${employeeId}/projects`
  );
  return data;
};
