/**
 * Shared: Routes Configuration
 * Application route constants and helpers
 */

/**
 * Application routes
 */
export const ROUTES = {
  // Auth
  HOME: '/',
  LOGIN: '/login',
  LOGOUT: '/logout',

  // Dashboard
  DASHBOARD: '/dashboard',

  // Leave Management
  LEAVE: '/leave',
  LEAVE_APPLY: '/leave/apply',
  LEAVE_HISTORY: '/leave/history',
  LEAVE_APPROVE: '/leave/approve',
  LEAVE_DETAIL: (id: string) => `/leave/${id}`,

  // WFH (Work From Home)
  WFH: '/wfh',
  WFH_APPLY: '/wfh/apply',
  WFH_APPROVE: '/wfh/approve',
  WFH_CANCEL: '/wfh/cancel',
  WFH_DETAIL: (id: string) => `/wfh/${id}`,

  // Timesheet
  TIMESHEET: '/timesheet',
  TIMESHEET_CREATE: '/timesheet/create',
  TIMESHEET_REVIEW: '/timesheet/review',
  TIMESHEET_DETAIL: (id: string) => `/timesheet/${id}`,

  // Attendance
  ATTENDANCE: '/attendance',
  ATTENDANCE_DETAIL: (employeeId: string) => `/attendance/${employeeId}`,

  // Projects
  PROJECTS: '/projects',
  PROJECT_CREATE: '/projects/create',
  PROJECT_DETAIL: (id: string) => `/projects/${id}`,
  PROJECT_TEAM: (id: string) => `/projects/${id}/team`,
  PROJECT_CALENDAR: (id: string) => `/projects/${id}/calendar`,
  PROJECT_PROGRESS: '/projects/progress',
  PROJECT_UPDATE: (id: string) => `/projects/${id}/update`,

  // Events
  EVENTS: '/events',
  EVENT_CREATE: '/events/create',
  EVENT_DETAIL: (id: string) => `/events/${id}`,
  EVENT_UPDATE: (id: string) => `/events/${id}/update`,

  // Tickets
  TICKETS: '/tickets',
  TICKET_CREATE: '/tickets/create',
  TICKET_DETAIL: (id: string) => `/tickets/${id}`,
  TICKET_RESOLVE: (id: string) => `/tickets/${id}/resolve`,

  // Reports
  REPORTS: '/reports',
  REPORTS_LEAVE: '/reports/leave',
  REPORTS_ATTENDANCE: '/reports/attendance',
  REPORTS_ORG_UNIT: '/reports/org-unit',
  REPORTS_TIMESHEET: '/reports/timesheet',

  // Profile
  PROFILE: '/profile',
  PROFILE_EDIT: '/profile/edit',
  PROFILE_SETTINGS: '/profile/settings',

  // Admin (optional for future)
  ADMIN: '/admin',
  ADMIN_USERS: '/admin/users',
  ADMIN_SETTINGS: '/admin/settings',
} as const;

/**
 * Route helpers
 */
export const routeHelpers = {
  /**
   * Check if current path matches route
   */
  isActive: (pathname: string, route: string): boolean => {
    return pathname === route || pathname.startsWith(`${route}/`);
  },

  /**
   * Get breadcrumbs for a route
   */
  getBreadcrumbs: (pathname: string): Array<{ label: string; href: string }> => {
    const segments = pathname.split('/').filter(Boolean);
    const breadcrumbs = [{ label: 'Home', href: '/' }];

    let path = '';
    segments.forEach((segment, index) => {
      path += `/${segment}`;
      const label = segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, ' ');
      breadcrumbs.push({ label, href: path });
    });

    return breadcrumbs;
  },

  /**
   * Check if route requires authentication
   */
  requiresAuth: (pathname: string): boolean => {
    const publicRoutes = [ROUTES.LOGIN, ROUTES.HOME];
    return !publicRoutes.includes(pathname);
  },

  /**
   * Check if route is for a specific role
   */
  isAdminRoute: (pathname: string): boolean => {
    return pathname.startsWith('/admin') || pathname.startsWith('/reports');
  },

  isSupervisorRoute: (pathname: string): boolean => {
    return pathname.includes('/approve') || pathname.includes('/review');
  },
};

/**
 * Route metadata
 */
export const routeMetadata: Record<string, { title: string; description?: string }> = {
  [ROUTES.DASHBOARD]: {
    title: 'Dashboard',
    description: 'View your dashboard and quick stats',
  },
  [ROUTES.LEAVE]: {
    title: 'Leave Management',
    description: 'Manage your leave requests',
  },
  [ROUTES.WFH]: {
    title: 'Work From Home',
    description: 'Manage work from home requests',
  },
  [ROUTES.TIMESHEET]: {
    title: 'Timesheet',
    description: 'Track your work hours',
  },
  [ROUTES.ATTENDANCE]: {
    title: 'Attendance',
    description: 'View attendance records',
  },
  [ROUTES.PROJECTS]: {
    title: 'Projects',
    description: 'Manage projects and teams',
  },
  [ROUTES.EVENTS]: {
    title: 'Events',
    description: 'View upcoming events',
  },
  [ROUTES.TICKETS]: {
    title: 'HR Tickets',
    description: 'Submit and track HR tickets',
  },
  [ROUTES.REPORTS]: {
    title: 'Reports',
    description: 'View analytics and reports',
  },
  [ROUTES.PROFILE]: {
    title: 'Profile',
    description: 'View and edit your profile',
  },
};
