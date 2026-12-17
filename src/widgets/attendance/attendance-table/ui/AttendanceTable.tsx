/**
 * Widget: Attendance Table
 * Main attendance table component with inline editing
 */

'use client';

import { AttendanceRecord } from '@/entities/attendance/model/types';
import { createAttendanceColumns } from './columns';
import { DataTable } from './data-table';

interface AttendanceTableProps {
  records: AttendanceRecord[];
  onUpdate?: (recordId: string, updates: Partial<AttendanceRecord>) => void;
  modifiedRecords?: Map<string, Partial<AttendanceRecord>>;
}

export function AttendanceTable({ records, onUpdate, modifiedRecords }: AttendanceTableProps) {
  const columns = createAttendanceColumns(onUpdate, modifiedRecords);

  return (
    <div className="space-y-4">
      <DataTable columns={columns} data={records} />
    </div>
  );
}
