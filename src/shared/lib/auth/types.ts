/**
 * Shared Lib: Auth Types
 * 
 * TypeScript types for authentication.
 */

export interface User {
  id: string;
  email: string;
  name: string;
  role: string;
  roles?: string[]; // Multiple roles user has access to
  avatar?: string;
  permissions?: string[];
  metadata?: Record<string, any>;
}

export interface Session {
  user: User;
  token: string;
  expiresAt: Date;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  name: string;
  role?: string;
}

export interface ResetPasswordData {
  email: string;
}

export interface ChangePasswordData {
  currentPassword: string;
  newPassword: string;
}

export interface OAuthProvider {
  id: string;
  name: string;
  clientId: string;
  redirectUri: string;
}

export type AuthStatus = 'authenticated' | 'unauthenticated' | 'loading';

export interface AuthState {
  status: AuthStatus;
  user: User | null;
  error: Error | null;
}
