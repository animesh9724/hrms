/**
 * Feature: Filter Projects - Project Status Filter Component
 * Multi-select filter for project statuses
 */

'use client';

import { ProjectStatus, PROJECT_STATUS_LABELS } from '@/entities/project';
import { useFilterProjectsStore } from '../model/store';
import { Badge } from '@/shared/ui/badge';
import { CheckIcon } from 'lucide-react';

export const ProjectStatusFilter = () => {
  const { filters, setStatuses } = useFilterProjectsStore();

  const handleToggle = (status: ProjectStatus) => {
    const newStatuses = filters.statuses.includes(status)
      ? filters.statuses.filter((s) => s !== status)
      : [...filters.statuses, status];
    
    setStatuses(newStatuses);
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

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">Status</label>
      <div className="flex flex-wrap gap-2">
        {Object.values(ProjectStatus).map((status) => {
          const isSelected = filters.statuses.includes(status);
          return (
            <Badge
              key={status}
              variant={isSelected ? getStatusVariant(status) : 'outline'}
              className="cursor-pointer hover:opacity-80 transition-opacity px-3 py-1.5"
              onClick={() => handleToggle(status)}
            >
              {isSelected && <CheckIcon className="h-3 w-3 mr-1" />}
              {PROJECT_STATUS_LABELS[status]}
            </Badge>
          );
        })}
      </div>
    </div>
  );
};
