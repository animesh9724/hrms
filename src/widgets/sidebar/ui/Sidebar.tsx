/**
 * Widget: Sidebar Component
 *
 * Desktop sidebar navigation with role-based menu items.
 */

"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/shared/lib/utils";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { Separator } from "@/shared/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/shared/ui/tooltip";
import type { NavigationConfig, NavigationItem } from "@/features/navigation";

interface SidebarProps {
  navigation: NavigationConfig;
  userRole: string;
  className?: string;
}

export function Sidebar({ navigation, userRole, className }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();
  const sections = [
    {
      id: "main",
      title: "Sections",
      items: navigation.main,
    },
    {
      id: "quick",
      title: "Quick Access",
      items: navigation.quick,
    },
  ].filter((section) => section.items.length > 0);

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
        "hidden lg:flex flex-col border-r bg-background transition-all duration-300",
        collapsed ? "w-16" : "w-52 xl:w-60",
        className
      )}
    >
      <div className={cn("flex h-12 shrink-0 items-center px-2", collapsed ? "justify-center" : "justify-between")}>
        {!collapsed && (
          <span className="truncate px-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {userRole}
          </span>
        )}
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7 shrink-0"
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
          <span className="sr-only">Toggle sidebar</span>
        </Button>
      </div>

      <Separator />

      <TooltipProvider delayDuration={0}>
        <div className="scrollbar-hidden min-h-0 flex-1 overflow-y-auto px-2 py-2">
          <div className="space-y-4">
            {sections.map((section) => (
              <div key={section.id} className="space-y-1">
                {!collapsed && (
                  <p className="px-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {section.title}
                  </p>
                )}

                <nav className="space-y-0.5">
                  {section.items.map((item) => {
                    const Icon = item.icon;
                    const active = isActive(item);
                    const hasChildren = Boolean(item.children?.length);
                    const childActive = item.children?.some((child) => isActive(child)) ?? false;
                    const showChildren = !collapsed && hasChildren && (active || childActive);

                    const navLink = (
                      <Link
                        key={item.id}
                        href={item.href}
                        className={cn(
                          "flex items-center gap-2.5 rounded-md px-2 py-1.5 text-[13px] font-medium transition-colors",
                          collapsed && "h-9 justify-center px-0",
                          active
                            ? "bg-primary text-primary-foreground"
                            : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                        )}
                      >
                        <Icon className="h-4 w-4 shrink-0" />
                        {!collapsed && (
                          <span className="min-w-0 flex-1 truncate">{item.label}</span>
                        )}
                        {!collapsed && item.badge && (
                          <Badge variant={active ? "secondary" : "default"} className="ml-auto h-5 px-1.5 text-[10px]">
                            {item.badge}
                          </Badge>
                        )}
                      </Link>
                    );

                    return (
                      <div key={item.id}>
                        {collapsed ? (
                          <Tooltip>
                            <TooltipTrigger asChild>{navLink}</TooltipTrigger>
                            <TooltipContent side="right">
                              <p>{item.label}</p>
                              {item.description && (
                                <p className="text-xs text-muted-foreground">
                                  {item.description}
                                </p>
                              )}
                            </TooltipContent>
                          </Tooltip>
                        ) : (
                          navLink
                        )}

                        {showChildren && (
                          <div className="ml-5 mt-0.5 space-y-0.5 border-l pl-2">
                            {item.children?.map((child) => {
                              const ChildIcon = child.icon;
                              const isChildActive = isActive(child);

                              return (
                                <Link
                                  key={child.id}
                                  href={child.href}
                                  className={cn(
                                    "flex items-center gap-2 rounded-md px-2 py-1 text-[12px] transition-colors",
                                    isChildActive
                                      ? "bg-primary/10 text-primary"
                                      : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                                  )}
                                >
                                  <ChildIcon className="h-3.5 w-3.5 shrink-0" />
                                  <span className="min-w-0 flex-1 truncate">{child.label}</span>
                                  {child.badge && (
                                    <Badge variant="secondary" className="h-4 px-1 text-[10px]">
                                      {child.badge}
                                    </Badge>
                                  )}
                                </Link>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </nav>
              </div>
            ))}
          </div>
        </div>
      </TooltipProvider>
    </aside>
  );
}
