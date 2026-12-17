/**
 * Shared Config: Permissions
 * 
 * Permission configuration and definitions for the HRMS system.
 */

import { PERMISSIONS, PERMISSION_GROUPS, ROLE_PERMISSIONS } from '../lib/permissions/permissionMatrix';

/**
 * Export all permission definitions from lib
 */
export { PERMISSIONS, PERMISSION_GROUPS, ROLE_PERMISSIONS };

/**
 * Permission configuration
 */
export const PERMISSION_CONFIG = {
  /**
   * Enable permission checking
   */
  ENABLED: true,

  /**
   * Strict mode - throw errors on permission check failures
   */
  STRICT_MODE: false,

  /**
   * Cache permission checks
   */
  CACHE_ENABLED: true,

  /**
   * Cache TTL in milliseconds
   */
  CACHE_TTL: 5 * 60 * 1000, // 5 minutes

  /**
   * Log permission denials
   */
  LOG_DENIALS: process.env.NODE_ENV === 'development',

  /**
   * Default permission for unauthenticated users
   */
  DEFAULT_GUEST_PERMISSIONS: ['event.view', 'holiday.view'],
} as const;

/**
 * Permission check options
 */
export interface PermissionCheckOptions {
  /**
   * Throw error if permission is denied
   */
  throwOnDenied?: boolean;

  /**
   * Log the permission check
   */
  log?: boolean;

  /**
   * Cache the result
   */
  cache?: boolean;
}

/**
 * Permission resource types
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
  EXPORT: 'export',
  ASSIGN: 'assign',
  VIEW_SENSITIVE: 'view_sensitive',
} as const;

export type PermissionResource = (typeof PERMISSION_RESOURCES)[keyof typeof PERMISSION_RESOURCES];
export type PermissionAction = (typeof PERMISSION_ACTIONS)[keyof typeof PERMISSION_ACTIONS];
