/**
 * Feature: Create Project - API
 */

import type { CreateProjectRequest, CreateProjectResponse } from '../model/types';

export async function createProjectMutation(
  data: CreateProjectRequest
): Promise<CreateProjectResponse> {
  // TODO: Replace with actual API call
  // For now, simulate API call
  return new Promise((resolve) => {
    setTimeout(() => {
      // Simulate success
      const response: CreateProjectResponse = {
        id: `proj_${Date.now()}`,
        name: data.name,
        status: data.status,
        createdAt: new Date().toISOString(),
      };
      resolve(response);
      
      // Simulate error (uncomment to test error handling)
      // reject(new Error('Failed to create project'));
    }, 1000);
  });
}
