/**
 * WFH Entity - API Functions
 * HTTP client functions for WFH operations
 */

import { apiClient } from '@/shared/lib/api';
import type {
  Wfh,
  WfhBalance,
  WfhFilters,
  WfhStats,
  CreateWfhDto,
  UpdateWfhDto,
} from '../model/types';

const BASE_URL = '/wfh';

/**
 * Get all WFH requests with optional filters
 */
export async function getWfhs(filters?: WfhFilters): Promise<Wfh[]> {
  const response = await apiClient.get<Wfh[]>(BASE_URL, { params: filters });
  return response.data;
}

/**
 * Get WFH request by ID
 */
export async function getWfhById(id: string): Promise<Wfh> {
  const response = await apiClient.get<Wfh>(`${BASE_URL}/${id}`);
  return response.data;
}

/**
 * Get WFH balance for employee
 */
export async function getWfhBalance(employeeId: string): Promise<WfhBalance> {
  const response = await apiClient.get<WfhBalance>(
    `${BASE_URL}/balance/${employeeId}`
  );
  return response.data;
}

/**
 * Get WFH statistics
 */
export async function getWfhStats(): Promise<WfhStats> {
  const response = await apiClient.get<WfhStats>(`${BASE_URL}/stats`);
  return response.data;
}

/**
 * Create new WFH request
 */
export async function createWfh(data: CreateWfhDto): Promise<Wfh> {
  const response = await apiClient.post<Wfh>(BASE_URL, data);
  return response.data;
}

/**
 * Update WFH request
 */
export async function updateWfh(
  id: string,
  data: UpdateWfhDto
): Promise<Wfh> {
  const response = await apiClient.patch<Wfh>(`${BASE_URL}/${id}`, data);
  return response.data;
}

/**
 * Approve WFH request
 */
export async function approveWfh(
  id: string,
  approverId: string,
  comments?: string
): Promise<Wfh> {
  const response = await apiClient.post<Wfh>(`${BASE_URL}/${id}/approve`, {
    approverId,
    comments,
  });
  return response.data;
}

/**
 * Reject WFH request
 */
export async function rejectWfh(
  id: string,
  approverId: string,
  rejectionReason: string
): Promise<Wfh> {
  const response = await apiClient.post<Wfh>(`${BASE_URL}/${id}/reject`, {
    approverId,
    rejectionReason,
  });
  return response.data;
}

/**
 * Cancel WFH request
 */
export async function cancelWfh(
  id: string,
  cancellationReason: string
): Promise<Wfh> {
  const response = await apiClient.post<Wfh>(`${BASE_URL}/${id}/cancel`, {
    cancellationReason,
  });
  return response.data;
}

/**
 * Delete WFH request
 */
export async function deleteWfh(id: string): Promise<void> {
  await apiClient.delete(`${BASE_URL}/${id}`);
}

// Export everything
export * from './queries';
