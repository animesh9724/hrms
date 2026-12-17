/**
 * Feature: Filter Projects - Search Filter Component
 * Text search filter for projects
 */

'use client';

import { useFilterProjectsStore } from '../model/store';
import { Input } from '@/shared/ui/input';
import { Search } from 'lucide-react';

export const ProjectSearchFilter = () => {
  const { filters, setSearchQuery } = useFilterProjectsStore();

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">Search</label>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search projects..."
          value={filters.searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-9"
        />
      </div>
    </div>
  );
};
