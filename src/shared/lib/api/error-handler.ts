/**
 * Shared Lib: API Error Handler
 * 
 * Global error handling for API requests.
 */

export class ApiError extends Error {
  constructor(
    message: string,
    public statusCode?: number,
    public code?: string,
    public errors?: Record<string, string[]>
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

export interface ErrorResponse {
  message: string;
  statusCode?: number;
  code?: string;
  errors?: Record<string, string[]>;
}

/**
 * Handle API errors and convert them to ApiError instances
 */
export function handleApiError(error: unknown): ApiError {
  // Handle ApiError instances
  if (error instanceof ApiError) {
    return error;
  }

  // Handle fetch errors
  if (error instanceof TypeError) {
    return new ApiError('Network error. Please check your internet connection.', 0, 'NETWORK_ERROR');
  }

  // Handle Response errors
  if (error instanceof Response) {
    return new ApiError(
      `HTTP Error: ${error.statusText}`,
      error.status,
      `HTTP_${error.status}`
    );
  }

  // Handle generic errors
  if (error instanceof Error) {
    return new ApiError(error.message, undefined, 'UNKNOWN_ERROR');
  }

  // Handle unknown errors
  return new ApiError('An unexpected error occurred', undefined, 'UNEXPECTED_ERROR');
}

/**
 * Parse error response from the server
 */
export async function parseErrorResponse(response: Response): Promise<ApiError> {
  let errorData: ErrorResponse | null = null;

  try {
    const contentType = response.headers.get('content-type');
    if (contentType?.includes('application/json')) {
      errorData = await response.json();
    } else {
      const text = await response.text();
      errorData = { message: text || response.statusText };
    }
  } catch (e) {
    errorData = { message: response.statusText };
  }

  return new ApiError(
    errorData?.message || 'An error occurred',
    response.status,
    errorData?.code,
    errorData?.errors
  );
}

/**
 * Get user-friendly error message
 */
export function getErrorMessage(error: unknown): string {
  if (error instanceof ApiError) {
    return error.message;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return 'An unexpected error occurred';
}

/**
 * Check if error is a specific HTTP status code
 */
export function isHttpError(error: unknown, statusCode: number): boolean {
  return error instanceof ApiError && error.statusCode === statusCode;
}

/**
 * Check if error is a network error
 */
export function isNetworkError(error: unknown): boolean {
  return error instanceof ApiError && error.code === 'NETWORK_ERROR';
}

/**
 * Check if error is a validation error
 */
export function isValidationError(error: unknown): boolean {
  return error instanceof ApiError && !!error.errors && Object.keys(error.errors).length > 0;
}

/**
 * Get validation errors
 */
export function getValidationErrors(error: unknown): Record<string, string[]> | null {
  if (error instanceof ApiError && error.errors) {
    return error.errors;
  }
  return null;
}

/**
 * Format validation errors for display
 */
export function formatValidationErrors(errors: Record<string, string[]>): string {
  return Object.entries(errors)
    .map(([field, messages]) => `${field}: ${messages.join(', ')}`)
    .join('\n');
}

/**
 * Log error to console in development
 */
export function logError(error: unknown, context?: string): void {
  if (process.env.NODE_ENV === 'development') {
    console.error(`[Error${context ? ` - ${context}` : ''}]:`, error);
  }
}

/**
 * Report error to error tracking service (Sentry, etc.)
 */
export function reportError(error: unknown, context?: Record<string, any>): void {
  // TODO: Integrate with error tracking service
  // Sentry.captureException(error, { extra: context });
  logError(error, context?.location);
}
