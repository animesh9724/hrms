/**
 * Shared Constants: Routes
 * 
 * Route path constants for the application.
 */

/**
 * Public routes (no authentication required)
 */
export const PUBLIC_ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  FORGOT_PASSWORD: '/forgot-password',
  RESET_PASSWORD: '/reset-password',
  VERIFY_EMAIL: '/verify-email',
} as const;

/**
 * Dashboard routes
 */
export const DASHBOARD_ROUTES = {
  ROOT: '/dashboard',
  PROFILE: '/profile',
  SETTINGS: '/settings',
} as const;

/**
 * Employee routes
 */
export const EMPLOYEE_ROUTES = {
  LIST: '/employees',
  DETAIL: (id: string | number) => `/employees/${id}`,
  CREATE: '/employees/create',
  EDIT: (id: string | number) => `/employees/${id}/edit`,
} as const;

/**
 * Leave routes
 */
export const LEAVE_ROUTES = {
  LIST: '/leave',
  DETAIL: (id: string | number) => `/leave/${id}`,
  APPLY: '/leave/apply',
  HISTORY: '/leave/history',
  BALANCE: '/leave/balance',
  CALENDAR: '/leave/calendar',
} as const;

/**
 * Attendance routes
 */
export const ATTENDANCE_ROUTES = {
  ROOT: '/attendance',
  HISTORY: '/attendance/history',
  MARK: '/attendance/mark',
  REPORTS: '/attendance/reports',
} as const;

/**
 * WFH routes
 */
export const WFH_ROUTES = {
  LIST: '/wfh',
  DETAIL: (id: string | number) => `/wfh/${id}`,
  APPLY: '/wfh/apply',
  HISTORY: '/wfh/history',
  CALENDAR: '/wfh/calendar',
} as const;

/**
 * Timesheet routes
 */
export const TIMESHEET_ROUTES = {
  ROOT: '/timesheet',
  DETAIL: (id: string | number) => `/timesheet/${id}`,
  SUBMIT: '/timesheet/submit',
  HISTORY: '/timesheet/history',
  REVIEW: '/timesheet/review',
} as const;

/**
 * Project routes
 */
export const PROJECT_ROUTES = {
  LIST: '/projects',
  DETAIL: (id: string | number) => `/projects/${id}`,
  CREATE: '/projects/create',
  EDIT: (id: string | number) => `/projects/${id}/edit`,
  TASKS: (id: string | number) => `/projects/${id}/tasks`,
  CALENDAR: '/projects/calendar',
} as const;

/**
 * Ticket routes
 */
export const TICKET_ROUTES = {
  LIST: '/tickets',
  DETAIL: (id: string | number) => `/tickets/${id}`,
  CREATE: '/tickets/create',
  MY_TICKETS: '/tickets/my-tickets',
  ASSIGNED: '/tickets/assigned',
} as const;

/**
 * Event routes
 */
export const EVENT_ROUTES = {
  LIST: '/events',
  DETAIL: (id: string | number) => `/events/${id}`,
  CREATE: '/events/create',
  CALENDAR: '/events/calendar',
  UPCOMING: '/events/upcoming',
} as const;

/**
 * Holiday routes
 */
export const HOLIDAY_ROUTES = {
  LIST: '/holidays',
  CREATE: '/holidays/create',
  CALENDAR: '/holidays/calendar',
} as const;

/**
 * Report routes
 */
export const REPORT_ROUTES = {
  ROOT: '/reports',
  LEAVES: '/reports/leaves',
  ATTENDANCE: '/reports/attendance',
  TIMESHEETS: '/reports/timesheets',
  PROJECTS: '/reports/projects',
  CUSTOM: '/reports/custom',
} as const;

/**
 * Admin routes
 */
export const ADMIN_ROUTES = {
  ROOT: '/admin',
  USERS: '/admin/users',
  ROLES: '/admin/roles',
  PERMISSIONS: '/admin/permissions',
  ORG_UNITS: '/admin/org-units',
  SETTINGS: '/admin/settings',
  LOGS: '/admin/logs',
} as const;

/**
 * API routes
 */
export const API_ROUTES = {
  BASE: '/api',
  HEALTH: '/api/health',
  AUTH: {
    LOGIN: '/api/auth/login',
    LOGOUT: '/api/auth/logout',
    REFRESH: '/api/auth/refresh',
    PROFILE: '/api/auth/profile',
  },
} as const;

/**
 * All protected routes (require authentication)
 */
export const PROTECTED_ROUTES = [
  DASHBOARD_ROUTES.ROOT,
  '/employees',
  '/leave',
  '/attendance',
  '/wfh',
  '/timesheet',
  '/projects',
  '/tickets',
  '/events',
  '/reports',
  '/admin',
] as const;

/**
 * Routes that require specific roles
 */
export const ROLE_RESTRICTED_ROUTES = {
  ADMIN: ['/admin'],
  MANAGER: ['/reports', '/admin/org-units'],
  SUPER_ADMIN: ['/admin/settings', '/admin/logs'],
} as const;

/**
 * Default redirect after login
 */
export const DEFAULT_LOGIN_REDIRECT = DASHBOARD_ROUTES.ROOT;

/**
 * Default redirect after logout
 */
export const DEFAULT_LOGOUT_REDIRECT = PUBLIC_ROUTES.LOGIN;

/**
 * Unauthorized redirect
 */
export const UNAUTHORIZED_REDIRECT = PUBLIC_ROUTES.LOGIN;
