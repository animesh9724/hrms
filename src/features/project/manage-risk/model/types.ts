import type { ProjectTrackingNote } from '@/features/project/manage-milestone';

export type ProjectRiskLevel = 'Low' | 'Medium' | 'High' | 'Critical';
export type ProjectRiskStatus = 'Open' | 'Mitigating' | 'Monitoring' | 'Resolved';

export interface ProjectRisk {
  id: string;
  title: string;
  description?: string;
  milestoneId?: string;
  level: ProjectRiskLevel;
  owner: string;
  status: ProjectRiskStatus;
  notes: ProjectTrackingNote[];
}

export type SaveProjectRiskInput = Omit<ProjectRisk, 'id'>;
