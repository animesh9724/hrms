/**
 * Leave query hooks
 * React Query hooks extracted from entities layer.
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getLeaves, getLeaveById, createLeave, updateLeave, deleteLeave, approveLeave, rejectLeave, cancelLeave, getLeaveStats, getLeaveBalance } from '@/entities/leave';
import type { LeaveFiltersInput } from '@/entities/leave/model/schema';
import type { CreateLeaveDTO, UpdateLeaveDTO, ApproveLeaveDTO, RejectLeaveDTO, CancelLeaveDTO } from '@/entities/leave';
import type { GetLeaveStatsParams } from '@/entities/leave/api/getLeaveStats';

export const leaveKeys = {
  all: ['leaves'] as const,
  lists: () => [...leaveKeys.all, 'list'] as const,
  list: (filters: Partial<LeaveFiltersInput>) => [...leaveKeys.lists(), filters] as const,
  details: () => [...leaveKeys.all, 'detail'] as const,
  detail: (id: string) => [...leaveKeys.details(), id] as const,
  stats: (params?: GetLeaveStatsParams) => [...leaveKeys.all, 'stats', params] as const,
  balance: (employeeId: string, year?: number) =>
    [...leaveKeys.all, 'balance', employeeId, year] as const,
};

export const useLeavesQuery = (filters?: Partial<LeaveFiltersInput>) =>
  useQuery({
    queryKey: leaveKeys.list(filters || {}),
    queryFn: () => getLeaves(filters),
  });

export const useLeaveByIdQuery = (id: string) =>
  useQuery({
    queryKey: leaveKeys.detail(id),
    queryFn: () => getLeaveById(id),
    enabled: !!id,
  });

export const useLeaveStatsQuery = (params?: GetLeaveStatsParams) =>
  useQuery({
    queryKey: leaveKeys.stats(params),
    queryFn: () => getLeaveStats(params),
  });

export const useLeaveBalanceQuery = (employeeId: string, year?: number) =>
  useQuery({
    queryKey: leaveKeys.balance(employeeId, year),
    queryFn: () => getLeaveBalance(employeeId, year),
    enabled: !!employeeId,
  });

export const useCreateLeaveMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateLeaveDTO) => createLeave(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: leaveKeys.lists() });
      queryClient.invalidateQueries({ queryKey: leaveKeys.stats() });
    },
  });
};

export const useUpdateLeaveMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateLeaveDTO }) =>
      updateLeave(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: leaveKeys.lists() });
      queryClient.invalidateQueries({ queryKey: leaveKeys.detail(variables.id) });
    },
  });
};

export const useDeleteLeaveMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteLeave(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: leaveKeys.lists() });
    },
  });
};

export const useApproveLeaveMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: ApproveLeaveDTO }) =>
      approveLeave(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: leaveKeys.lists() });
      queryClient.invalidateQueries({ queryKey: leaveKeys.detail(variables.id) });
      queryClient.invalidateQueries({ queryKey: leaveKeys.stats() });
    },
  });
};

export const useRejectLeaveMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: RejectLeaveDTO }) =>
      rejectLeave(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: leaveKeys.lists() });
      queryClient.invalidateQueries({ queryKey: leaveKeys.detail(variables.id) });
      queryClient.invalidateQueries({ queryKey: leaveKeys.stats() });
    },
  });
};

export const useCancelLeaveMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: CancelLeaveDTO }) =>
      cancelLeave(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: leaveKeys.lists() });
      queryClient.invalidateQueries({ queryKey: leaveKeys.detail(variables.id) });
      queryClient.invalidateQueries({ queryKey: leaveKeys.stats() });
    },
  });
};
