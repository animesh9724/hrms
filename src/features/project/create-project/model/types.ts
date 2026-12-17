/**
 * Feature: Create Project - Type Definitions
 */

import { ProjectStatus } from '@/entities/project';

export interface CreateProjectRequest {
  name: string;
  description?: string;
  status: ProjectStatus;
  startDate: string;
  deadline: string;
  budget?: number;
  department?: string;
  priority?: 'low' | 'medium' | 'high' | 'critical';
  ownerIds: string[];
  supervisorId?: string;
}

export interface CreateProjectResponse {
  id: string;
  name: string;
  status: ProjectStatus;
  createdAt: string;
}
