/**
 * Page: Project List - Project Card Component
 * Individual project card display
 */

'use client';

import { Project, ProjectStatus, PROJECT_STATUS_LABELS } from '@/entities/project';
import { Card, CardContent, CardHeader } from '@/shared/ui/card';
import { Badge } from '@/shared/ui/badge';
import { Progress } from '@/shared/ui/progress';
import { Avatar, AvatarFallback } from '@/shared/ui/avatar';
import { 
  Briefcase, 
  Users, 
  Calendar, 
  AlertCircle,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { cn } from '@/shared/lib/utils';

interface ProjectCardProps {
  project: Project;
  onClick?: () => void;
}

export const ProjectCard = ({ project, onClick }: ProjectCardProps) => {
  const getStatusIcon = (status: ProjectStatus) => {
    switch (status) {
      case ProjectStatus.ON_TRACK:
        return <CheckCircle2 className="h-4 w-4" />;
      case ProjectStatus.AT_RISK:
        return <Clock className="h-4 w-4" />;
      case ProjectStatus.DELAYED:
        return <AlertCircle className="h-4 w-4" />;
      default:
        return <Briefcase className="h-4 w-4" />;
    }
  };

  const getStatusVariant = (status: ProjectStatus) => {
    switch (status) {
      case ProjectStatus.ON_TRACK:
        return 'default';
      case ProjectStatus.AT_RISK:
        return 'secondary';
      case ProjectStatus.DELAYED:
        return 'destructive';
      case ProjectStatus.COMPLETED:
        return 'outline';
      default:
        return 'outline';
    }
  };

  const getStatusColor = (status: ProjectStatus) => {
    switch (status) {
      case ProjectStatus.ON_TRACK:
        return 'text-primary';
      case ProjectStatus.AT_RISK:
        return 'text-secondary-foreground';
      case ProjectStatus.DELAYED:
        return 'text-destructive';
      default:
        return 'text-muted-foreground';
    }
  };

  return (
    <Card 
      className={cn(
        "hover:shadow-lg transition-all cursor-pointer group",
        onClick && "hover:border-primary/50"
      )}
      onClick={onClick}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
              {project.name}
            </h3>
            {project.description && (
              <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                {project.description}
              </p>
            )}
          </div>
          <Badge 
            variant={getStatusVariant(project.status)}
            className="flex items-center gap-1 whitespace-nowrap"
          >
            {getStatusIcon(project.status)}
            {PROJECT_STATUS_LABELS[project.status]}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Progress</span>
            <span className={cn("font-medium", getStatusColor(project.status))}>
              {project.progress}%
            </span>
          </div>
          <Progress 
            value={project.progress} 
            className={cn(
              "h-2",
              project.status === ProjectStatus.DELAYED && "[&>div]:bg-destructive",
              project.status === ProjectStatus.AT_RISK && "[&>div]:bg-secondary",
              project.status === ProjectStatus.ON_TRACK && "[&>div]:bg-primary"
            )}
          />
        </div>

        {/* Project Details */}
        <div className="grid grid-cols-2 gap-3">
          {/* Team Size */}
          <div className="flex items-center gap-2 text-sm">
            <Users className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">{project.team} members</span>
          </div>

          {/* Deadline */}
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">{project.deadline}</span>
          </div>
        </div>

        {/* Project Owners */}
        {(project.owners?.length || project.supervisor) && (
          <div className="flex items-center gap-2 pt-2 border-t">
            <div className="flex -space-x-2">
              {(project.owners || (project.supervisor ? [{ id: project.supervisorId || project.supervisor, name: project.supervisor }] : []))
                .slice(0, 3)
                .map((owner) => (
                  <Avatar key={owner.id} className="h-8 w-8 border-2 border-background">
                    <AvatarFallback className="text-xs">
                      {owner.name.split(' ').map((name) => name[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                ))}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium truncate">
                {(project.owners || [{ name: project.supervisor }]).map((owner) => owner.name).join(', ')}
              </div>
              <div className="text-xs text-muted-foreground">
                Project owner{(project.owners?.length || 1) > 1 ? 's' : ''}
              </div>
            </div>
          </div>
        )}

        {/* Department Badge */}
        {project.department && (
          <div className="pt-2 border-t">
            <Badge variant="outline" className="text-xs">
              {project.department}
            </Badge>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
