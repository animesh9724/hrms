/**
 * Feature: Navigation
 * 
 * Role-based navigation system for the HRMS application.
 */

export { NavigationMenu } from "./ui/NavigationMenu";
export { MobileNav } from "./ui/MobileNav";
export {
  getNavigationByRole,
  getHeaderNavigationByRole,
  getSidebarNavigationByRole,
  adminNavigation,
  hrNavigation,
  supervisorNavigation,
  employeeNavigation,
  type NavigationConfig,
  type NavigationItem,
} from "./config";
