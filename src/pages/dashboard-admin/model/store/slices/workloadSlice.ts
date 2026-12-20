/**
 * Page: Dashboard Admin - Workload slice
 * Supervisor workload, project status and resource health summary
 */

import type { StateCreator } from 'zustand';
import {
  capacityMetrics,
  projectStatus,
  resourceHealthSummary,
  supervisorWorkload,
  type CapacityMetrics,
  type ProjectStatusEntry,
  type ResourceHealthSummary,
  type SupervisorWorkloadEntry,
} from '../../data';
import type { DashboardAdminState } from '../types';

export interface WorkloadSlice {
  projectStatus: ProjectStatusEntry[];
  supervisorWorkload: SupervisorWorkloadEntry[];
  resourceHealthSummary: ResourceHealthSummary;
  capacityMetrics: CapacityMetrics;
  setProjectStatus: (projects: ProjectStatusEntry[]) => void;
  setSupervisorWorkload: (workload: SupervisorWorkloadEntry[]) => void;
  setResourceHealthSummary: (summary: ResourceHealthSummary) => void;
}

export const createWorkloadSlice: StateCreator<
  DashboardAdminState,
  [],
  [],
  WorkloadSlice
> = (set) => ({
  projectStatus,
  supervisorWorkload,
  resourceHealthSummary,
  capacityMetrics,
  setProjectStatus: (projects) => set({ projectStatus: projects }),
  setSupervisorWorkload: (workload) =>
    set({ supervisorWorkload: workload }),
  setResourceHealthSummary: (summary) =>
    set({ resourceHealthSummary: summary }),
});
