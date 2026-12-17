/**
 * Feature: View Project Details - Details View Component
 * Read-only display of project information
 */

'use client';

import { Project, ProjectStatus, PROJECT_STATUS_LABELS } from '@/entities/project';
import { Badge } from '@/shared/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';
import { Progress } from '@/shared/ui/progress';
import { cn } from '@/shared/lib/utils';
import { 
  CheckCircle2,
  Calendar, 
  Users, 
  Building2,
  Target,
  DollarSign,
  Clock,
  AlertCircle,
  Briefcase,
  XCircle,
  Pause,
} from 'lucide-react';

interface ProjectDetailsViewProps {
  project: Project;
  headerAction?: React.ReactNode;
}

const getStatusIcon = (status: ProjectStatus) => {
  const iconClass = "h-3 w-3";
  switch (status) {
    case ProjectStatus.ON_TRACK:
      return <CheckCircle2 className={iconClass} />;
    case ProjectStatus.AT_RISK:
      return <Clock className={iconClass} />;
    case ProjectStatus.DELAYED:
      return <AlertCircle className={iconClass} />;
    case ProjectStatus.COMPLETED:
      return <CheckCircle2 className={iconClass} />;
    case ProjectStatus.ON_HOLD:
      return <Pause className={iconClass} />;
    case ProjectStatus.CANCELLED:
      return <XCircle className={iconClass} />;
    default:
      return <Briefcase className={iconClass} />;
  }
};

const getStatusVariant = (status: ProjectStatus) => {
  switch (status) {
    case ProjectStatus.ON_TRACK:
      return 'default' as const;
    case ProjectStatus.AT_RISK:
      return 'secondary' as const;
    case ProjectStatus.DELAYED:
      return 'destructive' as const;
    case ProjectStatus.COMPLETED:
      return 'outline' as const;
    case ProjectStatus.ON_HOLD:
      return 'secondary' as const;
    case ProjectStatus.CANCELLED:
      return 'outline' as const;
    default:
      return 'outline' as const;
  }
};

const getProgressColorClass = (status: ProjectStatus) => {
  switch (status) {
    case ProjectStatus.ON_TRACK:
      return 'text-primary';
    case ProjectStatus.AT_RISK:
      return 'text-yellow-600 dark:text-yellow-500';
    case ProjectStatus.DELAYED:
      return 'text-destructive';
    case ProjectStatus.COMPLETED:
      return 'text-green-600 dark:text-green-500';
    case ProjectStatus.ON_HOLD:
      return 'text-muted-foreground';
    case ProjectStatus.CANCELLED:
      return 'text-muted-foreground';
    default:
      return 'text-muted-foreground';
  }
};

export const ProjectDetailsView = ({ project, headerAction }: ProjectDetailsViewProps) => {
  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle>Project Details</CardTitle>
          <div className="flex items-center gap-2">
            <Badge variant={getStatusVariant(project.status)} className="flex items-center gap-1">
              {getStatusIcon(project.status)}
              {PROJECT_STATUS_LABELS[project.status]}
            </Badge>
            {headerAction}
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Project Name */}
        <div>
          <div className="text-sm font-medium text-muted-foreground mb-1">
            Project Name
          </div>
          <div className="text-lg font-semibold">{project.name}</div>
        </div>

        {/* Description */}
        {project.description && (
          <div>
            <div className="text-sm font-medium text-muted-foreground mb-1">
              Description
            </div>
            <div className="text-sm">{project.description}</div>
          </div>
        )}

        {/* Progress */}
        <div>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Progress</span>
              <span className={cn("font-medium", getProgressColorClass(project.status))}>
                {project.progress}%
              </span>
            </div>
            <Progress value={project.progress} className="h-2" />
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-2 gap-4 pt-4 border-t">
          {/* Team Size */}
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Users className="h-4 w-4 text-primary" />
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Team Size</div>
              <div className="font-medium">{project.team} members</div>
            </div>
          </div>

          {/* Deadline */}
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Calendar className="h-4 w-4 text-primary" />
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Deadline</div>
              <div className="font-medium">{project.deadline}</div>
            </div>
          </div>

          {/* Department */}
          {project.department && (
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Building2 className="h-4 w-4 text-primary" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Department</div>
                <div className="font-medium">{project.department}</div>
              </div>
            </div>
          )}

          {/* Priority */}
          {project.priority && (
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Target className="h-4 w-4 text-primary" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Priority</div>
                <div className="font-medium capitalize">{project.priority}</div>
              </div>
            </div>
          )}

          {/* Budget */}
          {project.budget && (
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <DollarSign className="h-4 w-4 text-primary" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Budget</div>
                <div className="font-medium">
                  ${project.budget.toLocaleString()}
                </div>
              </div>
            </div>
          )}

          {/* Project Owners */}
          {(project.owners?.length || project.supervisor) && (
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Users className="h-4 w-4 text-primary" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">
                  Project Owner{(project.owners?.length || 1) > 1 ? 's' : ''}
                </div>
                <div className="font-medium">
                  {(project.owners || [{ name: project.supervisor }])
                    .map((owner) => owner.name)
                    .join(', ')}
                </div>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
