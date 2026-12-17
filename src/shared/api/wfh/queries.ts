/**
 * WFH query hooks
 * React Query hooks extracted from entities layer.
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type { WfhFilters, CreateWfhDto, UpdateWfhDto } from '@/entities/wfh';
import { WfhStatus } from '@/entities/wfh';
import * as wfhApi from '@/entities/wfh';

export const wfhKeys = {
  all: ['wfh'] as const,
  lists: () => [...wfhKeys.all, 'list'] as const,
  list: (filters?: WfhFilters) => [...wfhKeys.lists(), filters] as const,
  details: () => [...wfhKeys.all, 'detail'] as const,
  detail: (id: string) => [...wfhKeys.details(), id] as const,
  balance: (employeeId: string) => [...wfhKeys.all, 'balance', employeeId] as const,
  stats: () => [...wfhKeys.all, 'stats'] as const,
  pending: (approverId: string) => [...wfhKeys.all, 'pending', approverId] as const,
};

export const useWfhs = (filters?: WfhFilters) =>
  useQuery({
    queryKey: wfhKeys.list(filters),
    queryFn: () => wfhApi.getWfhs(filters),
    staleTime: 30000,
  });

export const useWfh = (id: string) =>
  useQuery({
    queryKey: wfhKeys.detail(id),
    queryFn: () => wfhApi.getWfhById(id),
    enabled: !!id,
  });

export const useWfhBalance = (employeeId: string) =>
  useQuery({
    queryKey: wfhKeys.balance(employeeId),
    queryFn: () => wfhApi.getWfhBalance(employeeId),
    enabled: !!employeeId,
    staleTime: 60000,
  });

export const useWfhStats = () =>
  useQuery({
    queryKey: wfhKeys.stats(),
    queryFn: () => wfhApi.getWfhStats(),
    staleTime: 60000,
  });

export const usePendingWfhs = (approverId: string) =>
  useQuery({
    queryKey: wfhKeys.pending(approverId),
    queryFn: () => wfhApi.getWfhs({ approverId, status: WfhStatus.PENDING }),
    enabled: !!approverId,
  });

export const useCreateWfh = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateWfhDto) => wfhApi.createWfh(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: wfhKeys.lists() });
      queryClient.invalidateQueries({ queryKey: wfhKeys.stats() });
    },
  });
};

export const useUpdateWfh = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateWfhDto }) =>
      wfhApi.updateWfh(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: wfhKeys.lists() });
      queryClient.invalidateQueries({ queryKey: wfhKeys.detail(variables.id) });
    },
  });
};

export const useApproveWfh = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, approverId, comments }: { id: string; approverId: string; comments?: string }) =>
      wfhApi.approveWfh(id, approverId, comments),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: wfhKeys.lists() });
      queryClient.invalidateQueries({ queryKey: wfhKeys.detail(variables.id) });
      queryClient.invalidateQueries({ queryKey: wfhKeys.stats() });
      queryClient.invalidateQueries({ queryKey: wfhKeys.pending(variables.approverId) });
    },
  });
};

export const useRejectWfh = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, approverId, reason }: { id: string; approverId: string; reason: string }) =>
      wfhApi.rejectWfh(id, approverId, reason),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: wfhKeys.lists() });
      queryClient.invalidateQueries({ queryKey: wfhKeys.detail(variables.id) });
      queryClient.invalidateQueries({ queryKey: wfhKeys.stats() });
      queryClient.invalidateQueries({ queryKey: wfhKeys.pending(variables.approverId) });
    },
  });
};

export const useCancelWfh = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, reason }: { id: string; reason: string }) =>
      wfhApi.cancelWfh(id, reason),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: wfhKeys.lists() });
      queryClient.invalidateQueries({ queryKey: wfhKeys.detail(variables.id) });
      queryClient.invalidateQueries({ queryKey: wfhKeys.stats() });
    },
  });
};

export const useDeleteWfh = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => wfhApi.deleteWfh(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: wfhKeys.lists() });
      queryClient.invalidateQueries({ queryKey: wfhKeys.stats() });
    },
  });
};
