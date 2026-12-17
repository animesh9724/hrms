/**
 * Feature: Role Switcher
 * Public API
 */

export { RoleSwitcher } from "./ui/RoleSwitcher";
export {
  ROLE_HIERARCHY,
  getHighestRole,
  getDashboardPath,
  sortRolesByHierarchy,
  hasRole,
  type UserRole,
  type RoleConfig,
} from "./config/role-hierarchy";
export {
  savePreferredRole,
  getPreferredRole,
  clearPreferredRole,
  hasPreferredRole,
} from "./lib/role-storage";
