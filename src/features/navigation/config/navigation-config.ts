/**
 * Feature: Navigation Configuration
 *
 * Role-based navigation menu configuration for the HRMS application.
 */

import {
  LayoutDashboard,
  Users,
  Calendar,
  Briefcase,
  FileText,
  BarChart3,
  CheckSquare,
  Clock,
  CalendarDays,
  Home,
  UserCircle,
  Building2,
  Ticket,
  type LucideIcon,
} from "lucide-react";

export interface NavigationItem {
  id: string;
  label: string;
  href: string;
  icon: LucideIcon;
  placement?: "header" | "sidebar" | "both";
  badge?: string | number;
  description?: string;
  children?: NavigationItem[];
}

export interface NavigationConfig {
  main: NavigationItem[];
  quick: NavigationItem[];
}

function dashboardItem(label: string, href: string): NavigationItem {
  return {
    id: "dashboard",
    label,
    href,
    icon: LayoutDashboard,
    placement: "header",
    description: "Role dashboard and overview",
  };
}

const analyticsItem: NavigationItem = {
  id: "analytics",
  label: "AI Analytics",
  href: "/analytics",
  icon: BarChart3,
  placement: "header",
  description: "AI-driven insights from HRMS data",
  children: [
    {
      id: "analytics-workforce",
      label: "Workforce Analytics",
      href: "/analytics/workforce",
      icon: BarChart3,
    },
    {
      id: "analytics-trends",
      label: "Trends",
      href: "/analytics/trends",
      icon: BarChart3,
    },
    {
      id: "analytics-performance",
      label: "Performance",
      href: "/analytics/performance",
      icon: BarChart3,
    },
  ],
};

const attendanceCalendarItem: NavigationItem = {
  id: "attendance",
  label: "Attendance",
  href: "/attendance",
  icon: Calendar,
  placement: "sidebar",
  description: "Attendance views and team availability calendar",
  children: [
    {
      id: "team-calendar",
      label: "Team Calendar",
      href: "/leave/calendar",
      icon: CalendarDays,
    },
  ],
};

const employeeSelfServiceItems: NavigationItem[] = [
  attendanceCalendarItem,
  {
    id: "leave",
    label: "Leave Management",
    href: "/leave",
    icon: CalendarDays,
    placement: "sidebar",
    description: "Leaves, balances, and applications",
    children: [
      {
        id: "leave-overview",
        label: "My Leaves",
        href: "/leave",
        icon: CalendarDays,
      },
    ],
  },
  {
    id: "wfh",
    label: "WFH Management",
    href: "/wfh",
    icon: Home,
    placement: "sidebar",
    description: "Work from home requests and calendar",
    children: [
      {
        id: "wfh-overview",
        label: "My WFH",
        href: "/wfh",
        icon: Home,
      }
    ],
  },
  {
    id: "timesheet",
    label: "Timesheet Management",
    href: "/timesheet",
    icon: Clock,
    placement: "sidebar",
    description: "Timesheets and work plans",
    children: [
      {
        id: "timesheet-overview",
        label: "My Timesheets",
        href: "/timesheet",
        icon: Clock,
      }
    ],
  },
  {
    id: "projects",
    label: "Project Management",
    href: "/projects",
    icon: Briefcase,
    placement: "sidebar",
    description: "Assigned projects and project work",
    children: [
      {
        id: "projects-overview",
        label: "My Projects",
        href: "/projects",
        icon: Briefcase,
      },
    ],
  },
];

const profileQuickItems: NavigationItem[] = [
  {
    id: "profile",
    label: "Profile",
    href: "/profile",
    icon: UserCircle,
  },
  {
    id: "documents",
    label: "Documents",
    href: "/profile",
    icon: FileText,
    description: "Upload and manage documents",
  },
];

export const employeeNavigation: NavigationConfig = {
  main: [
    dashboardItem("Employee Dashboard", "/dashboard/employee"),
    analyticsItem,
    ...employeeSelfServiceItems,
    {
      id: "tickets",
      label: "My Tickets",
      href: "/tickets",
      icon: Ticket,
      placement: "sidebar",
      description: "Support and service requests",
      children: [
        {
          id: "tickets-overview",
          label: "My Tickets",
          href: "/tickets",
          icon: Ticket,
        },
        {
          id: "tickets-create",
          label: "Create Ticket",
          href: "/tickets/create",
          icon: Ticket,
        },
      ],
    },
  ],
  quick: profileQuickItems,
};

