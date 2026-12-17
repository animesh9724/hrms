/**
 * Shared Hook: usePermissions
 * 
 * React hook for checking user permissions.
 */

'use client';

import { useMemo } from 'react';
import { useAuth } from '../lib/auth';
import {
  checkPermission,
  hasAnyPermission,
  hasAllPermissions,
  checkPermissionWithWildcard,
  canPerformAction,
} from '../lib/permissions';

/**
 * Hook for checking user permissions
 */
export function usePermissions() {
  const { user } = useAuth();

  const permissions = useMemo(() => {
    return {
      /**
       * Check if user has a specific permission
       */
      hasPermission: (permission: string): boolean => {
        return checkPermission(user, permission);
      },

      /**
       * Check if user has any of the specified permissions
       */
      hasAny: (permissions: string[]): boolean => {
        return hasAnyPermission(user, permissions);
      },

      /**
       * Check if user has all of the specified permissions
       */
      hasAll: (permissions: string[]): boolean => {
        return hasAllPermissions(user, permissions);
      },

      /**
       * Check if user has permission with wildcard support
       */
      hasWildcard: (permission: string): boolean => {
        return checkPermissionWithWildcard(user, permission);
      },

      /**
       * Check if user can perform action on resource
       */
      can: (
        action: 'create' | 'read' | 'update' | 'delete',
        resource: string
      ): boolean => {
        return canPerformAction(user, action, resource);
      },

      /**
       * Get all user permissions
       */
      getAll: (): string[] => {
        return user?.permissions || [];
      },

      /**
       * Check if user is authenticated
       */
      isAuthenticated: (): boolean => {
        return user !== null;
      },
    };
  }, [user]);

  return permissions;
}
