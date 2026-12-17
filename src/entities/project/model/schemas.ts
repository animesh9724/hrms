/**
 * Entity: Project - Validation Schemas
 * Zod schemas for project validation
 */

import { z } from 'zod';
import { ProjectStatus } from './types';

/**
 * Base project schema for validation
 */
export const projectSchema = z.object({
  id: z.string().min(1, 'Project ID is required'),
  name: z.string()
    .min(3, 'Project name must be at least 3 characters')
    .max(100, 'Project name must be less than 100 characters'),
  description: z.string()
    .max(500, 'Description must be less than 500 characters')
    .optional(),
  status: z.nativeEnum(ProjectStatus),
  progress: z.number()
    .min(0, 'Progress must be at least 0%')
    .max(100, 'Progress cannot exceed 100%'),
  team: z.number()
    .min(1, 'At least 1 team member is required')
    .int('Team size must be a whole number'),
  ownerIds: z.array(z.string().min(1)).min(1, 'At least one project owner is required'),
  supervisor: z.string()
    .min(1, 'Supervisor is required')
    .optional(),
  supervisorId: z.string().optional(),
  deadline: z.string()
    .min(1, 'Deadline is required'),
  startDate: z.string().optional(),
  budget: z.number()
    .positive('Budget must be positive')
    .optional(),
  department: z.string().optional(),
  priority: z.enum(['low', 'medium', 'high', 'critical']).optional(),
});

/**
 * Schema for creating a new project
 */
export const createProjectSchema = projectSchema.omit({ id: true });

/**
 * Schema for updating project info
 */
export const updateProjectInfoSchema = z.object({
  name: z.string()
    .min(3, 'Project name must be at least 3 characters')
    .max(100, 'Project name must be less than 100 characters'),
  description: z.string()
    .max(500, 'Description must be less than 500 characters')
    .optional(),
  department: z.string()
    .min(1, 'Department is required')
    .optional(),
  priority: z.enum(['low', 'medium', 'high', 'critical']).optional(),
  status: z.nativeEnum(ProjectStatus),
  progress: z.number()
    .min(0, 'Progress must be at least 0%')
    .max(100, 'Progress cannot exceed 100%'),
});

/**
 * Schema for updating project progress
 */
export const updateProjectProgressSchema = z.object({
  progress: z.number()
    .min(0, 'Progress must be at least 0%')
    .max(100, 'Progress cannot exceed 100%'),
});

/**
 * Schema for updating project status
 */
export const updateProjectStatusSchema = z.object({
  status: z.nativeEnum(ProjectStatus),
  reason: z.string()
    .min(10, 'Please provide a reason (at least 10 characters)')
    .max(200, 'Reason must be less than 200 characters')
    .optional(),
});

/**
 * Schema for updating project deadline
 */
export const updateProjectDeadlineSchema = z.object({
  deadline: z.string()
    .min(1, 'Deadline is required'),
  reason: z.string()
    .min(10, 'Please provide a reason for the deadline change')
    .max(200, 'Reason must be less than 200 characters')
    .optional(),
});

/**
 * Schema for assigning team member
 */
export const assignTeamMemberSchema = z.object({
  employeeId: z.string()
    .min(1, 'Employee is required'),
  role: z.string()
    .min(2, 'Role must be at least 2 characters')
    .max(50, 'Role must be less than 50 characters'),
});

// Export types
export type CreateProjectInput = z.infer<typeof createProjectSchema>;
export type UpdateProjectInfoInput = z.infer<typeof updateProjectInfoSchema>;
export type UpdateProjectProgressInput = z.infer<typeof updateProjectProgressSchema>;
export type UpdateProjectStatusInput = z.infer<typeof updateProjectStatusSchema>;
export type UpdateProjectDeadlineInput = z.infer<typeof updateProjectDeadlineSchema>;
export type AssignTeamMemberInput = z.infer<typeof assignTeamMemberSchema>;
