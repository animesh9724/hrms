/**
 * Widget: Leave Table
 * Main leave table component with TanStack Table
 */

'use client';

import { Leave } from '@/entities/leave/model/types';
import { createLeaveColumns } from './columns';
import { DataTable } from './data-table';

interface LeaveTableProps {
  leaves: Leave[];
  onViewLeave: (leave: Leave) => void;
  onRowClick?: (leave: Leave) => void;
}

export function LeaveTable({ leaves, onViewLeave, onRowClick }: LeaveTableProps) {
  const columns = createLeaveColumns(onViewLeave);

  return (
    <div className="space-y-4">
      <DataTable
        columns={columns}
        data={leaves}
        searchKey="reason"
        searchPlaceholder="Search by reason..."
        onRowClick={onRowClick}
      />
    </div>
  );
}
