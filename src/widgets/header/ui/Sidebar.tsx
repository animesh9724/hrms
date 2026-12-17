"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronLeft, PanelLeftClose, PanelLeft } from "lucide-react";
import { cn } from "@/shared/lib/utils";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/shared/ui/tooltip";
import { getNavigationByRole } from "@/features/navigation";
import type { User } from "@/shared/lib/auth/types";
import type { NavigationItem } from "@/features/navigation";

interface SidebarProps {
  user: User;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  className?: string;
}

export function Sidebar({ user, isCollapsed, onToggleCollapse, className }: SidebarProps) {
  const navigation = getNavigationByRole(user.role);
  const pathname = usePathname();

  const isActive = (item: NavigationItem) => {
    if (!pathname) return false;
    if (item.href === "/dashboard") {
      return pathname === "/dashboard" || pathname === "/";
    }
    return pathname.startsWith(item.href);
  };

  return (
    <aside
      className={cn(
        "relative flex flex-col border-r bg-sidebar text-sidebar-foreground transition-all duration-300 ease-in-out z-30 hidden md:flex",
        isCollapsed ? "w-16" : "w-64",
        className
      )}
    >
      {/* Sidebar Header / Brand */}
      <div className="flex h-16 items-center justify-between px-4 border-b">
        <Link href="/dashboard" className="flex items-center gap-3 overflow-hidden">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground font-black text-lg shadow-sm">
            H
          </div>
          {!isCollapsed && (
            <div className="flex flex-col truncate transition-opacity duration-200">
              <span className="font-bold text-sm tracking-tight">HRMS Core</span>
              <span className="text-[10px] text-muted-foreground uppercase font-medium">
                {user.role} Workspace
              </span>
            </div>
          )}
        </Link>
      </div>

      {/* Main Navigation List */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        <div className="space-y-1">
          {!isCollapsed && (
            <p className="px-2 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-2">
              Main Menu
            </p>
          )}

          <TooltipProvider delayDuration={0}>
            {navigation.main.map((item) => {
              const Icon = item.icon;
              const active = isActive(item);

              const navLink = (
                <Link
                  key={item.id}
                  href={item.href}
                  className={cn(
                    "group relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-150 outline-none select-none",
                    active
                      ? "bg-primary/10 text-primary font-semibold"
                      : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                  )}
                >
                  <Icon
                    className={cn(
                      "h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-110",
                      active ? "text-primary stroke-[2.2px]" : "text-muted-foreground"
                    )}
                  />
                  {!isCollapsed && (
                    <span className="truncate flex-1">{item.label}</span>
                  )}

                  {!isCollapsed && item.badge && (
                    <Badge
                      variant={active ? "default" : "secondary"}
                      className="ml-auto h-5 px-1.5 text-[10px] font-bold"
                    >
                      {item.badge}
                    </Badge>
                  )}

                  {/* Dot indicator when collapsed & has badge */}
                  {isCollapsed && item.badge && (
                    <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-primary" />
                  )}
                </Link>
              );

              // Wrap in tooltip when collapsed
              if (isCollapsed) {
                return (
                  <Tooltip key={item.id}>
                    <TooltipTrigger asChild>{navLink}</TooltipTrigger>
                    <TooltipContent side="right" className="flex items-center gap-2">
                      <span>{item.label}</span>
                      {item.badge && (
                        <Badge variant="secondary" className="h-4 px-1 text-[10px]">
                          {item.badge}
                        </Badge>
                      )}
                    </TooltipContent>
                  </Tooltip>
                );
              }

              return navLink;
            })}
          </TooltipProvider>
        </div>
      </div>

      {/* Collapse Toggle Footer */}
      <div className="p-3 border-t mt-auto">
        <Button
          variant="ghost"
          size="sm"
          onClick={onToggleCollapse}
          className="w-full flex items-center justify-center gap-2 text-muted-foreground hover:text-foreground"
        >
          {isCollapsed ? (
            <PanelLeft className="h-4 w-4" />
          ) : (
            <>
              <PanelLeftClose className="h-4 w-4" />
              <span className="text-xs font-medium">Collapse Sidebar</span>
            </>
          )}
        </Button>
      </div>
    </aside>
  );
}