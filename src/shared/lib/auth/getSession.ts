/**
 * Shared Lib: Get Session
 * 
 * Get current user session.
 */

import { getAuthToken, parseJwtToken, isTokenExpired } from './authUtils';
import type { User, Session } from './types';

/**
 * Get current session from token
 */
export async function getSession(): Promise<Session | null> {
  const token = getAuthToken();

  if (!token) {
    return null;
  }

  if (isTokenExpired(token)) {
    // Token expired, try to refresh
    const refreshed = await refreshSession();
    if (!refreshed) {
      return null;
    }
    return getSession(); // Retry after refresh
  }

  const payload = parseJwtToken(token);
  if (!payload) {
    return null;
  }

  // TODO: Fetch full user data from API
  // const user = await fetchUserProfile(payload.sub);

  const user: User = {
    id: payload.sub || '',
    email: payload.email || '',
    name: payload.name || '',
    role: payload.role || 'user',
    permissions: payload.permissions || [],
  };

  return {
    user,
    token,
    expiresAt: new Date(payload.exp * 1000),
  };
}

/**
 * Get current user from session
 */
export async function getCurrentUser(): Promise<User | null> {
  const session = await getSession();
  return session?.user || null;
}

/**
 * Check if current session is valid
 */
export async function isSessionValid(): Promise<boolean> {
  const session = await getSession();
  return !!session;
}

/**
 * Refresh session/token
 */
export async function refreshSession(): Promise<boolean> {
  try {
    const refreshToken = localStorage.getItem('refresh_token');
    if (!refreshToken) {
      return false;
    }

    // TODO: Implement actual token refresh
    // const response = await fetch('/api/auth/refresh', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ refreshToken }),
    // });
    // const data = await response.json();
    // localStorage.setItem('auth_token', data.token);
    // return true;

    return false;
  } catch (error) {
    console.error('Failed to refresh session:', error);
    return false;
  }
}

/**
 * Get session server-side (for Next.js)
 */
export async function getServerSession(): Promise<Session | null> {
  // TODO: Implement server-side session retrieval
  // This would typically use cookies instead of localStorage
  return null;
}