export const supervisorNavigation: NavigationConfig = {
  main: [
    dashboardItem("Supervisor Dashboard", "/dashboard/supervisor"),
    {
      id: "team",
      label: "Team",
      href: "/team",
      icon: Users,
      placement: "header",
      description: "Team directory and reports",
    },
    analyticsItem,
    {
      id: "team-management",
      label: "Team Management",
      href: "/team",
      icon: Users,
      placement: "sidebar",
      description: "Manage team members and team views",
      children: [
        {
          id: "team-overview",
          label: "My Team",
          href: "/team",
          icon: Users,
        },
        {
          id: "team-directory",
          label: "Team Directory",
          href: "/team/directory",
          icon: Users,
        },
      ],
    },
    {
      id: "projects",
      label: "Project Management",
      href: "/projects",
      icon: Briefcase,
      placement: "sidebar",
      description: "Create projects and manage project teams",
      children: [
        {
          id: "projects-overview",
          label: "Projects",
          href: "/projects",
          icon: Briefcase,
        },
      ],
    },
    attendanceCalendarItem,
    {
      id: "leave",
      label: "Leave Management",
      href: "/leave",
      icon: CalendarDays,
      placement: "sidebar",
      description: "Leaves, balances, applications, and approvals",
      children: [
        {
          id: "leave-overview",
          label: "My Leaves",
          href: "/leave",
          icon: CalendarDays,
        },
        {
          id: "leave-approvals",
          label: "Leave Approvals",
          href: "/approvals/leave",
          icon: CalendarDays,
        },
        {
          id: "leave-balances",
          label: "Leave Balances & History",
          href: "/leave/balance",
          icon: CalendarDays,
        },
      ],
    },
    {
      id: "wfh",
      label: "WFH Management",
      href: "/wfh",
      icon: Home,
      placement: "sidebar",
      description: "Work from home requests, calendar, and approvals",
      children: [
        {
          id: "wfh-overview",
          label: "My WFH",
          href: "/wfh",
          icon: Home,
        },
        {
          id: "wfh-approvals",
          label: "WFH Approvals",
          href: "/approvals/wfh",
          icon: Home,
        },
      ],
    },
    {
      id: "timesheet",
      label: "Timesheet Management",
      href: "/timesheet",
      icon: Clock,
      placement: "sidebar",
      description: "Timesheets, work plans, and review",
      children: [
        {
          id: "timesheet-overview",
          label: "My Timesheets",
          href: "/timesheet",
          icon: Clock,
        },
        {
          id: "timesheet-review",
          label: "Timesheet Review",
          href: "/approvals/timesheet",
          icon: Clock,
        },
      ],
    },
  ],
  quick: [
    {
      id: "approvals-quick",
      label: "Approvals",
      href: "/approvals",
      icon: CheckSquare,
      badge: "pending",
    },
    ...profileQuickItems,
  ],
};

