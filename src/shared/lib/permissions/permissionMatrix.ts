/**
 * Shared Lib: Permission Matrix
 * 
 * HRMS permission definitions and role-permission mappings.
 */

/**
 * Available permissions in the HRMS system
 */
export const PERMISSIONS = {
  // Employee permissions
  EMPLOYEE_VIEW: 'employee.view',
  EMPLOYEE_CREATE: 'employee.create',
  EMPLOYEE_UPDATE: 'employee.update',
  EMPLOYEE_DELETE: 'employee.delete',
  EMPLOYEE_VIEW_SENSITIVE: 'employee.view_sensitive',
  
  // Leave permissions
  LEAVE_VIEW_OWN: 'leave.view_own',
  LEAVE_VIEW_ALL: 'leave.view_all',
  LEAVE_APPLY: 'leave.apply',
  LEAVE_APPROVE: 'leave.approve',
  LEAVE_REJECT: 'leave.reject',
  LEAVE_CANCEL: 'leave.cancel',
  LEAVE_DELETE: 'leave.delete',
  LEAVE_EXPORT: 'leave.export',
  
  // Attendance permissions
  ATTENDANCE_VIEW_OWN: 'attendance.view_own',
  ATTENDANCE_VIEW_ALL: 'attendance.view_all',
  ATTENDANCE_MARK: 'attendance.mark',
  ATTENDANCE_UPDATE: 'attendance.update',
  ATTENDANCE_DELETE: 'attendance.delete',
  ATTENDANCE_EXPORT: 'attendance.export',
  
  // WFH permissions
  WFH_VIEW_OWN: 'wfh.view_own',
  WFH_VIEW_ALL: 'wfh.view_all',
  WFH_APPLY: 'wfh.apply',
  WFH_APPROVE: 'wfh.approve',
  WFH_REJECT: 'wfh.reject',
  WFH_CANCEL: 'wfh.cancel',
  
  // Timesheet permissions
  TIMESHEET_VIEW_OWN: 'timesheet.view_own',
  TIMESHEET_VIEW_ALL: 'timesheet.view_all',
  TIMESHEET_SUBMIT: 'timesheet.submit',
  TIMESHEET_REVIEW: 'timesheet.review',
  TIMESHEET_APPROVE: 'timesheet.approve',
  TIMESHEET_REJECT: 'timesheet.reject',
  TIMESHEET_EXPORT: 'timesheet.export',
  
  // Project permissions
  PROJECT_VIEW: 'project.view',
  PROJECT_CREATE: 'project.create',
  PROJECT_UPDATE: 'project.update',
  PROJECT_DELETE: 'project.delete',
  PROJECT_ASSIGN_MEMBERS: 'project.assign_members',
  PROJECT_UPDATE_PROGRESS: 'project.update_progress',
  
  // Ticket permissions
  TICKET_VIEW_OWN: 'ticket.view_own',
  TICKET_VIEW_ALL: 'ticket.view_all',
  TICKET_CREATE: 'ticket.create',
  TICKET_UPDATE: 'ticket.update',
  TICKET_DELETE: 'ticket.delete',
  TICKET_ASSIGN: 'ticket.assign',
  TICKET_RESOLVE: 'ticket.resolve',
  
  // Event permissions
  EVENT_VIEW: 'event.view',
  EVENT_CREATE: 'event.create',
  EVENT_UPDATE: 'event.update',
  EVENT_DELETE: 'event.delete',
  
  // Holiday permissions
  HOLIDAY_VIEW: 'holiday.view',
  HOLIDAY_CREATE: 'holiday.create',
  HOLIDAY_UPDATE: 'holiday.update',
  HOLIDAY_DELETE: 'holiday.delete',
  
  // Report permissions
  REPORT_VIEW: 'report.view',
  REPORT_GENERATE: 'report.generate',
  REPORT_EXPORT: 'report.export',
  
  // Org Unit permissions
  ORG_UNIT_VIEW: 'org_unit.view',
  ORG_UNIT_CREATE: 'org_unit.create',
  ORG_UNIT_UPDATE: 'org_unit.update',
  ORG_UNIT_DELETE: 'org_unit.delete',
  
  // System permissions
  SYSTEM_SETTINGS: 'system.settings',
  SYSTEM_LOGS: 'system.logs',
  SYSTEM_BACKUP: 'system.backup',
} as const;

/**
 * Permission groups for easier management
 */
