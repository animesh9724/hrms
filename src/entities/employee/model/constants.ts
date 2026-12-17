/**
 * Employee Entity - Constants
 * Roles, permissions, and configuration constants
 */

import { EmployeeRole } from './types';

export const EMPLOYEE_ROLES = {
  EMPLOYEE: 'EMPLOYEE',
  SUPERVISOR: 'SUPERVISOR',
  ADMIN: 'ADMIN',
  HR: 'HR',
} as const;

export const EMPLOYEE_STATUS = {
  ACTIVE: 'ACTIVE',
  INACTIVE: 'INACTIVE',
  ON_LEAVE: 'ON_LEAVE',
  SUSPENDED: 'SUSPENDED',
} as const;

// Role hierarchy (for permission checks)
export const ROLE_HIERARCHY = {
  [EmployeeRole.HR]: 4,
  [EmployeeRole.ADMIN]: 3,
  [EmployeeRole.SUPERVISOR]: 2,
  [EmployeeRole.EMPLOYEE]: 1,
} as const;

// Role display names
export const ROLE_LABELS: Record<EmployeeRole, string> = {
  [EmployeeRole.EMPLOYEE]: 'Employee',
  [EmployeeRole.SUPERVISOR]: 'Supervisor',
  [EmployeeRole.ADMIN]: 'Admin',
  [EmployeeRole.HR]: 'HR Manager',
};

// Role colors for UI
export const ROLE_COLORS: Record<EmployeeRole, string> = {
  [EmployeeRole.EMPLOYEE]: 'blue',
  [EmployeeRole.SUPERVISOR]: 'purple',
  [EmployeeRole.ADMIN]: 'orange',
  [EmployeeRole.HR]: 'green',
};

// Permissions by role
export const ROLE_PERMISSIONS = {
  [EmployeeRole.EMPLOYEE]: [
    'view_own_profile',
    'view_own_leave',
    'apply_leave',
    'view_own_wfh',
    'apply_wfh',
    'view_own_attendance',
    'submit_timesheet',
    'view_own_timesheet',
    'view_team_calendar',
    'view_org_events',
    'view_holidays',
    'create_ticket',
    'view_own_tickets',
  ],
  [EmployeeRole.SUPERVISOR]: [
    // Employee permissions
    'view_own_profile',
    'view_own_leave',
    'apply_leave',
    'view_own_wfh',
    'apply_wfh',
    'view_own_attendance',
    'submit_timesheet',
    'view_own_timesheet',
    'view_team_calendar',
    'view_org_events',
    'view_holidays',
    'create_ticket',
    'view_own_tickets',
    // Supervisor-specific permissions
    'approve_leave',
    'reject_leave',
    'approve_wfh',
    'reject_wfh',
    'view_direct_reports',
    'view_team_attendance',
    'review_timesheet',
    'approve_timesheet',
    'reject_timesheet',
    'update_project_progress',
    'view_project_details',
    'add_project_comments',
  ],
  [EmployeeRole.ADMIN]: [
    // Employee base permissions
    'view_own_profile',
    'view_own_leave',
    'apply_leave',
    'view_own_wfh',
    'apply_wfh',
    'view_own_attendance',
    'view_team_calendar',
    'view_org_events',
    'view_holidays',
    'create_ticket',
    'view_own_tickets',
    // Admin-specific permissions
    'create_project',
    'edit_project',
    'delete_project',
    'manage_project',
    'assign_project_members',
    'remove_project_members',
    'view_all_projects',
    'view_org_unit_stats',
    'view_org_unit_attendance',
    'view_attendance_anomalies',
    'create_org_unit_event',
    'edit_org_unit_event',
    'delete_org_unit_event',
    'manage_org_unit_holidays',
    'view_org_unit_reports',
  ],
  [EmployeeRole.HR]: [
    // HR-specific permissions (organization level)
    'view_all_employees',
    'create_employee',
    'edit_employee',
    'deactivate_employee',
    'view_all_leaves',
    'view_all_wfh',
    'view_leave_stats',
    'view_wfh_stats',
    'view_org_stats',
    'view_org_attendance',
    'view_all_attendance',
    'create_org_event',
    'edit_org_event',
    'delete_org_event',
    'manage_holidays',
    'create_holiday',
    'edit_holiday',
    'delete_holiday',
    'view_all_tickets',
    'resolve_ticket',
    'assign_ticket',
    'view_org_reports',
    'export_org_reports',
  ],
} as const;

// Permission categories
export const PERMISSION_CATEGORIES = {
  PROFILE: 'Profile Management',
  LEAVE: 'Leave Management',
  WFH: 'Work From Home',
  ATTENDANCE: 'Attendance',
  TIMESHEET: 'Timesheet',
  PROJECT: 'Project Management',
  EVENT: 'Events & Holidays',
  TICKET: 'Tickets & Support',
  REPORTS: 'Reports & Analytics',
} as const;

// Default employee settings
export const DEFAULT_LEAVE_BALANCE = {
  sick: 10,
  casual: 12,
  annual: 20,
  wfh: 24,
} as const;

export const MAX_DIRECT_REPORTS = 15;
export const MIN_SUPERVISOR_EXPERIENCE_MONTHS = 6;
