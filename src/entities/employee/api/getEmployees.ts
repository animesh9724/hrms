/**
 * Employee Entity - API Functions
 * Get list of employees
 */

import { apiClient } from '@/shared/lib/api/client';
import type { Employee } from '../model/types';
import type { EmployeeQuery } from '../model/schema';

export interface GetEmployeesResponse {
  data: Employee[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export const getEmployees = async (
  query?: Partial<EmployeeQuery>
): Promise<GetEmployeesResponse> => {
  const { data } = await apiClient.get<GetEmployeesResponse>('/employees', {
    params: query,
  });
  return data;
};