export const PERMISSION_GROUPS = {
  EMPLOYEE: [
    PERMISSIONS.EMPLOYEE_VIEW,
    PERMISSIONS.EMPLOYEE_CREATE,
    PERMISSIONS.EMPLOYEE_UPDATE,
    PERMISSIONS.EMPLOYEE_DELETE,
    PERMISSIONS.EMPLOYEE_VIEW_SENSITIVE,
  ],
  LEAVE: [
    PERMISSIONS.LEAVE_VIEW_OWN,
    PERMISSIONS.LEAVE_VIEW_ALL,
    PERMISSIONS.LEAVE_APPLY,
    PERMISSIONS.LEAVE_APPROVE,
    PERMISSIONS.LEAVE_REJECT,
    PERMISSIONS.LEAVE_CANCEL,
    PERMISSIONS.LEAVE_DELETE,
    PERMISSIONS.LEAVE_EXPORT,
  ],
  ATTENDANCE: [
    PERMISSIONS.ATTENDANCE_VIEW_OWN,
    PERMISSIONS.ATTENDANCE_VIEW_ALL,
    PERMISSIONS.ATTENDANCE_MARK,
    PERMISSIONS.ATTENDANCE_UPDATE,
    PERMISSIONS.ATTENDANCE_DELETE,
    PERMISSIONS.ATTENDANCE_EXPORT,
  ],
  WFH: [
    PERMISSIONS.WFH_VIEW_OWN,
    PERMISSIONS.WFH_VIEW_ALL,
    PERMISSIONS.WFH_APPLY,
    PERMISSIONS.WFH_APPROVE,
    PERMISSIONS.WFH_REJECT,
    PERMISSIONS.WFH_CANCEL,
  ],
  TIMESHEET: [
    PERMISSIONS.TIMESHEET_VIEW_OWN,
    PERMISSIONS.TIMESHEET_VIEW_ALL,
    PERMISSIONS.TIMESHEET_SUBMIT,
    PERMISSIONS.TIMESHEET_REVIEW,
    PERMISSIONS.TIMESHEET_APPROVE,
    PERMISSIONS.TIMESHEET_REJECT,
    PERMISSIONS.TIMESHEET_EXPORT,
  ],
  PROJECT: [
    PERMISSIONS.PROJECT_VIEW,
    PERMISSIONS.PROJECT_CREATE,
    PERMISSIONS.PROJECT_UPDATE,
    PERMISSIONS.PROJECT_DELETE,
    PERMISSIONS.PROJECT_ASSIGN_MEMBERS,
    PERMISSIONS.PROJECT_UPDATE_PROGRESS,
  ],
  TICKET: [
    PERMISSIONS.TICKET_VIEW_OWN,
    PERMISSIONS.TICKET_VIEW_ALL,
    PERMISSIONS.TICKET_CREATE,
    PERMISSIONS.TICKET_UPDATE,
    PERMISSIONS.TICKET_DELETE,
    PERMISSIONS.TICKET_ASSIGN,
    PERMISSIONS.TICKET_RESOLVE,
  ],
};

/**
 * Role-permission mappings
 */
