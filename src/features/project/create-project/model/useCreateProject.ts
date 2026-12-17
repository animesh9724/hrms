/**
 * Feature: Create Project - Hook
 */

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createProjectMutation } from '../api/createProject';
import type { CreateProjectRequest } from './types';

export interface UseCreateProjectOptions {
  onSuccess?: (projectId: string) => void;
  onError?: (error: Error) => void;
}

export function useCreateProject(options?: UseCreateProjectOptions) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const router = useRouter();

  const createProject = async (data: CreateProjectRequest) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await createProjectMutation(data);
      
      if (options?.onSuccess) {
        options.onSuccess(response.id);
      } else {
        // Default behavior: navigate to project detail page
        router.push(`/projects/${response.id}`);
      }

      return response;
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Failed to create project');
      setError(error);
      
      if (options?.onError) {
        options.onError(error);
      }
      
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    createProject,
    isLoading,
    error,
  };
}
