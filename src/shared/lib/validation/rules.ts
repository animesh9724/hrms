/**
 * Shared Lib: Validation Rules
 * 
 * Reusable validation rule definitions.
 */

export interface ValidationRule<T = any> {
  validate: (value: T) => boolean;
  message: string;
}

export const validationRules = {
  // Required field
  required: <T>(message: string = 'This field is required'): ValidationRule<T> => ({
    validate: (value) => {
      if (typeof value === 'string') return value.trim().length > 0;
      if (Array.isArray(value)) return value.length > 0;
      return value !== null && value !== undefined;
    },
    message,
  }),

  // Minimum length
  minLength: (min: number, message?: string): ValidationRule<string> => ({
    validate: (value) => value.length >= min,
    message: message || `Must be at least ${min} characters`,
  }),

  // Maximum length
  maxLength: (max: number, message?: string): ValidationRule<string> => ({
    validate: (value) => value.length <= max,
    message: message || `Must be at most ${max} characters`,
  }),

  // Minimum value
  min: (min: number, message?: string): ValidationRule<number> => ({
    validate: (value) => value >= min,
    message: message || `Must be at least ${min}`,
  }),

  // Maximum value
  max: (max: number, message?: string): ValidationRule<number> => ({
    validate: (value) => value <= max,
    message: message || `Must be at most ${max}`,
  }),

  // Email format
  email: (message: string = 'Invalid email address'): ValidationRule<string> => ({
    validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
    message,
  }),

  // Phone format
  phone: (message: string = 'Invalid phone number'): ValidationRule<string> => ({
    validate: (value) => /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/.test(value.replace(/\s/g, '')),
    message,
  }),

  // URL format
  url: (message: string = 'Invalid URL'): ValidationRule<string> => ({
    validate: (value) => {
      try {
        new URL(value);
        return true;
      } catch {
        return false;
      }
    },
    message,
  }),

  // Pattern matching
  pattern: (regex: RegExp, message: string): ValidationRule<string> => ({
    validate: (value) => regex.test(value),
    message,
  }),

  // Alphanumeric only
  alphanumeric: (message: string = 'Must contain only letters and numbers'): ValidationRule<string> => ({
    validate: (value) => /^[a-zA-Z0-9]+$/.test(value),
    message,
  }),

  // Letters only
  alpha: (message: string = 'Must contain only letters'): ValidationRule<string> => ({
    validate: (value) => /^[a-zA-Z]+$/.test(value),
    message,
  }),

  // Numbers only
  numeric: (message: string = 'Must contain only numbers'): ValidationRule<string> => ({
    validate: (value) => /^[0-9]+$/.test(value),
    message,
  }),

  // Match another field
  match: <T>(otherValue: T, message: string = 'Values do not match'): ValidationRule<T> => ({
    validate: (value) => value === otherValue,
    message,
  }),

  // Date in the past
  pastDate: (message: string = 'Date must be in the past'): ValidationRule<Date | string> => ({
    validate: (value) => {
      const date = typeof value === 'string' ? new Date(value) : value;
      return date < new Date();
    },
    message,
  }),

  // Date in the future
  futureDate: (message: string = 'Date must be in the future'): ValidationRule<Date | string> => ({
    validate: (value) => {
      const date = typeof value === 'string' ? new Date(value) : value;
      return date > new Date();
    },
    message,
  }),

  // Age validation
  minAge: (age: number, message?: string): ValidationRule<Date | string> => ({
    validate: (value) => {
      const birthDate = typeof value === 'string' ? new Date(value) : value;
      const today = new Date();
      const userAge = today.getFullYear() - birthDate.getFullYear();
      const monthDiff = today.getMonth() - birthDate.getMonth();
      
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        return userAge - 1 >= age;
      }
      
      return userAge >= age;
    },
    message: message || `Must be at least ${age} years old`,
  }),

  // File size
  fileSize: (maxSizeMB: number, message?: string): ValidationRule<File> => ({
    validate: (file) => {
      const maxSizeBytes = maxSizeMB * 1024 * 1024;
      return file.size <= maxSizeBytes;
    },
    message: message || `File size must be less than ${maxSizeMB}MB`,
  }),

  // File type
  fileType: (allowedTypes: string[], message?: string): ValidationRule<File> => ({
    validate: (file) => allowedTypes.includes(file.type),
    message: message || `File type must be one of: ${allowedTypes.join(', ')}`,
  }),

  // Password strength
  strongPassword: (message: string = 'Password must contain at least 8 characters, one uppercase, one lowercase, one number, and one special character'): ValidationRule<string> => ({
    validate: (value) =>
      value.length >= 8 &&
      /[A-Z]/.test(value) &&
      /[a-z]/.test(value) &&
      /[0-9]/.test(value) &&
      /[!@#$%^&*(),.?":{}|<>]/.test(value),
    message,
  }),

  // Custom validator
  custom: <T>(validateFn: (value: T) => boolean, message: string): ValidationRule<T> => ({
    validate: validateFn,
    message,
  }),
};

/**
 * Validate a value against multiple rules
 */
export function validateValue<T>(value: T, rules: ValidationRule<T>[]): {
  isValid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  for (const rule of rules) {
    if (!rule.validate(value)) {
      errors.push(rule.message);
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Validate multiple fields
 */
export function validateFields(
  fields: Record<string, { value: any; rules: ValidationRule[] }>
): {
  isValid: boolean;
  errors: Record<string, string[]>;
} {
  const errors: Record<string, string[]> = {};

  for (const [fieldName, { value, rules }] of Object.entries(fields)) {
    const result = validateValue(value, rules);
    if (!result.isValid) {
      errors[fieldName] = result.errors;
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
