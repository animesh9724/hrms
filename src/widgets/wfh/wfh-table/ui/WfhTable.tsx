/**
 * Widget: WFH Table
 * Main WFH table component with TanStack Table
 */

'use client';

import { Wfh } from '@/entities/wfh/model/types';
import { createWfhColumns } from './columns';
import { DataTable } from './data-table';

interface WfhTableProps {
  wfhRequests: Wfh[];
  onViewWfh: (wfh: Wfh) => void;
  onRowClick?: (wfh: Wfh) => void;
}

export function WfhTable({ wfhRequests, onViewWfh, onRowClick }: WfhTableProps) {
  const columns = createWfhColumns(onViewWfh);

  return (
    <div className="space-y-4">
      <DataTable
        columns={columns}
        data={wfhRequests}
        searchKey="reason"
        searchPlaceholder="Search by reason..."
        onRowClick={onRowClick}
      />
    </div>
  );
}
