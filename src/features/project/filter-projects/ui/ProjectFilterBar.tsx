/**
 * Feature: Filter Projects - Filter Bar Component
 * Combined filter bar with all filter controls
 */

'use client';

import { useFilterProjectsStore } from '../model/store';
import { useHasActiveFilters } from '../model/hooks';
import { ProjectStatusFilter } from './ProjectStatusFilter';
import { ProjectSearchFilter } from './ProjectSearchFilter';
import { Button } from '@/shared/ui/button';
import { X } from 'lucide-react';

export const ProjectFilterBar = () => {
  const { clearFilters } = useFilterProjectsStore();
  const hasActiveFilters = useHasActiveFilters();

  return (
    <div className="space-y-4 p-4 border rounded-lg bg-card">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Filters</h3>
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearFilters}
            className="h-8"
          >
            <X className="h-4 w-4 mr-1" />
            Clear All
          </Button>
        )}
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ProjectSearchFilter />
        <div /> {/* Spacer for grid layout */}
      </div>
      
      <ProjectStatusFilter />
    </div>
  );
};
