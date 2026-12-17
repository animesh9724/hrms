/**
 * Widget: Header - Quick Actions Component
 * 
 * Quick action buttons for common tasks.
 */

"use client";

import {
  CalendarCheck,
  CalendarPlus,
  ClipboardClock,
  Home,
  Plus,
  Sparkles,
  TicketPlus,
  UserPlus,
} from "lucide-react";
import { Button } from "@/shared/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";
import { useRouter } from "next/navigation";

interface QuickAction {
  id: string;
  label: string;
  description: string;
  icon: typeof CalendarPlus;
  href: string;
  roles?: string[];
}

const quickActions: QuickAction[] = [
  {
    id: "apply-leave",
    label: "Apply for Leave",
    description: "Submit a new leave request",
    icon: CalendarPlus,
    href: "/leave/apply",
  },
  {
    id: "mark-attendance",
    label: "Mark Attendance",
    description: "Open attendance check-in",
    icon: CalendarCheck,
    href: "/attendance",
  },
  {
    id: "request-wfh",
    label: "Request WFH",
    description: "Create a work from home request",
    icon: Home,
    href: "/wfh/request",
  },
  {
    id: "log-timesheet",
    label: "Log Timesheet",
    description: "Record time for your tasks",
    icon: ClipboardClock,
    href: "/timesheet/new",
  },
  {
    id: "create-ticket",
    label: "Create Ticket",
    description: "Raise a support or HR ticket",
    icon: TicketPlus,
    href: "/tickets/new",
  },
  {
    id: "add-employee",
    label: "Add Employee",
    description: "Create a new employee profile",
    icon: UserPlus,
    href: "/employees/add",
    roles: ["admin", "hr"],
  },
  {
    id: "create-event",
    label: "Create Event",
    description: "Schedule a company event",
    icon: Sparkles,
    href: "/events/create",
    roles: ["admin", "hr"],
  },
];

interface QuickActionsProps {
  userRole: string;
  className?: string;
}

export function QuickActions({ userRole, className }: QuickActionsProps) {
  const router = useRouter();

  const filteredActions = quickActions.filter(
    (action) => !action.roles || action.roles.includes(userRole.toLowerCase())
  );
  const personalActions = filteredActions.filter((action) => !action.roles);
  const adminActions = filteredActions.filter((action) => action.roles);

  const renderAction = (action: QuickAction) => {
    const Icon = action.icon;

    return (
      <DropdownMenuItem
        key={action.id}
        onClick={() => router.push(action.href)}
        className="group cursor-pointer rounded-xl p-3 focus:bg-accent"
      >
        <div className="flex w-full items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border bg-background text-primary shadow-sm transition-colors group-focus:bg-primary group-focus:text-primary-foreground">
            <Icon className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold leading-none text-foreground">
              {action.label}
            </p>
            <p className="mt-1.5 line-clamp-2 text-xs leading-5 text-muted-foreground">
              {action.description}
            </p>
          </div>
        </div>
      </DropdownMenuItem>
    );
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="default"
          size="sm"
          className={className}
          aria-label="Open quick actions"
        >
          <Plus className="mr-1 h-4 w-4" />
          New
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-80 rounded-2xl p-2 shadow-lg" align="end">
        <DropdownMenuLabel className="px-3 py-2">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold">Quick Actions</p>
              <p className="mt-1 text-xs font-normal text-muted-foreground">
                Start common HR workflows
              </p>
            </div>
            <div className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
              {filteredActions.length}
            </div>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="my-2" />
        <DropdownMenuGroup>
          {personalActions.map(renderAction)}
        </DropdownMenuGroup>
        {adminActions.length > 0 && (
          <>
            <DropdownMenuSeparator className="my-2" />
            <DropdownMenuLabel className="px-3 py-1 text-xs uppercase tracking-wide text-muted-foreground">
              Admin Tools
            </DropdownMenuLabel>
            <DropdownMenuGroup>
              {adminActions.map(renderAction)}
            </DropdownMenuGroup>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
