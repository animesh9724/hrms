/**
 * Entity: Project - Type Definitions
 * Core project entity types and interfaces
 */

export enum ProjectStatus {
  ON_TRACK = 'on-track',
  AT_RISK = 'at-risk',
  DELAYED = 'delayed',
  COMPLETED = 'completed',
  ON_HOLD = 'on-hold',
  CANCELLED = 'cancelled'
}

export const PROJECT_STATUS_LABELS: Record<ProjectStatus, string> = {
  [ProjectStatus.ON_TRACK]: 'On Track',
  [ProjectStatus.AT_RISK]: 'At Risk',
  [ProjectStatus.DELAYED]: 'Delayed',
  [ProjectStatus.COMPLETED]: 'Completed',
  [ProjectStatus.ON_HOLD]: 'On Hold',
  [ProjectStatus.CANCELLED]: 'Cancelled'
};

export const PROJECT_STATUS_COLORS: Record<ProjectStatus, string> = {
  [ProjectStatus.ON_TRACK]: 'success',
  [ProjectStatus.AT_RISK]: 'warning',
  [ProjectStatus.DELAYED]: 'destructive',
  [ProjectStatus.COMPLETED]: 'default',
  [ProjectStatus.ON_HOLD]: 'secondary',
  [ProjectStatus.CANCELLED]: 'outline'
};

export interface Project {
  id: string;
  name: string;
  description?: string;
  status: ProjectStatus;
  progress: number; // 0-100
  team: number; // Team size
  teamMembers?: ProjectMember[];
  owners?: ProjectOwner[];
  ownerIds?: string[];
  supervisor?: string;
  supervisorId?: string;
  deadline: string;
  startDate?: string;
  budget?: number;
  department?: string;
  priority?: 'low' | 'medium' | 'high' | 'critical';
  createdAt?: string;
  updatedAt?: string;
  
  // Resources and Links
  resources?: ProjectResource[];
  externalLinks?: ProjectExternalLink[];
}

export interface ProjectOwner {
  id: string;
  name: string;
  email?: string;
  role?: string;
  avatar?: string;
}

export interface ProjectMember {
  id: string;
  name: string;
  role: string;
  avatar?: string;
}

export interface ProjectFilters {
  status?: ProjectStatus[];
  department?: string[];
  supervisor?: string[];
  searchQuery?: string;
  priority?: string[];
}

// Resource Types
export enum ResourceType {
  DOCUMENT = 'document',
  SPREADSHEET = 'spreadsheet',
  PRESENTATION = 'presentation',
  IMAGE = 'image',
  VIDEO = 'video',
  LINK = 'link',
  OTHER = 'other',
}

export interface ProjectResource {
  id: string;
  name: string;
  type: ResourceType;
  url: string;
  size?: number; // in bytes
  uploadedBy?: string;
  uploadedById?: string;
  uploadedAt: string;
  description?: string;
}

// External Link Types
export enum ExternalLinkType {
  REPOSITORY = 'repository', // GitHub, GitLab, Bitbucket
  ISSUE_TRACKER = 'issue-tracker', // Jira, Linear
  DOCUMENTATION = 'documentation', // Confluence, Notion
  COMMUNICATION = 'communication', // Slack, Teams
  DESIGN = 'design', // Figma, Sketch
  DEPLOYMENT = 'deployment', // Vercel, AWS
  MONITORING = 'monitoring', // DataDog, New Relic
  OTHER = 'other',
}

export interface ProjectExternalLink {
  id: string;
  title: string;
  url: string;
  type: ExternalLinkType;
  description?: string;
  icon?: string;
}
