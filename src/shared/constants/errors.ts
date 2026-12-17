/**
 * Shared Constants: Errors
 * 
 * Error messages and error codes.
 */

/**
 * Error codes
 */
export const ERROR_CODES = {
  // Authentication errors (1xxx)
  UNAUTHORIZED: 'AUTH_1001',
  INVALID_CREDENTIALS: 'AUTH_1002',
  TOKEN_EXPIRED: 'AUTH_1003',
  TOKEN_INVALID: 'AUTH_1004',
  SESSION_EXPIRED: 'AUTH_1005',
  INSUFFICIENT_PERMISSIONS: 'AUTH_1006',

  // Validation errors (2xxx)
  VALIDATION_ERROR: 'VAL_2001',
  REQUIRED_FIELD: 'VAL_2002',
  INVALID_FORMAT: 'VAL_2003',
  INVALID_VALUE: 'VAL_2004',
  OUT_OF_RANGE: 'VAL_2005',
  DUPLICATE_ENTRY: 'VAL_2006',

  // Resource errors (3xxx)
  NOT_FOUND: 'RES_3001',
  ALREADY_EXISTS: 'RES_3002',
  CONFLICT: 'RES_3003',
  GONE: 'RES_3004',

  // Business logic errors (4xxx)
  INSUFFICIENT_BALANCE: 'BIZ_4001',
  LEAVE_OVERLAP: 'BIZ_4002',
  INVALID_DATE_RANGE: 'BIZ_4003',
  PAST_DATE_NOT_ALLOWED: 'BIZ_4004',
  FUTURE_DATE_NOT_ALLOWED: 'BIZ_4005',
  MAX_LIMIT_EXCEEDED: 'BIZ_4006',
  OPERATION_NOT_ALLOWED: 'BIZ_4007',

  // Server errors (5xxx)
  INTERNAL_ERROR: 'SRV_5001',
  SERVICE_UNAVAILABLE: 'SRV_5002',
  DATABASE_ERROR: 'SRV_5003',
  EXTERNAL_SERVICE_ERROR: 'SRV_5004',
  TIMEOUT: 'SRV_5005',

  // Network errors (6xxx)
  NETWORK_ERROR: 'NET_6001',
  CONNECTION_REFUSED: 'NET_6002',
  REQUEST_TIMEOUT: 'NET_6003',
  TOO_MANY_REQUESTS: 'NET_6004',
} as const;

/**
 * Error messages
 */
