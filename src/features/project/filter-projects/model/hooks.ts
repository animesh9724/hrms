/**
 * Feature: Filter Projects - Custom Hooks
 * Hooks for filtering and querying projects
 */

import { useMemo } from 'react';
import { useFilterProjectsStore } from './store';
import type { Project } from '@/entities/project';

/**
 * Hook to get current filters
 */
export const useProjectFilters = () => {
  const filters = useFilterProjectsStore((state) => state.filters);
  return filters;
};

/**
 * Hook to filter projects based on current filter state
 */
export const useFilteredProjects = (projects: Project[]) => {
  const filters = useFilterProjectsStore((state) => state.filters);
  
  return useMemo(() => {
    let filtered = [...projects];
    
    // Filter by status
    if (filters.statuses.length > 0) {
      filtered = filtered.filter((project) =>
        filters.statuses.includes(project.status)
      );
    }
    
    // Filter by search query
    if (filters.searchQuery.trim()) {
      const query = filters.searchQuery.toLowerCase();
      filtered = filtered.filter(
        (project) =>
          project.name.toLowerCase().includes(query) ||
          project.description?.toLowerCase().includes(query) ||
          project.supervisor?.toLowerCase().includes(query)
      );
    }
    
    // Filter by department
    if (filters.departments.length > 0) {
      filtered = filtered.filter(
        (project) =>
          project.department && filters.departments.includes(project.department)
      );
    }
    
    // Filter by supervisor
    if (filters.supervisors.length > 0) {
      filtered = filtered.filter(
        (project) =>
          project.supervisor && filters.supervisors.includes(project.supervisor)
      );
    }
    
    return filtered;
  }, [projects, filters]);
};

/**
 * Hook to check if any filters are active
 */
export const useHasActiveFilters = () => {
  const filters = useFilterProjectsStore((state) => state.filters);
  
  return (
    filters.statuses.length > 0 ||
    filters.searchQuery.trim() !== '' ||
    filters.departments.length > 0 ||
    filters.supervisors.length > 0
  );
};
