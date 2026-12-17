/**
 * Feature: Apply Leave - API
 * API wrapper for leave application
 */

import { createLeave as createLeaveEntity, type CreateLeaveDTO } from '@/entities/leave';

/**
 * Apply for leave
 * Wrapper around entity API with feature-specific logic
 */
export const applyLeave = async (data: CreateLeaveDTO) => {
  // Add any feature-specific preprocessing here
  const payload = {
    ...data,
    // Add timestamps, tracking, etc.
    appliedAt: new Date().toISOString(),
  };

  return createLeaveEntity(data);
};
