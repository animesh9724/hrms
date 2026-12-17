/**
 * Feature: Filter Projects - Public API
 * Exports all public components, hooks, and utilities
 */

// UI Components
export { ProjectStatusFilter } from './ui/ProjectStatusFilter';
export { ProjectSearchFilter } from './ui/ProjectSearchFilter';
export { ProjectFilterBar } from './ui/ProjectFilterBar';

// Hooks
export { useProjectFilters, useFilteredProjects, useHasActiveFilters } from './model/hooks';

// Store
export { useFilterProjectsStore } from './model/store';
export type { ProjectFilters } from './model/store';
