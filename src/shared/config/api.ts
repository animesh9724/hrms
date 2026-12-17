/**
 * Shared Config: API
 * 
 * API configuration for the HRMS application.
 */

import { env } from './env';

/**
 * API configuration
 */
export const API_CONFIG = {
  /**
   * Base API URL
   */
  BASE_URL: env.API_URL || 'http://localhost:3000/api',

  /**
   * API version
   */
  VERSION: 'v1',

  /**
   * Request timeout in milliseconds
   */
  TIMEOUT: 30000, // 30 seconds

  /**
   * Retry configuration
   */
  RETRY: {
    /**
     * Number of retry attempts
     */
    MAX_ATTEMPTS: 3,

    /**
     * Retry delay in milliseconds
     */
    DELAY: 1000,

    /**
     * Exponential backoff multiplier
     */
    BACKOFF_MULTIPLIER: 2,

    /**
     * HTTP status codes to retry
     */
    RETRY_STATUS_CODES: [408, 429, 500, 502, 503, 504],
  },

  /**
   * Cache configuration
   */
  CACHE: {
    /**
     * Enable caching
     */
    ENABLED: true,

    /**
     * Default cache TTL in milliseconds
     */
    DEFAULT_TTL: 5 * 60 * 1000, // 5 minutes

    /**
     * Max cache size (number of entries)
     */
    MAX_SIZE: 100,
  },

  /**
   * Headers configuration
   */
  HEADERS: {
    /**
     * Default content type
     */
    CONTENT_TYPE: 'application/json',

    /**
     * Accept header
     */
    ACCEPT: 'application/json',

    /**
     * Custom headers
     */
    CUSTOM: {
      'X-Client-Version': '1.0.0',
      'X-Client-Platform': 'web',
    },
  },

  /**
   * Authentication configuration
   */
  AUTH: {
    /**
     * Token storage key
     */
    TOKEN_KEY: 'auth_token',

    /**
     * Refresh token storage key
     */
    REFRESH_TOKEN_KEY: 'refresh_token',

    /**
     * Token type (Bearer, etc.)
     */
    TOKEN_TYPE: 'Bearer',

    /**
     * Auto refresh token
     */
    AUTO_REFRESH: true,

    /**
     * Refresh threshold (refresh when token expires in X milliseconds)
     */
    REFRESH_THRESHOLD: 5 * 60 * 1000, // 5 minutes
  },

  /**
   * Pagination defaults
   */
  PAGINATION: {
    /**
     * Default page size
     */
    DEFAULT_PAGE_SIZE: 10,

    /**
     * Available page sizes
     */
    PAGE_SIZE_OPTIONS: [10, 25, 50, 100],

    /**
     * Max page size
     */
    MAX_PAGE_SIZE: 100,
  },

  /**
   * Upload configuration
   */
  UPLOAD: {
    /**
     * Max file size in bytes (10MB)
     */
    MAX_FILE_SIZE: 10 * 1024 * 1024,

    /**
     * Allowed file types
     */
    ALLOWED_TYPES: [
      'image/jpeg',
      'image/png',
      'image/gif',
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    ],

    /**
     * Chunk size for large uploads (1MB)
     */
    CHUNK_SIZE: 1 * 1024 * 1024,
  },

  /**
   * Rate limiting
   */
  RATE_LIMIT: {
    /**
     * Max requests per window
     */
    MAX_REQUESTS: 100,

    /**
     * Time window in milliseconds
     */
    WINDOW_MS: 60 * 1000, // 1 minute
  },
} as const;

/**
 * API endpoint groups
 */
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    REGISTER: '/auth/register',
    REFRESH: '/auth/refresh',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
    VERIFY_EMAIL: '/auth/verify-email',
    PROFILE: '/auth/profile',
  },

  EMPLOYEES: {
    BASE: '/employees',
    BY_ID: (id: string | number) => `/employees/${id}`,
    SEARCH: '/employees/search',
    EXPORT: '/employees/export',
  },

  LEAVES: {
    BASE: '/leaves',
    BY_ID: (id: string | number) => `/leaves/${id}`,
    APPLY: '/leaves/apply',
    APPROVE: (id: string | number) => `/leaves/${id}/approve`,
    REJECT: (id: string | number) => `/leaves/${id}/reject`,
    CANCEL: (id: string | number) => `/leaves/${id}/cancel`,
    BALANCE: '/leaves/balance',
    HISTORY: '/leaves/history',
    EXPORT: '/leaves/export',
  },

  ATTENDANCE: {
    BASE: '/attendance',
    BY_ID: (id: string | number) => `/attendance/${id}`,
    MARK: '/attendance/mark',
    CHECKIN: '/attendance/checkin',
    CHECKOUT: '/attendance/checkout',
    HISTORY: '/attendance/history',
    EXPORT: '/attendance/export',
  },

  WFH: {
    BASE: '/wfh',
    BY_ID: (id: string | number) => `/wfh/${id}`,
    APPLY: '/wfh/apply',
    APPROVE: (id: string | number) => `/wfh/${id}/approve`,
    REJECT: (id: string | number) => `/wfh/${id}/reject`,
    CANCEL: (id: string | number) => `/wfh/${id}/cancel`,
  },

  TIMESHEETS: {
    BASE: '/timesheets',
    BY_ID: (id: string | number) => `/timesheets/${id}`,
    SUBMIT: '/timesheets/submit',
    APPROVE: (id: string | number) => `/timesheets/${id}/approve`,
    REJECT: (id: string | number) => `/timesheets/${id}/reject`,
    EXPORT: '/timesheets/export',
  },

  PROJECTS: {
    BASE: '/projects',
    BY_ID: (id: string | number) => `/projects/${id}`,
    MEMBERS: (id: string | number) => `/projects/${id}/members`,
    TASKS: (id: string | number) => `/projects/${id}/tasks`,
    PROGRESS: (id: string | number) => `/projects/${id}/progress`,
  },

  TICKETS: {
    BASE: '/tickets',
    BY_ID: (id: string | number) => `/tickets/${id}`,
    ASSIGN: (id: string | number) => `/tickets/${id}/assign`,
    RESOLVE: (id: string | number) => `/tickets/${id}/resolve`,
    COMMENTS: (id: string | number) => `/tickets/${id}/comments`,
  },

  EVENTS: {
    BASE: '/events',
    BY_ID: (id: string | number) => `/events/${id}`,
    UPCOMING: '/events/upcoming',
    CALENDAR: '/events/calendar',
  },

  HOLIDAYS: {
    BASE: '/holidays',
    BY_ID: (id: string | number) => `/holidays/${id}`,
    UPCOMING: '/holidays/upcoming',
    CALENDAR: '/holidays/calendar',
  },

  REPORTS: {
    LEAVES: '/reports/leaves',
    ATTENDANCE: '/reports/attendance',
    TIMESHEETS: '/reports/timesheets',
    PROJECTS: '/reports/projects',
    CUSTOM: '/reports/custom',
  },

  ORG_UNITS: {
    BASE: '/org-units',
    BY_ID: (id: string | number) => `/org-units/${id}`,
    TREE: '/org-units/tree',
  },

  SYSTEM: {
    HEALTH: '/system/health',
    VERSION: '/system/version',
    SETTINGS: '/system/settings',
  },
} as const;

/**
 * API response status codes
 */
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  ACCEPTED: 202,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  METHOD_NOT_ALLOWED: 405,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER_ERROR: 500,
  BAD_GATEWAY: 502,
  SERVICE_UNAVAILABLE: 503,
  GATEWAY_TIMEOUT: 504,
} as const;
