/**
 * Shared Constants: Permissions
 * 
 * Permission-related constants.
 */

export { PERMISSIONS, PERMISSION_GROUPS, ROLE_PERMISSIONS } from '../lib/permissions/permissionMatrix';

/**
 * Permission categories
 */
export const PERMISSION_CATEGORIES = {
  EMPLOYEE: 'Employee Management',
  LEAVE: 'Leave Management',
  ATTENDANCE: 'Attendance',
  WFH: 'Work From Home',
  TIMESHEET: 'Timesheet',
  PROJECT: 'Project Management',
  TICKET: 'Ticket System',
  EVENT: 'Events',
  HOLIDAY: 'Holidays',
  REPORT: 'Reports',
  ORG_UNIT: 'Organization',
  SYSTEM: 'System',
} as const;

/**
 * Permission actions
 */
export const PERMISSION_ACTIONS = {
  VIEW: 'view',
  VIEW_OWN: 'view_own',
  VIEW_ALL: 'view_all',
  CREATE: 'create',
  UPDATE: 'update',
  DELETE: 'delete',
  APPROVE: 'approve',
  REJECT: 'reject',
  CANCEL: 'cancel',
  EXPORT: 'export',
  ASSIGN: 'assign',
  SUBMIT: 'submit',
  REVIEW: 'review',
  RESOLVE: 'resolve',
  MARK: 'mark',
  APPLY: 'apply',
} as const;

/**
 * Permission resources
 */
export const PERMISSION_RESOURCES = {
  EMPLOYEE: 'employee',
  LEAVE: 'leave',
  ATTENDANCE: 'attendance',
  WFH: 'wfh',
  TIMESHEET: 'timesheet',
  PROJECT: 'project',
  TICKET: 'ticket',
  EVENT: 'event',
  HOLIDAY: 'holiday',
  REPORT: 'report',
  ORG_UNIT: 'org_unit',
  SYSTEM: 'system',
} as const;