export const ERROR_MESSAGES = {
  // Authentication
  [ERROR_CODES.UNAUTHORIZED]: 'You are not authorized to access this resource',
  [ERROR_CODES.INVALID_CREDENTIALS]: 'Invalid email or password',
  [ERROR_CODES.TOKEN_EXPIRED]: 'Your session has expired. Please login again',
  [ERROR_CODES.TOKEN_INVALID]: 'Invalid authentication token',
  [ERROR_CODES.SESSION_EXPIRED]: 'Your session has expired. Please login again',
  [ERROR_CODES.INSUFFICIENT_PERMISSIONS]: 'You do not have permission to perform this action',

  // Validation
  [ERROR_CODES.VALIDATION_ERROR]: 'Validation failed. Please check your input',
  [ERROR_CODES.REQUIRED_FIELD]: 'This field is required',
  [ERROR_CODES.INVALID_FORMAT]: 'Invalid format',
  [ERROR_CODES.INVALID_VALUE]: 'Invalid value provided',
  [ERROR_CODES.OUT_OF_RANGE]: 'Value is out of acceptable range',
  [ERROR_CODES.DUPLICATE_ENTRY]: 'This entry already exists',

  // Resource
  [ERROR_CODES.NOT_FOUND]: 'The requested resource was not found',
  [ERROR_CODES.ALREADY_EXISTS]: 'This resource already exists',
  [ERROR_CODES.CONFLICT]: 'Resource conflict detected',
  [ERROR_CODES.GONE]: 'This resource is no longer available',

  // Business Logic
  [ERROR_CODES.INSUFFICIENT_BALANCE]: 'Insufficient leave balance',
  [ERROR_CODES.LEAVE_OVERLAP]: 'Leave dates overlap with existing leave',
  [ERROR_CODES.INVALID_DATE_RANGE]: 'Invalid date range',
  [ERROR_CODES.PAST_DATE_NOT_ALLOWED]: 'Past dates are not allowed',
  [ERROR_CODES.FUTURE_DATE_NOT_ALLOWED]: 'Future dates are not allowed',
  [ERROR_CODES.MAX_LIMIT_EXCEEDED]: 'Maximum limit exceeded',
  [ERROR_CODES.OPERATION_NOT_ALLOWED]: 'This operation is not allowed',

  // Server
  [ERROR_CODES.INTERNAL_ERROR]: 'An internal server error occurred',
  [ERROR_CODES.SERVICE_UNAVAILABLE]: 'Service is temporarily unavailable',
  [ERROR_CODES.DATABASE_ERROR]: 'Database error occurred',
  [ERROR_CODES.EXTERNAL_SERVICE_ERROR]: 'External service error',
  [ERROR_CODES.TIMEOUT]: 'Request timeout',

  // Network
  [ERROR_CODES.NETWORK_ERROR]: 'Network error occurred',
  [ERROR_CODES.CONNECTION_REFUSED]: 'Connection refused',
  [ERROR_CODES.REQUEST_TIMEOUT]: 'Request timeout',
  [ERROR_CODES.TOO_MANY_REQUESTS]: 'Too many requests. Please try again later',

  // Generic
  UNKNOWN_ERROR: 'An unknown error occurred',
  SOMETHING_WENT_WRONG: 'Something went wrong. Please try again',
} as const;

/**
 * User-friendly error messages
 */
export const USER_ERROR_MESSAGES = {
  // Forms
  FORM_INVALID: 'Please correct the errors in the form',
  FORM_SUBMIT_FAILED: 'Failed to submit form. Please try again',

  // Operations
  SAVE_FAILED: 'Failed to save changes',
  DELETE_FAILED: 'Failed to delete item',
  UPDATE_FAILED: 'Failed to update item',
  CREATE_FAILED: 'Failed to create item',
  LOAD_FAILED: 'Failed to load data',

  // Network
  NO_INTERNET: 'No internet connection',
  SLOW_NETWORK: 'Slow network detected',

  // Generic
  TRY_AGAIN: 'Please try again',
  CONTACT_SUPPORT: 'If the problem persists, please contact support',
} as const;

/**
 * Field-specific validation messages
 */
export const FIELD_ERROR_MESSAGES = {
  EMAIL_REQUIRED: 'Email is required',
  EMAIL_INVALID: 'Please enter a valid email address',
  PASSWORD_REQUIRED: 'Password is required',
  PASSWORD_TOO_SHORT: 'Password must be at least 8 characters',
  PASSWORD_WEAK: 'Password is too weak',
  PASSWORDS_DONT_MATCH: 'Passwords do not match',
  NAME_REQUIRED: 'Name is required',
  DATE_REQUIRED: 'Date is required',
  DATE_INVALID: 'Invalid date',
  FILE_TOO_LARGE: 'File is too large',
  FILE_TYPE_INVALID: 'Invalid file type',
  PHONE_INVALID: 'Invalid phone number',
  URL_INVALID: 'Invalid URL',
} as const;

/**
 * Success messages
 */
export const SUCCESS_MESSAGES = {
  SAVED: 'Changes saved successfully',
  CREATED: 'Created successfully',
  UPDATED: 'Updated successfully',
  DELETED: 'Deleted successfully',
  SUBMITTED: 'Submitted successfully',
  APPROVED: 'Approved successfully',
  REJECTED: 'Rejected successfully',
  CANCELLED: 'Cancelled successfully',
  COPIED: 'Copied to clipboard',
  SENT: 'Sent successfully',
} as const;
