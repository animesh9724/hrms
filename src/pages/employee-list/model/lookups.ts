/**
 * Page: Employee List - Lookups
 * Resolves display names for department, designation and project ids
 */

import { departments } from '@/data/departments';
import { projects } from '@/data/projects';
import type { Employee } from '@/data/employees';

export const getDepartmentName = (departmentId?: string): string =>
  departments.find((d) => d.id === departmentId)?.name ?? '—';

export const getDesignationName = (
  departmentId: string | undefined,
  designationId: string | undefined
): string => {
  const department = departments.find((d) => d.id === departmentId);
  return (
    department?.designations.find((d) => d.id === designationId)?.name ??
    '—'
  );
};

export const getProjectName = (projectId?: string): string =>
  projects.find((p) => p.id === projectId)?.name ?? '—';

export const getEmployeeDisplayName = (employee: Employee): string =>
  employee.name;

export const getEmployeeInitials = (name: string): string =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');

export const AVAILABILITY_LABELS: Record<Employee['availability'], string> = {
  available: 'Available',
  wfh: 'WFH',
  'on-leave': 'On Leave',
  unavailable: 'Unavailable',
};
