/**
 * Shared: Environment Configuration
 * Type-safe environment variables
 */

/**
 * Get environment variable with fallback
 */
function getEnvVar(key: string, fallback?: string): string {
  if (typeof process !== 'undefined' && process.env) {
    return process.env[key] || fallback || '';
  }
  return fallback || '';
}

/**
 * Environment variables configuration
 */
export const env = {
  // API URLs
  API_URL: getEnvVar('NEXT_PUBLIC_API_URL', 'http://localhost:3000/api'),
  APP_URL: getEnvVar('NEXT_PUBLIC_APP_URL', 'http://localhost:3000'),

  // Environment
  NODE_ENV: getEnvVar('NODE_ENV', 'development'),
  IS_PRODUCTION: getEnvVar('NODE_ENV') === 'production',
  IS_DEVELOPMENT: getEnvVar('NODE_ENV') === 'development',
  IS_TEST: getEnvVar('NODE_ENV') === 'test',

  // Feature flags
  ENABLE_ANALYTICS: getEnvVar('NEXT_PUBLIC_ENABLE_ANALYTICS', 'false') === 'true',
  ENABLE_DEBUG: getEnvVar('NEXT_PUBLIC_ENABLE_DEBUG', 'false') === 'true',

  // App config
  APP_NAME: getEnvVar('NEXT_PUBLIC_APP_NAME', 'HRMS Next'),
  APP_VERSION: getEnvVar('NEXT_PUBLIC_APP_VERSION', '1.0.0'),

  // Auth
  SESSION_TIMEOUT: parseInt(getEnvVar('NEXT_PUBLIC_SESSION_TIMEOUT', '3600'), 10), // 1 hour in seconds
} as const;

/**
 * Validate required environment variables
 */
export function validateEnv(): void {
  const requiredVars = ['NEXT_PUBLIC_API_URL'];

  if (env.IS_PRODUCTION) {
    const missing = requiredVars.filter((key) => !getEnvVar(key));

    if (missing.length > 0) {
      throw new Error(
        `Missing required environment variables in production: ${missing.join(', ')}`
      );
    }
  }
}

// Validate on module load in production
if (env.IS_PRODUCTION) {
  validateEnv();
}
