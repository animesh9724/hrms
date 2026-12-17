/**
 * Employee Entity - Public API
 * Export all employee entity modules
 */

// Types
export type {
  Employee,
  EmployeeWithRelations,
  DirectReport,
  PendingApproval,
  EmployeeStats,
  CreateEmployeeDTO,
  UpdateEmployeeDTO,
} from './model/types';

export { EmployeeRole, EmployeeStatus } from './model/types';

// Constants
export {
  EMPLOYEE_ROLES,
  EMPLOYEE_STATUS,
  ROLE_HIERARCHY,
  ROLE_LABELS,
  ROLE_COLORS,
  ROLE_PERMISSIONS,
  PERMISSION_CATEGORIES,
  DEFAULT_LEAVE_BALANCE,
  MAX_DIRECT_REPORTS,
  MIN_SUPERVISOR_EXPERIENCE_MONTHS,
} from './model/constants';

// Schemas
export {
  employeeSchema,
  createEmployeeSchema,
  updateEmployeeSchema,
  employeeQuerySchema,
  type EmployeeQuery,
} from './model/schema';

// API
export { getEmployee } from './api/getEmployee';
export { getEmployees } from './api/getEmployees';
export { getEmployeeSupervisor } from './api/getEmployeeSupervisor';
export { getDirectReports } from './api/getDirectReports';
export { getEmployeeProjects } from './api/getEmployeeProjects';
export { getPendingApprovals } from './api/getPendingApprovals';

export type { EmployeeProject } from './api/getEmployeeProjects';
export type { GetEmployeesResponse } from './api/getEmployees';
export type { GetPendingApprovalsParams } from './api/getPendingApprovals';

// Business Logic
export {
  isSupervisor,
  canSupervise,
  hasDirectReports,
} from './lib/isSupervisor';

export {
  isAdmin,
  canManageOrgUnit,
  canCreateProject,
} from './lib/isAdmin';

export {
  isHR,
  canManageOrgEvents,
  canViewOrgReports,
  canManageHolidays,
} from './lib/isHR';

export {
  canApproveLeave,
  hasLeaveApprovalPermission,
} from './lib/canApproveLeave';

export {
  canCreateProjects,
  canEditProject,
  canAssignProjectMembers,
  canUpdateProjectProgress,
  hasProjectManagementPermission,
} from './lib/canManageProjects';

export {
  getEmployeePermissions,
  hasPermission,
  hasAnyPermission,
  hasAllPermissions,
  getHighestRoleLevel,
  canAccessFeature,
} from './lib/getEmployeePermissions';
