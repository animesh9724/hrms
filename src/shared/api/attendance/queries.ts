/**
 * Attendance query hooks
 * React Query hooks extracted from entities layer.
 */

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { getMonthlyTimecard, syncExternalAttendance, getSyncStatus, getFlexTimePolicy } from '@/entities/attendance';
import type { TimecardQuery, SyncAttendanceRequest } from '@/entities/attendance';
import { ATTENDANCE_QUERY_KEYS } from '@/entities/attendance/model/constants';

export function useMonthlyTimecard(query: TimecardQuery) {
  return useQuery({
    queryKey: [
      ATTENDANCE_QUERY_KEYS.TIMECARD,
      query.employeeId,
      query.month,
      query.year,
    ],
    queryFn: () => getMonthlyTimecard(query),
    staleTime: 5 * 60 * 1000,
  });
}

export function useSyncAttendance() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (request: SyncAttendanceRequest) => syncExternalAttendance(request),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({
        queryKey: [ATTENDANCE_QUERY_KEYS.TIMECARD, variables.employeeId],
      });
      queryClient.setQueryData(
        [ATTENDANCE_QUERY_KEYS.SYNC_STATUS, variables.employeeId],
        data
      );
    },
  });
}

export function useSyncStatus(employeeId: string) {
  return useQuery({
    queryKey: [ATTENDANCE_QUERY_KEYS.SYNC_STATUS, employeeId],
    queryFn: () => getSyncStatus(employeeId),
    staleTime: 1 * 60 * 1000,
  });
}

export function useFlexTimePolicy(orgUnitId: string) {
  return useQuery({
    queryKey: [ATTENDANCE_QUERY_KEYS.POLICY, orgUnitId],
    queryFn: () => getFlexTimePolicy(orgUnitId),
    staleTime: 10 * 60 * 1000,
  });
}
