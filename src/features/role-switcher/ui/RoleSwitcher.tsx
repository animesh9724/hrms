/**
 * Feature: Role Switcher Component
 * 
 * Allows users with multiple roles to switch between different dashboard views
 */

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, ChevronDown, Shield, Users, UserCheck, User as UserIcon } from "lucide-react";
import { cn } from "@/shared/lib/utils";
import { Button } from "@/shared/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";
import {
  ROLE_HIERARCHY,
  sortRolesByHierarchy,
  getDashboardPath,
  type UserRole,
} from "../config/role-hierarchy";
import { savePreferredRole } from "../lib/role-storage";

interface RoleSwitcherProps {
  userId: string;
  currentRole: string;
  availableRoles: string[];
  onRoleChange?: (newRole: string) => void;
  className?: string;
}

const roleIcons: Record<UserRole, any> = {
  Admin: Shield,
  HR: Users,
  Supervisor: UserCheck,
  Employee: UserIcon,
};

export function RoleSwitcher({
  userId,
  currentRole,
  availableRoles,
  onRoleChange,
  className,
}: RoleSwitcherProps) {
  const router = useRouter();
  const [isChanging, setIsChanging] = useState(false);

  // Sort roles by hierarchy
  const sortedRoles = sortRolesByHierarchy(availableRoles);

  // If user only has one role, don't show switcher
  if (sortedRoles.length <= 1) {
    return null;
  }

  const handleRoleSwitch = async (newRole: UserRole) => {
    if (newRole === currentRole || isChanging) return;

    setIsChanging(true);

    try {
      // Save preference
      savePreferredRole(userId, newRole);

      // Call onChange callback if provided
      if (onRoleChange) {
        onRoleChange(newRole);
      }

      // Navigate to the appropriate dashboard
      const dashboardPath = getDashboardPath(newRole);
      router.push(dashboardPath);

      console.log(`Switched to ${newRole} view at ${dashboardPath}`);
    } catch (error) {
      console.error("Failed to switch role:", error);
    } finally {
      setIsChanging(false);
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className={cn(
            "gap-1.5 text-sm font-medium h-9",
            className
          )}
          disabled={isChanging}
        >
          <span>{currentRole}</span>
          <ChevronDown className="h-3.5 w-3.5 opacity-50" />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-[180px]">
        <DropdownMenuLabel className="text-xs text-muted-foreground">
          Switch View
        </DropdownMenuLabel>
        <DropdownMenuSeparator />

        {sortedRoles.map((role) => {
          const roleConfig = ROLE_HIERARCHY[role];
          const RoleIcon = roleIcons[role];
          const isActive = role === currentRole;

          return (
            <DropdownMenuItem
              key={role}
              onClick={() => handleRoleSwitch(role)}
              disabled={isActive || isChanging}
              className={cn(
                "flex items-center gap-2 cursor-pointer",
                isActive && "bg-accent"
              )}
            >
              <RoleIcon className="h-4 w-4 text-muted-foreground" />
              <span className="flex-1">{roleConfig.name}</span>
              {isActive && <Check className="h-4 w-4 text-primary" />}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
