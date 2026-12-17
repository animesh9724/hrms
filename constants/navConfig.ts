import { NavConfig } from "@/types/navigation";

const EMPLOYEE_BASE = "/employee";
const SUPERVISOR_BASE = "/supervisor";
const ADMIN_BASE = "/admin";
const SUPER_ADMIN_BASE = "/super-admin";

export const navConfig: NavConfig = {
  superAdmin: [
    {
      name: "Dashboard",
      href: `${SUPER_ADMIN_BASE}/dashboard`,
    },
    {
      name: "Companies",
      href: `${SUPER_ADMIN_BASE}/companies`,
    },
    {
      name: "Contact Queries",
      href: `${SUPER_ADMIN_BASE}/contact-queries`,
    },
  ],
  admin: [
    {
      name: "Dashboard",
      href: `${ADMIN_BASE}/dashboard`,
    },
    {
      name: "People",
      href: `${ADMIN_BASE}/departments`,
      subMenu: [
        { name: "Departments", href: `${ADMIN_BASE}/departments` },
        { name: "Employees", href: `${ADMIN_BASE}/employees` },
      ],
    },
    {
      name: "Attendance",
      href: `${ADMIN_BASE}/attendance`,
      
    },
    {
      name: "Leave Types",
      href: `${ADMIN_BASE}/leave-types`,
      
    },
  ],
  supervisor: [
    {
      name: "Dashboard",
      href: `${SUPERVISOR_BASE}/dashboard`,
    },
    {
      name: "Projects",
      href: `${SUPERVISOR_BASE}/projects`,
    },
    {
      name: "My Team",
      href: `${SUPERVISOR_BASE}/team`,
    },
    {
      name: "Leave Requests",
      href: `${SUPERVISOR_BASE}/leaves`,
    },
    {
      name: "WFH Requests",
      href: `${SUPERVISOR_BASE}/wfh`,
    },
  ],
  employee: [
    {
      name: "Dashboard",
      href: `${EMPLOYEE_BASE}/dashboard`,
    },
    {
      name: "Profile",
      href: `${EMPLOYEE_BASE}/profile`,
    },
    {
      name: "Tasks",
      href: `${EMPLOYEE_BASE}/tasks`,
    },
    {
      name: "Projects",
      href: `${EMPLOYEE_BASE}/projects`,
    },
    {
      name: "Leaves",
      href: `${EMPLOYEE_BASE}/leaves`,
      subMenu: [
        { name: "Overview", href: `${EMPLOYEE_BASE}/leaves` },
        { name: "Apply Leave", href: `${EMPLOYEE_BASE}/leaves/apply` },
      ],
    },
    {
      name: "WFH",
      href: `${EMPLOYEE_BASE}/wfh`,
      subMenu: [
        { name: "Overview", href: `${EMPLOYEE_BASE}/wfh` },
        { name: "Request WFH", href: `${EMPLOYEE_BASE}/wfh/apply` },
      ],
    },
    {
      name: "Attendance",
      href: `${EMPLOYEE_BASE}/attendance`,
    },
  ],
};
