/**
 * Employee query hooks
 * React Query hooks extracted from entities layer.
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getEmployee, getEmployees, getEmployeeSupervisor, getDirectReports, getEmployeeProjects, getPendingApprovals } from '@/entities/employee';
import type { EmployeeQuery } from '@/entities/employee/model/schema';
import type { GetPendingApprovalsParams } from '@/entities/employee';

export const employeeKeys = {
  all: ['employees'] as const,
  lists: () => [...employeeKeys.all, 'list'] as const,
  list: (filters: Partial<EmployeeQuery>) => [...employeeKeys.lists(), filters] as const,
  details: () => [...employeeKeys.all, 'detail'] as const,
  detail: (id: string) => [...employeeKeys.details(), id] as const,
  supervisor: (id: string) => [...employeeKeys.all, 'supervisor', id] as const,
  directReports: (id: string) => [...employeeKeys.all, 'direct-reports', id] as const,
  projects: (id: string) => [...employeeKeys.all, 'projects', id] as const,
  pendingApprovals: (id: string, params?: GetPendingApprovalsParams) =>
    [...employeeKeys.all, 'pending-approvals', id, params] as const,
};

export const useEmployeesQuery = (query?: Partial<EmployeeQuery>) =>
  useQuery({
    queryKey: employeeKeys.list(query || {}),
    queryFn: () => getEmployees(query),
  });

export const useEmployeeQuery = (id: string, includeRelations = false) =>
  useQuery({
    queryKey: employeeKeys.detail(id),
    queryFn: () => getEmployee(id, { includeRelations }),
    enabled: !!id,
  });

export const useEmployeeSupervisorQuery = (employeeId: string) =>
  useQuery({
    queryKey: employeeKeys.supervisor(employeeId),
    queryFn: () => getEmployeeSupervisor(employeeId),
    enabled: !!employeeId,
  });

export const useDirectReportsQuery = (supervisorId: string) =>
  useQuery({
    queryKey: employeeKeys.directReports(supervisorId),
    queryFn: () => getDirectReports(supervisorId),
    enabled: !!supervisorId,
  });

export const useEmployeeProjectsQuery = (employeeId: string) =>
  useQuery({
    queryKey: employeeKeys.projects(employeeId),
    queryFn: () => getEmployeeProjects(employeeId),
    enabled: !!employeeId,
  });

export const usePendingApprovalsQuery = (
  supervisorId: string,
  params?: GetPendingApprovalsParams
) =>
  useQuery({
    queryKey: employeeKeys.pendingApprovals(supervisorId, params),
    queryFn: () => getPendingApprovals(supervisorId, params),
    enabled: !!supervisorId,
    refetchInterval: 30000,
  });

export const useCreateEmployeeMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: any) => {
      console.log('Creating employee:', data);
      throw new Error('Not implemented');
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: employeeKeys.lists() });
    },
  });
};

export const useUpdateEmployeeMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      console.log('Updating employee:', { id, data });
      throw new Error('Not implemented');
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: employeeKeys.lists() });
      queryClient.invalidateQueries({ queryKey: employeeKeys.detail(variables.id) });
    },
  });
};
