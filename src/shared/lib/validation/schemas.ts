/**
 * Shared: Validation Utilities
 * Common validation schemas and functions
 */

import { z } from 'zod';

/**
 * Common validation schemas
 */
export const commonSchemas = {
  // Email
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Invalid email address'),

  // Password
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number'),

  // Phone
  phone: z
    .string()
    .regex(/^\+?[1-9]\d{1,14}$/, 'Invalid phone number'),

  // URL
  url: z
    .string()
    .url('Invalid URL'),

  // Date string
  dateString: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Invalid date format (YYYY-MM-DD)'),

  // Positive number
  positiveNumber: z
    .number()
    .positive('Must be a positive number'),

  // Non-negative number
  nonNegativeNumber: z
    .number()
    .nonnegative('Must be zero or positive'),

  // UUID
  uuid: z
    .string()
    .uuid('Invalid UUID'),

  // Non-empty string
  nonEmptyString: z
    .string()
    .min(1, 'This field is required'),
};

/**
 * Validation functions
 */

/**
 * Check if email is valid
 */
export function isValidEmail(email: string): boolean {
  return commonSchemas.email.safeParse(email).success;
}

/**
 * Check if password is strong
 */
export function isStrongPassword(password: string): boolean {
  return commonSchemas.password.safeParse(password).success;
}

/**
 * Check if phone is valid
 */
export function isValidPhone(phone: string): boolean {
  return commonSchemas.phone.safeParse(phone).success;
}

/**
 * Check if URL is valid
 */
export function isValidURL(url: string): boolean {
  return commonSchemas.url.safeParse(url).success;
}

/**
 * Check if date string is valid
 */
export function isValidDateString(date: string): boolean {
  return commonSchemas.dateString.safeParse(date).success;
}

/**
 * Validate file type
 */
export function isValidFileType(file: File, allowedTypes: string[]): boolean {
  return allowedTypes.includes(file.type);
}

/**
 * Validate file size
 */
export function isValidFileSize(file: File, maxSizeInMB: number): boolean {
  const maxSizeInBytes = maxSizeInMB * 1024 * 1024;
  return file.size <= maxSizeInBytes;
}

/**
 * Custom error messages
 */
export const validationMessages = {
  required: (field: string) => `${field} is required`,
  min: (field: string, min: number) => `${field} must be at least ${min} characters`,
  max: (field: string, max: number) => `${field} must not exceed ${max} characters`,
  email: 'Please enter a valid email address',
  phone: 'Please enter a valid phone number',
  url: 'Please enter a valid URL',
  password: 'Password must contain at least 8 characters, one uppercase, one lowercase, and one number',
  match: (field1: string, field2: string) => `${field1} and ${field2} must match`,
  date: 'Please enter a valid date',
  number: 'Please enter a valid number',
  positive: 'Please enter a positive number',
  fileType: (types: string[]) => `File type must be one of: ${types.join(', ')}`,
  fileSize: (maxSize: number) => `File size must not exceed ${maxSize}MB`,
};
