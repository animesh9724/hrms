/**
 * Page: Project Detail - Custom Hook for Project Data
 * Fetches and manages project detail state
 */

import { useState, useEffect } from 'react';
import { Project, ProjectStatus, ResourceType, ExternalLinkType } from '@/entities/project';

// Dummy data - In production, this would fetch from API
const DUMMY_PROJECT_DATA: Record<string, Project> = {
  '1': {
    id: '1',
    name: 'HRMS Portal',
    description: 'Complete human resource management system with employee portal, leave management, and attendance tracking.',
    progress: 75,
    status: ProjectStatus.ON_TRACK,
    team: 12,
    deadline: 'Mar 2026',
    supervisor: 'John Smith',
    supervisorId: 'sup-1',
    ownerIds: ['sup-1', 'sup-2'],
    owners: [
      { id: 'sup-1', name: 'John Smith', email: 'john.smith@company.com' },
      { id: 'sup-2', name: 'Sarah Johnson', email: 'sarah.johnson@company.com' },
    ],
    department: 'Frontend',
    priority: 'high',
    budget: 150000,
    startDate: 'Jan 2026',
    teamMembers: [
      { id: '1', name: 'John Smith', role: 'Project Lead' },
      { id: '2', name: 'Sarah Johnson', role: 'Senior Developer' },
      { id: '3', name: 'Mike Davis', role: 'UI/UX Designer' },
      { id: '4', name: 'Lisa Brown', role: 'Backend Developer' },
    ],
    resources: [
      {
        id: 'r1',
        name: 'Project Requirements.docx',
        type: ResourceType.DOCUMENT,
        url: '/files/requirements.docx',
        size: 245760,
        uploadedBy: 'John Smith',
        uploadedAt: '2026-01-15T10:30:00Z',
        description: 'Detailed project requirements and specifications',
      },
      {
        id: 'r2',
        name: 'Architecture Diagram.png',
        type: ResourceType.IMAGE,
        url: '/files/architecture.png',
        size: 1024000,
        uploadedBy: 'Mike Davis',
        uploadedAt: '2026-01-20T14:20:00Z',
        description: 'System architecture and component diagram',
      },
      {
        id: 'r3',
        name: 'Sprint Planning Sheet',
        type: ResourceType.SPREADSHEET,
        url: '/files/sprint-planning.xlsx',
        size: 156800,
        uploadedBy: 'Sarah Johnson',
        uploadedAt: '2026-01-22T09:15:00Z',
      },
      {
        id: 'r4',
        name: 'Design Mockups',
        type: ResourceType.PRESENTATION,
        url: '/files/design-mockups.pptx',
        size: 3145728,
        uploadedBy: 'Lisa Brown',
        uploadedAt: '2026-01-25T16:45:00Z',
        description: 'UI/UX design mockups and user flows',
      },
    ],
    externalLinks: [
      {
        id: 'l1',
        title: 'GitHub Repository',
        url: 'https://github.com/company/hrms-portal',
        type: ExternalLinkType.REPOSITORY,
        description: 'Main project repository',
      },
      {
        id: 'l2',
        title: 'Jira Board',
        url: 'https://company.atlassian.net/jira/project/HRMS',
        type: ExternalLinkType.ISSUE_TRACKER,
        description: 'Sprint planning and issue tracking',
      },
      {
        id: 'l3',
        title: 'Figma Design',
        url: 'https://figma.com/file/hrms-design',
        type: ExternalLinkType.DESIGN,
        description: 'UI/UX designs and prototypes',
      },
      {
        id: 'l4',
        title: 'Confluence Wiki',
        url: 'https://company.atlassian.net/wiki/hrms',
        type: ExternalLinkType.DOCUMENTATION,
        description: 'Technical documentation and guides',
      },
      {
        id: 'l5',
        title: 'Vercel Dashboard',
        url: 'https://vercel.com/company/hrms-portal',
        type: ExternalLinkType.DEPLOYMENT,
        description: 'Deployment and hosting dashboard',
      },
    ],
  },
  '2': {
    id: '2',
    name: 'Mobile App',
    description: 'Native mobile application for iOS and Android with push notifications and offline support.',
    progress: 45,
    status: ProjectStatus.ON_TRACK,
    team: 8,
    deadline: 'Apr 2026',
    supervisor: 'Sarah Johnson',
    department: 'Mobile',
    priority: 'medium',
    budget: 120000,
    teamMembers: [
      { id: '5', name: 'Tom Wilson', role: 'Mobile Lead' },
      { id: '6', name: 'Jane Cooper', role: 'iOS Developer' },
    ],
    resources: [
      {
        id: 'r5',
        name: 'Mobile App Wireframes',
        type: ResourceType.IMAGE,
        url: '/files/mobile-wireframes.png',
        size: 512000,
        uploadedBy: 'Tom Wilson',
        uploadedAt: '2026-01-18T11:00:00Z',
      },
    ],
    externalLinks: [
      {
        id: 'l6',
        title: 'GitHub Repo',
        url: 'https://github.com/company/mobile-app',
        type: ExternalLinkType.REPOSITORY,
      },
      {
        id: 'l7',
        title: 'TestFlight',
        url: 'https://testflight.apple.com/join/mobile-app',
        type: ExternalLinkType.OTHER,
        description: 'iOS beta testing',
      },
    ],
  },
  '3': {
    id: '3',
    name: 'API Gateway',
    description: 'Centralized API gateway for microservices architecture with rate limiting and authentication.',
    progress: 90,
    status: ProjectStatus.AT_RISK,
    team: 6,
    deadline: 'Feb 2026',
    supervisor: 'Mike Davis',
    department: 'Backend',
    priority: 'critical',
    teamMembers: [],
    resources: [],
    externalLinks: [
      {
        id: 'l8',
        title: 'API Documentation',
        url: 'https://api-docs.company.com',
        type: ExternalLinkType.DOCUMENTATION,
      },
      {
        id: 'l9',
        title: 'DataDog Dashboard',
        url: 'https://app.datadoghq.com/dashboard/api-gateway',
        type: ExternalLinkType.MONITORING,
        description: 'API performance monitoring',
      },
    ],
  },
};

interface UseProjectDetailResult {
  project: Project | null;
  isLoading: boolean;
  error: Error | null;
  refetch: () => void;
}

export const useProjectDetail = (projectId: string): UseProjectDetailResult => {
  const [project, setProject] = useState<Project | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchProject = async () => {
    setIsLoading(true);
    setError(null);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500));

      const projectData = DUMMY_PROJECT_DATA[projectId];
      if (!projectData) {
        throw new Error('Project not found');
      }

      setProject(projectData);
    } catch (err) {
      setError(err as Error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProject();
  }, [projectId]);

  return {
    project,
    isLoading,
    error,
    refetch: fetchProject,
  };
};
