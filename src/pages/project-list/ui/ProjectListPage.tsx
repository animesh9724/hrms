/**
 * Page: Project List
 * Main page component for displaying and filtering projects
 */

'use client';

import { Project, ProjectStatus } from '@/entities/project';
import { 
  ProjectFilterBar, 
  useFilteredProjects,
  useHasActiveFilters 
} from '@/features/project/filter-projects';
import { ProjectCard } from './ProjectCard';
import { Badge } from '@/shared/ui/badge';
import { Button } from '@/shared/ui/button';
import { Plus, FolderKanban } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEmployeeStore } from '@/shared/store/employee-store';
import { isAdmin } from '@/entities/employee';

// Dummy data for projects - expanded from dashboard
const DUMMY_PROJECTS: Project[] = [
  {
    id: '1',
    name: 'HRMS Portal',
    description: 'Complete human resource management system with employee portal, leave management, and attendance tracking.',
    progress: 75,
    status: ProjectStatus.ON_TRACK,
    team: 12,
    deadline: 'Mar 2026',
    supervisor: 'John Smith',
    department: 'Frontend',
  },
  {
    id: '2',
    name: 'Mobile App',
    description: 'Native mobile application for iOS and Android with push notifications and offline support.',
    progress: 45,
    status: ProjectStatus.ON_TRACK,
    team: 8,
    deadline: 'Apr 2026',
    supervisor: 'Sarah Johnson',
    department: 'Mobile',
  },
  {
    id: '3',
    name: 'API Gateway',
    description: 'Centralized API gateway for microservices architecture with rate limiting and authentication.',
    progress: 90,
    status: ProjectStatus.AT_RISK,
    team: 6,
    deadline: 'Feb 2026',
    supervisor: 'Mike Davis',
    department: 'Backend',
  },
  {
    id: '4',
    name: 'Analytics Dashboard',
    description: 'Real-time analytics dashboard with interactive charts and customizable reports.',
    progress: 30,
    status: ProjectStatus.ON_TRACK,
    team: 5,
    deadline: 'May 2026',
    supervisor: 'Lisa Brown',
    department: 'Frontend',
  },
  {
    id: '5',
    name: 'Payment Integration',
    description: 'Integration with multiple payment gateways including Stripe, PayPal, and local payment methods.',
    progress: 60,
    status: ProjectStatus.DELAYED,
    team: 7,
    deadline: 'Mar 2026',
    supervisor: 'Tom Wilson',
    department: 'Backend',
  },
  {
    id: '6',
    name: 'DevOps Pipeline',
    description: 'Automated CI/CD pipeline with Docker containerization and Kubernetes orchestration.',
    progress: 85,
    status: ProjectStatus.ON_TRACK,
    team: 4,
    deadline: 'Feb 2026',
    supervisor: 'Mike Davis',
    department: 'DevOps',
  },
  {
    id: '7',
    name: 'Design System',
    description: 'Comprehensive design system with reusable components and design tokens.',
    progress: 95,
    status: ProjectStatus.COMPLETED,
    team: 3,
    deadline: 'Jan 2026',
    supervisor: 'Sarah Johnson',
    department: 'Design',
  },
  {
    id: '8',
    name: 'Security Audit',
    description: 'Complete security audit and penetration testing of the entire platform.',
    progress: 40,
    status: ProjectStatus.AT_RISK,
    team: 5,
    deadline: 'Mar 2026',
    supervisor: 'John Smith',
    department: 'QA',
  },
];

export function ProjectListPage() {
  const router = useRouter();
  const currentEmployee = useEmployeeStore((state) => state.currentEmployee);
  const visibleProjects = currentEmployee && !isAdmin(currentEmployee)
    ? DUMMY_PROJECTS.filter((project) =>
        currentEmployee.projectIds?.includes(project.id) ||
        project.ownerIds?.includes(currentEmployee.id) ||
        project.teamMembers?.some((member) => member.id === currentEmployee.id)
      )
    : DUMMY_PROJECTS;
  const filteredProjects = useFilteredProjects(visibleProjects);
  const hasActiveFilters = useHasActiveFilters();
  const canCreateProject = !currentEmployee || isAdmin(currentEmployee);

  const handleProjectClick = (projectId: string) => {
    router.push(`/projects/${projectId}`);
  };

  const handleCreateProject = () => {
    router.push('/projects/create');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="min-w-0">
        <h1 className="flex items-center gap-2 text-2xl font-bold xl:text-3xl">
          <FolderKanban className="h-7 w-7 shrink-0 xl:h-8 xl:w-8" />
          Projects
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage and track all projects across the organization
        </p>
      </div>

      {/* Filters */}
      <ProjectFilterBar />

      {/* Results Summary */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-sm">
            {filteredProjects.length} {filteredProjects.length === 1 ? 'Project' : 'Projects'}
          </Badge>
          {hasActiveFilters && (
            <span className="text-sm text-muted-foreground">
              (filtered from {visibleProjects.length} total)
            </span>
          )}
        </div>
      </div>

      {/* Project Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onClick={() => handleProjectClick(project.id)}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <FolderKanban className="h-16 w-16 text-muted-foreground/50 mb-4" />
          <h3 className="text-lg font-semibold mb-2">No projects found</h3>
          <p className="text-muted-foreground mb-4">
            {hasActiveFilters
              ? 'Try adjusting your filters to see more results'
              : 'Get started by creating your first project'}
          </p>
          {!hasActiveFilters && canCreateProject && (
            <Button onClick={handleCreateProject}>
              <Plus className="h-4 w-4 mr-2" />
              Create Project
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
