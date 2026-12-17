/**
 * Shared: API Endpoints
 * Centralized API endpoint constants
 */

export const API_ENDPOINTS = {
  // Auth
  LOGIN: '/auth/login',
  LOGOUT: '/auth/logout',
  REFRESH: '/auth/refresh',
  ME: '/auth/me',

  // Employee
  EMPLOYEES: '/employees',
  EMPLOYEE_BY_ID: (id: string) => `/employees/${id}`,
  EMPLOYEE_PERMISSIONS: (id: string) => `/employees/${id}/permissions`,

  // Leave
  LEAVES: '/leaves',
  LEAVE_BY_ID: (id: string) => `/leaves/${id}`,
  LEAVE_APPLY: '/leaves/apply',
  LEAVE_APPROVE: (id: string) => `/leaves/${id}/approve`,
  LEAVE_REJECT: (id: string) => `/leaves/${id}/reject`,
  LEAVE_CANCEL: (id: string) => `/leaves/${id}/cancel`,
  LEAVE_BALANCE: (employeeId: string) => `/leaves/balance/${employeeId}`,
  LEAVE_EXPORT: '/leaves/export',

  // WFH
  WFH: '/wfh',
  WFH_BY_ID: (id: string) => `/wfh/${id}`,
  WFH_APPLY: '/wfh/apply',
  WFH_APPROVE: (id: string) => `/wfh/${id}/approve`,
  WFH_REJECT: (id: string) => `/wfh/${id}/reject`,
  WFH_CANCEL: (id: string) => `/wfh/${id}/cancel`,

  // Timesheet
  TIMESHEETS: '/timesheets',
  TIMESHEET_BY_ID: (id: string) => `/timesheets/${id}`,
  TIMESHEET_SUBMIT: '/timesheets/submit',
  TIMESHEET_REVIEW: (id: string) => `/timesheets/${id}/review`,
  TIMESHEET_EXPORT: '/timesheets/export',

  // Attendance
  ATTENDANCE: '/attendance',
  ATTENDANCE_BY_EMPLOYEE: (employeeId: string) => `/attendance/${employeeId}`,
  ATTENDANCE_STATS: (employeeId: string) => `/attendance/${employeeId}/stats`,

  // Projects
  PROJECTS: '/projects',
  PROJECT_BY_ID: (id: string) => `/projects/${id}`,
  PROJECT_CREATE: '/projects/create',
  PROJECT_UPDATE: (id: string) => `/projects/${id}/update`,
  PROJECT_TEAM: (id: string) => `/projects/${id}/team`,
  PROJECT_ASSIGN_MEMBER: (id: string) => `/projects/${id}/assign`,
  PROJECT_PROGRESS: (id: string) => `/projects/${id}/progress`,

  // Events
  EVENTS: '/events',
  EVENT_BY_ID: (id: string) => `/events/${id}`,
  EVENT_CREATE: '/events/create',
  EVENT_UPDATE: (id: string) => `/events/${id}/update`,
  EVENT_DELETE: (id: string) => `/events/${id}`,
  UPCOMING_EVENTS: '/events/upcoming',

  // Holidays
  HOLIDAYS: '/holidays',
  HOLIDAY_BY_ID: (id: string) => `/holidays/${id}`,
  HOLIDAY_CREATE: '/holidays/create',

  // Tickets
  TICKETS: '/tickets',
  TICKET_BY_ID: (id: string) => `/tickets/${id}`,
  TICKET_CREATE: '/tickets/create',
  TICKET_RESOLVE: (id: string) => `/tickets/${id}/resolve`,

  // Org Units
  ORG_UNITS: '/org-units',
  ORG_UNIT_BY_ID: (id: string) => `/org-units/${id}`,

  // Reports
  REPORTS_LEAVE: '/reports/leave',
  REPORTS_ATTENDANCE: '/reports/attendance',
  REPORTS_ORG_UNIT: '/reports/org-unit',
} as const;
