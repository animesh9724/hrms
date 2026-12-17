export type ProjectMilestoneStatus = 'Not started' | 'In progress' | 'At risk' | 'Completed';

export interface ProjectTrackingNote {
  id: string;
  text: string;
  createdAt: string;
}

export interface ProjectMilestone {
  id: string;
  name: string;
  description?: string;
  owner: string;
  startDate: string;
  dueDate: string;
  progress: number;
  status: ProjectMilestoneStatus;
  notes: ProjectTrackingNote[];
}

export type SaveProjectMilestoneInput = Omit<ProjectMilestone, 'id'>;
export type SaveProjectMilestoneProgressInput = Pick<ProjectMilestone, 'progress' | 'status' | 'notes'>;
