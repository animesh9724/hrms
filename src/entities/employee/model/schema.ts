/**
 * Employee Entity - Validation Schemas
 * Zod schemas for employee data validation
 */

import { z } from 'zod';
import { EmployeeRole, EmployeeStatus } from './types';

export const employeeRoleSchema = z.nativeEnum(EmployeeRole);

export const employeeStatusSchema = z.nativeEnum(EmployeeStatus);

export const employeeSchema = z.object({
  id: z.string().uuid(),
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  role: employeeRoleSchema,
  roles: z.array(employeeRoleSchema),
  status: employeeStatusSchema,
  supervisorId: z.string().uuid().optional(),
  orgUnitId: z.string().uuid(),
  department: z.string().min(1, 'Department is required'),
  position: z.string().min(1, 'Position is required'),
  employeeCode: z.string().min(1, 'Employee code is required'),
  projectIds: z.array(z.string().uuid()).optional(),
  dateOfBirth: z.string().optional(),
  joinDate: z.string(),
  avatar: z.string().url().optional(),
  address: z.string().optional(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const createEmployeeSchema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters').max(50),
  lastName: z.string().min(2, 'Last name must be at least 2 characters').max(50),
  email: z.string().email('Invalid email address'),
  phone: z.string().regex(/^\+?[1-9]\d{1,14}$/, 'Invalid phone number').optional(),
  role: employeeRoleSchema,
  supervisorId: z.string().uuid().optional(),
  orgUnitId: z.string().uuid('Invalid organization unit ID'),
  department: z.string().min(2, 'Department must be at least 2 characters'),
  position: z.string().min(2, 'Position must be at least 2 characters'),
  employeeCode: z.string().min(3, 'Employee code must be at least 3 characters').max(20),
  dateOfBirth: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Invalid date format (YYYY-MM-DD)').optional(),
  joinDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Invalid date format (YYYY-MM-DD)'),
});

export const updateEmployeeSchema = z.object({
  firstName: z.string().min(2).max(50).optional(),
  lastName: z.string().min(2).max(50).optional(),
  phone: z.string().regex(/^\+?[1-9]\d{1,14}$/).optional(),
  role: employeeRoleSchema.optional(),
  supervisorId: z.string().uuid().optional(),
  department: z.string().min(2).optional(),
  position: z.string().min(2).optional(),
  status: employeeStatusSchema.optional(),
});

export const employeeQuerySchema = z.object({
  page: z.number().int().positive().default(1),
  limit: z.number().int().positive().max(100).default(10),
  search: z.string().optional(),
  role: employeeRoleSchema.optional(),
  status: employeeStatusSchema.optional(),
  department: z.string().optional(),
  orgUnitId: z.string().uuid().optional(),
  supervisorId: z.string().uuid().optional(),
  sortBy: z.enum(['firstName', 'lastName', 'email', 'joinDate', 'createdAt']).default('createdAt'),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
});

export type EmployeeQuery = z.infer<typeof employeeQuerySchema>;
