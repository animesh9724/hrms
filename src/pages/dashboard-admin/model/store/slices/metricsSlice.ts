/**
 * Page: Dashboard Admin - Metrics slice
 * Org unit stats and missing punch compliance data
 */

import type { StateCreator } from 'zustand';
import {
  missingPunchEmployees,
  missingPunchStats,
  orgUnitStats,
  type MissingPunchEmployee,
  type MissingPunchStats,
  type OrgUnitStats,
} from '../../data';
import type { DashboardAdminState } from '../types';

export interface MetricsSlice {
  orgUnitStats: OrgUnitStats;
  missingPunchStats: MissingPunchStats;
  missingPunchEmployees: MissingPunchEmployee[];
  setOrgUnitStats: (stats: OrgUnitStats) => void;
  setMissingPunchStats: (stats: MissingPunchStats) => void;
  setMissingPunchEmployees: (employees: MissingPunchEmployee[]) => void;
}

export const createMetricsSlice: StateCreator<
  DashboardAdminState,
  [],
  [],
  MetricsSlice
> = (set) => ({
  orgUnitStats,
  missingPunchStats,
  missingPunchEmployees,
  setOrgUnitStats: (stats) => set({ orgUnitStats: stats }),
  setMissingPunchStats: (stats) => set({ missingPunchStats: stats }),
  setMissingPunchEmployees: (employees) =>
    set({ missingPunchEmployees: employees }),
});
