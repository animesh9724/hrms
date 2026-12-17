/**
 * Widget: Project Progress Bar
 * Reusable progress bar with status-based colors using shadcn theme
 */

'use client';

import { ProjectStatus } from '@/entities/project/model/types';
import { Progress } from '@/shared/ui/progress';
import { cn } from '@/shared/lib/utils';

interface ProjectProgressBarProps {
  progress: number;
  status: ProjectStatus;
  showPercentage?: boolean;
  className?: string;
}

export const ProjectProgressBar = ({
  progress,
  status,
  showPercentage = true,
  className
}: ProjectProgressBarProps) => {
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

  return (
    <div className={cn("space-y-2", className)}>
      {showPercentage && (
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Progress</span>
          <span className={cn("font-medium", getProgressColorClass(status))}>
            {progress}%
          </span>
        </div>
      )}
      <Progress
        value={progress}
        className="h-2"
      />
    </div>
  );
};