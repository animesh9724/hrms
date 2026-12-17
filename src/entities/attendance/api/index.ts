/**
 * Attendance Entity - API Layer
 * HTTP calls only - no business logic
 */

import { apiClient } from '@/shared/lib/api/client';
import type {
  MonthlyTimecard,
  AttendanceSyncStatus,
  SyncAttendanceRequest,
  TimecardQuery,
  FlexTimePolicy,
  AttendancePunch,
} from '../model/types';
import { ATTENDANCE_API_ENDPOINTS } from '../model/constants';

// ==================== Timecard API ====================

/**
 * Fetch monthly timecard for an employee
 */
export async function getMonthlyTimecard(
  query: TimecardQuery
): Promise<MonthlyTimecard> {
  const params = new URLSearchParams({
    employeeId: query.employeeId,
    month: query.month.toString(),
    year: query.year.toString(),
  });

  const response = await apiClient.get<MonthlyTimecard>(
    `${ATTENDANCE_API_ENDPOINTS.TIMECARD}?${params}`
  );

  return response.data;
}

/**
 * Fetch timecard for multiple employees
 */
export async function getBulkTimecards(
  queries: TimecardQuery[]
): Promise<MonthlyTimecard[]> {
  const response = await apiClient.post<MonthlyTimecard[]>(
    `${ATTENDANCE_API_ENDPOINTS.TIMECARD}/bulk`,
    { queries }
  );

  return response.data;
}

// ==================== Sync API ====================

/**
 * Sync external attendance data (from physical device)
 */
export async function syncExternalAttendance(
  request: SyncAttendanceRequest
): Promise<AttendanceSyncStatus> {
  const response = await apiClient.post<AttendanceSyncStatus>(
    ATTENDANCE_API_ENDPOINTS.SYNC,
    request
  );

  return response.data;
}

/**
 * Get last sync status
 */
export async function getSyncStatus(
  employeeId: string
): Promise<AttendanceSyncStatus> {
  const response = await apiClient.get<AttendanceSyncStatus>(
    `${ATTENDANCE_API_ENDPOINTS.SYNC}/${employeeId}`
  );

  return response.data;
}

// ==================== Punches API ====================

/**
 * Fetch raw punches from physical device
 */
export async function getRawPunches(
  employeeId: string,
  startDate: string,
  endDate: string
): Promise<AttendancePunch[]> {
  const params = new URLSearchParams({
    employeeId,
    startDate,
    endDate,
  });

  const response = await apiClient.get<AttendancePunch[]>(
    `${ATTENDANCE_API_ENDPOINTS.PUNCHES}?${params}`
  );

  return response.data;
}

// ==================== Policy API ====================

/**
 * Get flex time policy for org unit
 */
export async function getFlexTimePolicy(
  orgUnitId: string
): Promise<FlexTimePolicy> {
  const response = await apiClient.get<FlexTimePolicy>(
    `${ATTENDANCE_API_ENDPOINTS.POLICY}/${orgUnitId}`
  );

  return response.data;
}

/**
 * Update flex time policy
 */
export async function updateFlexTimePolicy(
  policy: Partial<FlexTimePolicy> & { id: string }
): Promise<FlexTimePolicy> {
  const response = await apiClient.put<FlexTimePolicy>(
    `${ATTENDANCE_API_ENDPOINTS.POLICY}/${policy.id}`,
    policy
  );

  return response.data;
}
