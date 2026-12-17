/**
 * Shared Lib: withAuth HOC
 * 
 * Higher-order component for protected routes.
 */

'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from './useAuth';

export interface WithAuthOptions {
  redirectTo?: string;
  requiredRole?: string;
  requiredPermission?: string;
}

/**
 * HOC to protect components with authentication
 */
export function withAuth<P extends object>(
  Component: React.ComponentType<P>,
  options: WithAuthOptions = {}
) {
  const {
    redirectTo = '/login',
    requiredRole,
    requiredPermission,
  } = options;

  return function ProtectedComponent(props: P) {
    const router = useRouter();
    const { isAuthenticated, isLoading, user } = useAuth();
    const [isAuthorized, setIsAuthorized] = React.useState(false);

    React.useEffect(() => {
      if (isLoading) return;

      if (!isAuthenticated) {
        router.push(redirectTo);
        return;
      }

      // Check role
      if (requiredRole && user?.role !== requiredRole) {
        router.push('/unauthorized');
        return;
      }

      // Check permission
      if (requiredPermission && !user?.permissions?.includes(requiredPermission)) {
        router.push('/unauthorized');
        return;
      }

      setIsAuthorized(true);
    }, [isAuthenticated, isLoading, user, router]);

    if (isLoading) {
      return (
        <div className="flex min-h-screen items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
        </div>
      );
    }

    if (!isAuthorized) {
      return null;
    }

    return <Component {...props} />;
  };
}

/**
 * Require authentication for a component
 */
export function requireAuth<P extends object>(Component: React.ComponentType<P>) {
  return withAuth(Component);
}

/**
 * Require specific role for a component
 */
export function requireRole<P extends object>(
  Component: React.ComponentType<P>,
  role: string
) {
  return withAuth(Component, { requiredRole: role });
}

/**
 * Require specific permission for a component
 */
export function requirePermission<P extends object>(
  Component: React.ComponentType<P>,
  permission: string
) {
  return withAuth(Component, { requiredPermission: permission });
}
