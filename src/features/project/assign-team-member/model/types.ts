/**
 * Feature: Assign Team Member - Type Definitions
 */

import type { Employee } from '@/entities/employee';

export interface AddTeamMemberRequest {
  projectId: string;
  employeeId: string;
  role: string;
}

export interface AddTeamMemberResponse {
  success: boolean;
  memberId: string;
  message?: string;
}

export interface EmployeeListItem {
  id: string;
  name: string;
  email: string;
  position: string;
  department: string;
  avatar?: string;
  status: string;
  isAssigned?: boolean;
}
