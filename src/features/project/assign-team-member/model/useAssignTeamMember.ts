/**
 * Feature: Assign Team Member - Hook
 */

'use client';

import { useState, useEffect } from 'react';
import { addTeamMemberMutation, fetchEmployeesQuery } from '../api';
import type { AddTeamMemberRequest, EmployeeListItem } from './types';

export interface UseAssignTeamMemberOptions {
  projectId: string;
  onSuccess?: () => void;
  onError?: (error: Error) => void;
}

export function useAssignTeamMember(options: UseAssignTeamMemberOptions) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [employees, setEmployees] = useState<EmployeeListItem[]>([]);
  const [isLoadingEmployees, setIsLoadingEmployees] = useState(false);

  // Fetch employees list
  const fetchEmployees = async () => {
    setIsLoadingEmployees(true);
    try {
      const data = await fetchEmployeesQuery();
      setEmployees(data);
    } catch (err) {
      console.error('Failed to fetch employees:', err);
      setEmployees([]);
    } finally {
      setIsLoadingEmployees(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const addTeamMember = async (employeeId: string, role: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const request: AddTeamMemberRequest = {
        projectId: options.projectId,
        employeeId,
        role,
      };

      const response = await addTeamMemberMutation(request);

      if (response.success) {
        if (options.onSuccess) {
          options.onSuccess();
        }
        // Refresh employee list to update isAssigned status
        await fetchEmployees();
      }

      return response;
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Failed to add team member');
      setError(error);

      if (options.onError) {
        options.onError(error);
      }

      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    addTeamMember,
    isLoading,
    error,
    employees,
    isLoadingEmployees,
    refetchEmployees: fetchEmployees,
  };
}
