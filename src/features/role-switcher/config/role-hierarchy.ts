/**
 * Feature: Role Switcher - Role Hierarchy Configuration
 * 
 * Defines role hierarchy and default dashboard routes
 */

export type UserRole = "Admin" | "HR" | "Supervisor" | "Employee";

export interface RoleConfig {
  id: UserRole;
  name: string;
  description: string;
  dashboardPath: string;
  icon: string;
  level: number; // Higher number = higher priority
}

/**
 * Role hierarchy configuration
 * Higher level = higher priority for default selection
 */
export const ROLE_HIERARCHY: Record<UserRole, RoleConfig> = {
  Admin: {
    id: "Admin",
    name: "Administrator",
    description: "Full system access and management",
    dashboardPath: "/dashboard/admin",
    icon: "Shield",
    level: 4,
  },
  HR: {
    id: "HR",
    name: "Human Resources",
    description: "Employee and HR management",
    dashboardPath: "/dashboard/hr",
    icon: "Users",
    level: 3,
  },
  Supervisor: {
    id: "Supervisor",
    name: "Supervisor",
    description: "Team and project oversight",
    dashboardPath: "/dashboard/supervisor",
    icon: "UserCheck",
    level: 2,
  },
  Employee: {
    id: "Employee",
    name: "Employee",
    description: "Personal workspace",
    dashboardPath: "/dashboard/employee",
    icon: "User",
    level: 1,
  },
};

/**
 * Get highest priority role from a list of roles
 */
export function getHighestRole(roles: string[]): UserRole {
  const validRoles = roles.filter((role) =>
    Object.keys(ROLE_HIERARCHY).includes(role)
  ) as UserRole[];

  if (validRoles.length === 0) {
    return "Employee"; // Default fallback
  }

  return validRoles.reduce((highest, current) => {
    return ROLE_HIERARCHY[current].level > ROLE_HIERARCHY[highest].level
      ? current
      : highest;
  });
}

/**
 * Get dashboard path for a role
 */
export function getDashboardPath(role: string): string {
  const roleConfig = ROLE_HIERARCHY[role as UserRole];
  return roleConfig?.dashboardPath || "/dashboard";
}

/**
 * Sort roles by hierarchy level (highest first)
 */
export function sortRolesByHierarchy(roles: string[]): UserRole[] {
  const validRoles = roles.filter((role) =>
    Object.keys(ROLE_HIERARCHY).includes(role)
  ) as UserRole[];

  return validRoles.sort(
    (a, b) => ROLE_HIERARCHY[b].level - ROLE_HIERARCHY[a].level
  );
}

/**
 * Check if user has a specific role
 */
export function hasRole(userRoles: string[], targetRole: UserRole): boolean {
  return userRoles.includes(targetRole);
}
