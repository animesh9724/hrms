/**
 * Widget: Project Status Badge
 * Reusable status badge with icon
 */

'use client';

import { ProjectStatus, PROJECT_STATUS_LABELS } from '@/entities/project/model/types';
import { Badge } from '@/shared/ui/badge';
import {
  CheckCircle2,
  Clock,
  AlertCircle,
  Briefcase,
  XCircle,
  Pause
} from 'lucide-react';
import { cn } from '@/shared/lib/utils';

interface ProjectStatusBadgeProps {
  status: ProjectStatus;
  showIcon?: boolean;
  className?: string;
}

export const ProjectStatusBadge = ({
  status,
  showIcon = true,
  className
}: ProjectStatusBadgeProps) => {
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
        return 'default';
      case ProjectStatus.AT_RISK:
        return 'secondary';
      case ProjectStatus.DELAYED:
        return 'destructive';
      case ProjectStatus.COMPLETED:
        return 'outline';
      case ProjectStatus.ON_HOLD:
        return 'secondary';
      case ProjectStatus.CANCELLED:
        return 'outline';
      default:
        return 'outline';
    }
  };

  return (
    <Badge
      variant={getStatusVariant(status)}
      className={cn("flex items-center gap-1", className)}
    >
      {showIcon && getStatusIcon(status)}
      {PROJECT_STATUS_LABELS[status]}
    </Badge>
  );
};