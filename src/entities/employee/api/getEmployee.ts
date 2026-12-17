/**
 * Employee Entity - API Functions
 * Get single employee by ID
 */

import { apiClient } from '@/shared/lib/api/client';
import type { Employee, EmployeeWithRelations } from '../model/types';

export interface GetEmployeeParams {
  includeRelations?: boolean;
}

export const getEmployee = async (
  id: string,
  params?: GetEmployeeParams
): Promise<EmployeeWithRelations | Employee> => {
  const { data } = await apiClient.get<EmployeeWithRelations | Employee>(
    `/employees/${id}`,
    { params }
  );
  return data;
};
