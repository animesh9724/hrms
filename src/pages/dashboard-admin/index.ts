export { DashboardAdminPage } from "./ui/DashboardAdminPage";
export { useDashboardAdmin } from './model/useDashboardAdmin';
export {
  useDashboardMetricsQuery,
  useDashboardTrendsQuery,
  useDashboardWorkloadQuery,
  useDashboardAlertsQuery,
  dashboardKeys,
} from './model/queries';
export {
  DashboardAdminStoreProvider,
  useDashboardAdminStore,
  createDashboardAdminStore,
} from './model/store';
export type { DashboardAdminState } from './model/store';
