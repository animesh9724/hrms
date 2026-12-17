import { UserRole } from "./roles";

export interface SubNavItem {
  name: string;
  href: string;
}

export interface NavItem {
  name: string;
  href: string;
  subMenu?: SubNavItem[];
}

export type NavConfig = Record<UserRole, NavItem[]>;



