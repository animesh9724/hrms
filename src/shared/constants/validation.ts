/**
 * Shared Constants: Validation
 * 
 * Validation messages and rules.
 */

/**
 * Common validation messages
 */
export const VALIDATION_MESSAGES = {
  // Required fields
  REQUIRED: 'This field is required',
  REQUIRED_FIELD: (field: string) => `${field} is required`,

  // String validation
  MIN_LENGTH: (min: number) => `Must be at least ${min} characters`,
  MAX_LENGTH: (max: number) => `Must be at most ${max} characters`,
  EXACT_LENGTH: (length: number) => `Must be exactly ${length} characters`,
  
  // Number validation
  MIN_VALUE: (min: number) => `Must be at least ${min}`,
  MAX_VALUE: (max: number) => `Must be at most ${max}`,
  POSITIVE_NUMBER: 'Must be a positive number',
  INTEGER: 'Must be a whole number',
  
  // Email validation
  EMAIL_INVALID: 'Please enter a valid email address',
  EMAIL_REQUIRED: 'Email is required',
  
  // Password validation
  PASSWORD_REQUIRED: 'Password is required',
  PASSWORD_MIN_LENGTH: (min: number) => `Password must be at least ${min} characters`,
  PASSWORD_WEAK: 'Password is too weak',
  PASSWORD_REQUIREMENTS: 'Password must contain uppercase, lowercase, number, and special character',
  PASSWORDS_MATCH: 'Passwords must match',
  
  // Phone validation
  PHONE_INVALID: 'Please enter a valid phone number',
  PHONE_REQUIRED: 'Phone number is required',
  
  // URL validation
  URL_INVALID: 'Please enter a valid URL',
  
  // Date validation
  DATE_INVALID: 'Please enter a valid date',
  DATE_REQUIRED: 'Date is required',
  DATE_PAST: 'Date must be in the past',
  DATE_FUTURE: 'Date must be in the future',
  DATE_RANGE_INVALID: 'End date must be after start date',
  
  // File validation
  FILE_REQUIRED: 'Please select a file',
  FILE_TOO_LARGE: (max: string) => `File size must be less than ${max}`,
  FILE_TYPE_INVALID: (types: string) => `File must be of type: ${types}`,
  
  // Select validation
  SELECT_OPTION: 'Please select an option',
  
  // Checkbox validation
  MUST_ACCEPT: 'You must accept to continue',
  
  // Custom validation
  INVALID_FORMAT: 'Invalid format',
  INVALID_VALUE: 'Invalid value',
  ALREADY_EXISTS: 'This value already exists',
  NOT_FOUND: 'Not found',
} as const;

/**
 * Validation rules
 */
export const VALIDATION_RULES = {
  // Password
  PASSWORD: {
    MIN_LENGTH: 8,
    MAX_LENGTH: 100,
    REQUIRE_UPPERCASE: true,
    REQUIRE_LOWERCASE: true,
    REQUIRE_NUMBER: true,
    REQUIRE_SPECIAL: true,
  },

  // Email
  EMAIL: {
    MAX_LENGTH: 255,
    PATTERN: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  },

  // Phone
  PHONE: {
    MIN_LENGTH: 10,
    MAX_LENGTH: 15,
  },

  // Name
  NAME: {
    MIN_LENGTH: 2,
    MAX_LENGTH: 100,
    PATTERN: /^[a-zA-Z\s'-]+$/,
  },

  // Username
  USERNAME: {
    MIN_LENGTH: 3,
    MAX_LENGTH: 30,
    PATTERN: /^[a-zA-Z0-9_-]+$/,
  },

  // File upload
  FILE: {
    MAX_SIZE: 10 * 1024 * 1024, // 10MB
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
  },

  // Image upload
  IMAGE: {
    MAX_SIZE: 5 * 1024 * 1024, // 5MB
    ALLOWED_TYPES: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
    MAX_WIDTH: 4000,
    MAX_HEIGHT: 4000,
  },

  // Text fields
  TEXT: {
    SHORT: {
      MAX_LENGTH: 100,
    },
    MEDIUM: {
      MAX_LENGTH: 255,
    },
    LONG: {
      MAX_LENGTH: 1000,
    },
  },

  // Numbers
  NUMBER: {
    PERCENTAGE: {
      MIN: 0,
      MAX: 100,
    },
    POSITIVE: {
      MIN: 0,
    },
  },

  // Date
  DATE: {
    MIN_AGE: 18,
    MAX_AGE: 100,
  },
} as const;

/**
 * Regex patterns
 */
export const VALIDATION_PATTERNS = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE: /^\+?[\d\s-()]+$/,
  URL: /^https?:\/\/.+/,
  USERNAME: /^[a-zA-Z0-9_-]+$/,
  ALPHANUMERIC: /^[a-zA-Z0-9]+$/,
  ALPHA: /^[a-zA-Z]+$/,
  NUMERIC: /^\d+$/,
  POSTAL_CODE: {
    US: /^\d{5}(-\d{4})?$/,
    UK: /^[A-Z]{1,2}\d{1,2}[A-Z]?\s?\d[A-Z]{2}$/i,
    CA: /^[A-Z]\d[A-Z]\s?\d[A-Z]\d$/i,
    IN: /^\d{6}$/,
  },
  HEX_COLOR: /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/,
  IPV4: /^(\d{1,3}\.){3}\d{1,3}$/,
} as const;

/**
 * Field-specific validation
 */
export const FIELD_VALIDATION = {
  // Leave application
  LEAVE: {
    MIN_DAYS: 0.5,
    MAX_DAYS: 30,
    MAX_ADVANCE_DAYS: 90,
  },

  // Timesheet
  TIMESHEET: {
    MIN_HOURS: 0,
    MAX_HOURS: 24,
    MIN_MINUTES: 0,
    MAX_MINUTES: 59,
  },

  // Project
  PROJECT: {
    NAME: {
      MIN_LENGTH: 3,
      MAX_LENGTH: 100,
    },
    DESCRIPTION: {
      MAX_LENGTH: 1000,
    },
  },

  // Ticket
  TICKET: {
    TITLE: {
      MIN_LENGTH: 5,
      MAX_LENGTH: 200,
    },
    DESCRIPTION: {
      MIN_LENGTH: 10,
      MAX_LENGTH: 2000,
    },
  },
} as const;
