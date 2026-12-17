/**
 * Widget: Header Component
 * 
 * Main header component with role-based navigation, notifications, and user menu.
 * This widget combines multiple features following FSD architecture.
 */

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/shared/lib/utils";
import { Badge } from "@/shared/ui/badge";
import { MobileNav } from "@/features/navigation";
import { getHeaderNavigationByRole, getNavigationByRole } from "@/features/navigation";
import { RoleSwitcher } from "@/features/role-switcher";
import { ThemeToggle } from "@/features/theme";
import { UserMenu } from "./UserMenu";
import { Notifications } from "./Notifications";
import type { User } from "@/shared/lib/auth/types";
import type { NavigationItem } from "@/features/navigation";

interface HeaderProps {
  user: User;
  onLogout?: () => void;
  onRoleChange?: (newRole: string) => void;
  className?: string;
}

export function Header({ user, onLogout, onRoleChange, className }: HeaderProps) {
  const navigation = getNavigationByRole(user.role);
  const headerNavigation = getHeaderNavigationByRole(user.role);
  const pathname = usePathname();

  const isActive = (item: NavigationItem) => {
    if (!pathname) return false;
    if (item.href === "/dashboard") {
      return pathname === "/dashboard" || pathname === "/";
    }
    return pathname.startsWith(item.href);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm",
        className
      )}
    >
      <div className="flex h-16 w-full items-center gap-2 px-3 sm:px-4 lg:px-6">
        {/* Mobile / tablet Navigation */}
        <MobileNav
          mainItems={navigation.main}
          quickItems={navigation.quick}
          userRole={user.role}
        />

        {/* Logo */}
        <Link href="/dashboard" className="flex shrink-0 items-center gap-2 lg:mr-2">
          <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center shadow-sm">
            <span className="text-primary-foreground font-bold text-lg">H</span>
          </div>
          <div className="hidden sm:flex flex-col">
            <span className="font-bold text-lg leading-none">HRMS</span>
            <span className="hidden text-xs text-muted-foreground leading-none xl:block">
              Management System
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Menu */}
        <nav className="relative hidden h-16 min-w-0 flex-1 items-center lg:flex">
          <div className="scrollbar-hidden flex min-w-0 flex-1 items-center gap-0.5 overflow-x-auto">
            {headerNavigation.main.slice(0, 8).map((item: NavigationItem) => {
              const Icon = item.icon;
              const active = isActive(item);

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={cn(
                    "flex shrink-0 items-center gap-1.5 rounded-md px-2 py-2 text-sm font-medium transition-colors xl:gap-2 xl:px-3",
                    active
                      ? "text-primary bg-primary/10"
                      : "text-muted-foreground hover:text-foreground hover:bg-accent"
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="hidden xl:inline">{item.label}</span>
                  {item.badge && (
                    <Badge variant="secondary" className="h-5 px-1 text-xs">
                      {item.badge}
                    </Badge>
                  )}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Right Section */}
        <div className="flex items-center gap-1.5">
          {/* Theme Toggle */}
          <ThemeToggle />

          {/* Role Switcher - Shows only if user has multiple roles */}
          {user.roles && user.roles.length > 1 && (
            <RoleSwitcher
              userId={user.id}
              currentRole={user.role}
              availableRoles={user.roles}
              onRoleChange={onRoleChange}
            />
          )}

          {/* Notifications */}
          <Notifications />

          {/* User Menu */}
          <UserMenu user={user} onLogout={onLogout} />
        </div>
      </div>
    </header>
  );
}