export const ROLE_PERMISSIONS: Record<string, string[]> = {
  super_admin: ['*'], // Super admin has all permissions
  
  admin: [
    ...PERMISSION_GROUPS.EMPLOYEE,
    ...PERMISSION_GROUPS.LEAVE,
    ...PERMISSION_GROUPS.ATTENDANCE,
    ...PERMISSION_GROUPS.WFH,
    ...PERMISSION_GROUPS.TIMESHEET,
    ...PERMISSION_GROUPS.PROJECT,
    ...PERMISSION_GROUPS.TICKET,
    PERMISSIONS.EVENT_VIEW,
    PERMISSIONS.EVENT_CREATE,
    PERMISSIONS.EVENT_UPDATE,
    PERMISSIONS.EVENT_DELETE,
    PERMISSIONS.HOLIDAY_VIEW,
    PERMISSIONS.HOLIDAY_CREATE,
    PERMISSIONS.HOLIDAY_UPDATE,
    PERMISSIONS.HOLIDAY_DELETE,
    PERMISSIONS.REPORT_VIEW,
    PERMISSIONS.REPORT_GENERATE,
    PERMISSIONS.REPORT_EXPORT,
    PERMISSIONS.ORG_UNIT_VIEW,
    PERMISSIONS.ORG_UNIT_CREATE,
    PERMISSIONS.ORG_UNIT_UPDATE,
    PERMISSIONS.ORG_UNIT_DELETE,
  ],
  
  manager: [
    PERMISSIONS.EMPLOYEE_VIEW,
    PERMISSIONS.LEAVE_VIEW_OWN,
    PERMISSIONS.LEAVE_VIEW_ALL,
    PERMISSIONS.LEAVE_APPLY,
    PERMISSIONS.LEAVE_APPROVE,
    PERMISSIONS.LEAVE_REJECT,
    PERMISSIONS.LEAVE_CANCEL,
    PERMISSIONS.LEAVE_EXPORT,
    PERMISSIONS.ATTENDANCE_VIEW_OWN,
    PERMISSIONS.ATTENDANCE_VIEW_ALL,
    PERMISSIONS.ATTENDANCE_MARK,
    PERMISSIONS.ATTENDANCE_EXPORT,
    PERMISSIONS.WFH_VIEW_OWN,
    PERMISSIONS.WFH_VIEW_ALL,
    PERMISSIONS.WFH_APPLY,
    PERMISSIONS.WFH_APPROVE,
    PERMISSIONS.WFH_REJECT,
    PERMISSIONS.WFH_CANCEL,
    PERMISSIONS.TIMESHEET_VIEW_OWN,
    PERMISSIONS.TIMESHEET_VIEW_ALL,
    PERMISSIONS.TIMESHEET_SUBMIT,
    PERMISSIONS.TIMESHEET_REVIEW,
    PERMISSIONS.TIMESHEET_APPROVE,
    PERMISSIONS.TIMESHEET_REJECT,
    PERMISSIONS.TIMESHEET_EXPORT,
    PERMISSIONS.PROJECT_VIEW,
    PERMISSIONS.PROJECT_CREATE,
    PERMISSIONS.PROJECT_UPDATE,
    PERMISSIONS.PROJECT_ASSIGN_MEMBERS,
    PERMISSIONS.PROJECT_UPDATE_PROGRESS,
    PERMISSIONS.TICKET_VIEW_OWN,
    PERMISSIONS.TICKET_VIEW_ALL,
    PERMISSIONS.TICKET_CREATE,
    PERMISSIONS.TICKET_UPDATE,
    PERMISSIONS.TICKET_ASSIGN,
    PERMISSIONS.TICKET_RESOLVE,
    PERMISSIONS.EVENT_VIEW,
    PERMISSIONS.HOLIDAY_VIEW,
    PERMISSIONS.REPORT_VIEW,
    PERMISSIONS.REPORT_GENERATE,
    PERMISSIONS.REPORT_EXPORT,
    PERMISSIONS.ORG_UNIT_VIEW,
  ],
  
  employee: [
    PERMISSIONS.EMPLOYEE_VIEW,
    PERMISSIONS.LEAVE_VIEW_OWN,
    PERMISSIONS.LEAVE_APPLY,
    PERMISSIONS.LEAVE_CANCEL,
    PERMISSIONS.ATTENDANCE_VIEW_OWN,
    PERMISSIONS.ATTENDANCE_MARK,
    PERMISSIONS.WFH_VIEW_OWN,
    PERMISSIONS.WFH_APPLY,
    PERMISSIONS.WFH_CANCEL,
    PERMISSIONS.TIMESHEET_VIEW_OWN,
    PERMISSIONS.TIMESHEET_SUBMIT,
    PERMISSIONS.PROJECT_VIEW,
    PERMISSIONS.PROJECT_UPDATE_PROGRESS,
    PERMISSIONS.TICKET_VIEW_OWN,
    PERMISSIONS.TICKET_CREATE,
    PERMISSIONS.TICKET_UPDATE,
    PERMISSIONS.EVENT_VIEW,
    PERMISSIONS.HOLIDAY_VIEW,
    PERMISSIONS.ORG_UNIT_VIEW,
  ],
};

/**
 * Get permissions for a role
 */
export function getRolePermissions(role: string): string[] {
  return ROLE_PERMISSIONS[role] || [];
}

/**
 * Check if role has permission
 */
export function roleHasPermission(role: string, permission: string): boolean {
  const permissions = getRolePermissions(role);
  
  // Check for wildcard
  if (permissions.includes('*')) return true;
  
  // Check direct permission
  if (permissions.includes(permission)) return true;
  
  // Check wildcard patterns
  const parts = permission.split('.');
  for (let i = parts.length - 1; i >= 0; i--) {
    const wildcardPermission = [...parts.slice(0, i), '*'].join('.');
    if (permissions.includes(wildcardPermission)) return true;
  }
  
  return false;
}

/**
 * Get all permissions
 */
export function getAllPermissions(): string[] {
  return Object.values(PERMISSIONS);
}

/**
 * Get permission groups
 */
export function getPermissionGroups(): Record<string, string[]> {
  return PERMISSION_GROUPS;
}