export const adminNavigation: NavigationConfig = {
  main: [
    dashboardItem("Admin Dashboard", "/dashboard/admin"),
    {
      id: "organization",
      label: "Organization",
      href: "/organization",
      icon: Building2,
      placement: "header",
      description: "Organization units and departments",
    },
    {
      id: "employees",
      label: "Employees",
      href: "/employees",
      icon: Users,
      placement: "header",
      description: "Employee administration",
    },
    {
      id: "reports",
      label: "Reports",
      href: "/reports",
      icon: FileText,
      placement: "header",
      description: "Operational reports",
    },
    analyticsItem,
    {
      id: "org-units",
      label: "Org Unit Administration",
      href: "/organization",
      icon: Building2,
      placement: "sidebar",
      description: "Manage departments, structure, and policies",
      children: [
        {
          id: "organization-overview",
          label: "Organization Overview",
          href: "/organization",
          icon: Building2,
        },
        {
          id: "departments",
          label: "Departments",
          href: "/organization/departments",
          icon: Building2,
        },
        {
          id: "org-structure",
          label: "Org Structure",
          href: "/organization/structure",
          icon: Building2,
        },
      ],
    },
    {
      id: "employee-admin",
      label: "Employee Administration",
      href: "/employees",
      icon: Users,
      placement: "sidebar",
      description: "Create employees and manage onboarding",
      children: [
        {
          id: "employees-overview",
          label: "Employees",
          href: "/employees",
          icon: Users,
        },
        {
          id: "employees-add",
          label: "Add Employee",
          href: "/employees/add",
          icon: Users,
        },
        {
          id: "employees-onboarding",
          label: "Onboarding",
          href: "/employees/onboarding",
          icon: Users,
        },
      ],
    },
    {
      id: "projects",
      label: "Project Management",
      href: "/projects",
      icon: Briefcase,
      placement: "sidebar",
      description: "Create projects and manage project teams",
      children: [
        {
          id: "projects-overview",
          label: "Projects",
          href: "/projects",
          icon: Briefcase,
        },
        {
          id: "projects-create",
          label: "Create Project",
          href: "/projects/create",
          icon: Briefcase,
        },
      ],
    },
    attendanceCalendarItem,
    {
      id: "leave-admin",
      label: "Leave Management",
      href: "/leave",
      icon: CalendarDays,
      placement: "sidebar",
      description: "Leaves, balances, and approvals",
      children: [
        {
          id: "leave-overview",
          label: "My Leaves",
          href: "/leave",
          icon: CalendarDays,
        },
        {
          id: "leave-approvals",
          label: "Leave Approvals",
          href: "/approvals/leave",
          icon: CalendarDays,
        },
        {
          id: "leave-balances",
          label: "Leave Balances & History",
          href: "/leave/balance",
          icon: CalendarDays,
        },
        {
          id: "leave-types",
          label: "Leave Types & Policies",
          href: "/organization/policies",
          icon: FileText,
        },
        {
          id: "leave-mapping",
          label: "Employee Leave Allocation",
          href: "/leave/mapping",
          icon: Users,
        },
      ],
    },
    employeeSelfServiceItems[2]!,
    {
      id: "timesheet-admin",
      label: "Timesheet Management",
      href: "/timesheet",
      icon: Clock,
      placement: "sidebar",
      description: "Create and review employee timesheets",
      children: [
        {
          id: "timesheet-overview",
          label: "My Timesheets",
          href: "/timesheet",
          icon: Clock,
        },
        {
          id: "timesheets-overview",
          label: "Timesheets",
          href: "/timesheet",
          icon: Clock,
        },
        {
          id: "timesheets-create",
          label: "Create Employee Timesheet",
          href: "/timesheet/submit",
          icon: Clock,
        },
        {
          id: "work-plans",
          label: "Work Plans",
          href: "/timesheet/work-plans",
          icon: Clock,
        },
      ],
    },
    {
      id: "events",
      label: "Org Unit Events",
      href: "/events",
      icon: CalendarDays,
      placement: "sidebar",
      description: "Create and manage events for org units",
      children: [
        {
          id: "events-overview",
          label: "Events",
          href: "/events",
          icon: CalendarDays,
        },
        {
          id: "events-create",
          label: "Create Event",
          href: "/events/create",
          icon: CalendarDays,
        },
      ],
    },
    {
      id: "documents",
      label: "Documents",
      href: "/profile",
      icon: FileText,
      placement: "sidebar",
      description: "Upload and manage organization documents",
    },
  ],
  quick: [
    {
      id: "approvals",
      label: "Approvals",
      href: "/approvals",
      icon: CheckSquare,
      badge: "pending",
    },
    ...profileQuickItems,
  ],
};

