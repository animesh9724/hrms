/**
 * Route: Timesheet Detail
 * /timesheet/[id]
 */

import { TimesheetDetailPage } from '@/pages/timesheet-detail';

interface TimesheetDetailRouteProps {
  params: {
    id: string;
  };
}

export default async function TimesheetDetailRoute({
  params,
}: TimesheetDetailRouteProps) {
  const { id } = await params;

  return <TimesheetDetailPage timesheetId={id} />;
}