export const hrNavigation: NavigationConfig = {
  main: [
    dashboardItem("HR Dashboard", "/dashboard/hr"),
    {
      id: "employees",
      label: "Employees",
      href: "/employees",
      icon: Users,
      placement: "header",
      description: "Employee records and onboarding",
    },
    {
      id: "policies",
      label: "Policies",
      href: "/organization/policies",
      icon: FileText,
      placement: "header",
      description: "Leave types and HR policies",
    },
    {
      id: "reports",
      label: "Reports",
      href: "/reports",
      icon: FileText,
      placement: "header",
      description: "HR and compliance reporting",
    },
    analyticsItem,
    attendanceCalendarItem,
    {
      id: "leave-policy",
      label: "Leave Management",
      href: "/organization/policies",
      icon: CalendarDays,
      placement: "sidebar",
      description: "Leave types and policies by worker type",
      children: [
        {
          id: "leave-overview",
          label: "My Leaves",
          href: "/leave",
          icon: CalendarDays,
        },
        {
          id: "leave-approvals",
          label: "Leave Approvals",
          href: "/approvals/leave",
          icon: CalendarDays,
        },
        {
          id: "leave-balances",
          label: "Leave Balances & History",
          href: "/leave/balance",
          icon: CalendarDays,
        },
        {
          id: "leave-types",
          label: "Leave Types & Policies",
          href: "/organization/policies",
          icon: FileText,
        },
        {
          id: "leave-mapping",
          label: "Employee Leave Allocation",
          href: "/leave/mapping",
          icon: Users,
        },
      ],
    },
    {
      id: "employee-records",
      label: "Employee Records",
      href: "/employees",
      icon: Users,
      placement: "sidebar",
      description: "Manage employee data and onboarding",
      children: [
        {
          id: "employees-overview",
          label: "Employees",
          href: "/employees",
          icon: Users,
        },
        {
          id: "employees-add",
          label: "Add Employee",
          href: "/employees/add",
          icon: Users,
        },
        {
          id: "employees-onboarding",
          label: "Onboarding",
          href: "/employees/onboarding",
          icon: Users,
        },
      ],
    },
    {
      id: "wfh-policy",
      label: "WFH Management",
      href: "/wfh",
      icon: Home,
      placement: "sidebar",
      description: "WFH requests, calendar, and policy context",
      children: [
        {
          id: "wfh-self",
          label: "My WFH",
          href: "/wfh",
          icon: Home,
        },
        {
          id: "wfh-overview",
          label: "WFH Requests",
          href: "/wfh",
          icon: Home,
        },
        {
          id: "wfh-calendar",
          label: "WFH Calendar",
          href: "/wfh/calendar",
          icon: CalendarDays,
        },
      ],
    },
    employeeSelfServiceItems[3]!,
    {
      id: "events",
      label: "Events",
      href: "/events",
      icon: CalendarDays,
      placement: "sidebar",
      description: "Create HR and organization events",
      children: [
        {
          id: "events-overview",
          label: "Events",
          href: "/events",
          icon: CalendarDays,
        },
        {
          id: "events-create",
          label: "Create Event",
          href: "/events/create",
          icon: CalendarDays,
        },
      ],
    },
    {
      id: "documents",
      label: "Documents",
      href: "/profile",
      icon: FileText,
      placement: "sidebar",
      description: "Upload and manage HR documents",
    },
  ],
  quick: profileQuickItems,
};

export function getNavigationByRole(role: string): NavigationConfig {
  const normalizedRole = role.toLowerCase();

  switch (normalizedRole) {
    case "admin":
    case "administrator":
      return adminNavigation;

    case "hr":
    case "human_resources":
      return hrNavigation;

    case "supervisor":
    case "manager":
    case "team_lead":
      return supervisorNavigation;

    case "employee":
    case "user":
    default:
      return employeeNavigation;
  }
}

function filterNavigationByPlacement(
  navigation: NavigationConfig,
  placement: "header" | "sidebar"
): NavigationConfig {
  return {
    main: navigation.main.filter(
      (item) => item.placement === placement || item.placement === "both"
    ),
    quick: navigation.quick,
  };
}

export function getHeaderNavigationByRole(role: string): NavigationConfig {
  return filterNavigationByPlacement(getNavigationByRole(role), "header");
}

export function getSidebarNavigationByRole(role: string): NavigationConfig {
  return filterNavigationByPlacement(getNavigationByRole(role), "sidebar");
}