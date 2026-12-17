/**
 * Widget: Leave Table - Column Definitions
 * TanStack Table column configuration for leave requests
 */

'use client';

import { ColumnDef } from '@tanstack/react-table';
import { Leave, LeaveStatus, LeaveType, LEAVE_TYPE_LABELS, LEAVE_STATUS_LABELS } from '@/entities/leave';
import { Badge } from '@/shared/ui/badge';
import { Button } from '@/shared/ui/button';
import { 
  Eye,
  Calendar,
  CheckCircle2,
  XCircle,
  Ban,
  Clock,
  ArrowUpDown,
} from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/shared/lib/utils';

const STATUS_CONFIG = {
  [LeaveStatus.PENDING]: {
    icon: Clock,
    variant: 'secondary' as const,
    color: 'text-foreground',
  },
  [LeaveStatus.APPROVED]: {
    icon: CheckCircle2,
    variant: 'outline' as const,
    color: 'text-foreground',
  },
  [LeaveStatus.REJECTED]: {
    icon: XCircle,
    variant: 'destructive' as const,
    color: 'text-destructive',
  },
  [LeaveStatus.CANCELLED]: {
    icon: Ban,
    variant: 'secondary' as const,
    color: 'text-muted-foreground',
  },
};

export const createLeaveColumns = (
  onViewDetails: (leave: Leave) => void
): ColumnDef<Leave>[] => [
  {
    accessorKey: 'leaveType',
    header: 'Type',
    cell: ({ row }) => {
      const type = row.getValue('leaveType') as LeaveType;
      return (
        <Badge variant="secondary" className="font-medium">
          {LEAVE_TYPE_LABELS[type]}
        </Badge>
      );
    },
  },
  {
    accessorKey: 'startDate',
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          className="-ml-4"
        >
          Period
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => {
      const startDate = row.getValue('startDate') as string;
      const endDate = row.original.endDate;
      return (
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm">
            {format(new Date(startDate), 'dd MMM yyyy')}
            {' - '}
            {format(new Date(endDate), 'dd MMM yyyy')}
          </span>
        </div>
      );
    },
  },
  {
    accessorKey: 'totalDays',
    header: ({ column }) => {
      return (
        <div className="text-center">
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          >
            Days
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        </div>
      );
    },
    cell: ({ row }) => {
      const days = row.getValue('totalDays') as number;
      return <div className="text-center font-medium">{days}</div>;
    },
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => {
      const status = row.getValue('status') as LeaveStatus;
      const statusConfig = STATUS_CONFIG[status];
      const StatusIcon = statusConfig.icon;
      return (
        <div className="flex items-center gap-2">
          <StatusIcon className={cn('h-4 w-4', statusConfig.color)} />
          <span className="text-sm">{LEAVE_STATUS_LABELS[status]}</span>
        </div>
      );
    },
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id));
    },
  },
  {
    accessorKey: 'createdAt',
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          className="-ml-4"
        >
          Applied On
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => {
      const createdAt = row.getValue('createdAt') as string;
      return (
        <span className="text-sm text-muted-foreground">
          {format(new Date(createdAt), 'dd MMM yyyy')}
        </span>
      );
    },
  },
  {
    accessorKey: 'reason',
    header: 'Reason',
    cell: ({ row }) => {
      const reason = row.getValue('reason') as string;
      return (
        <span className="text-sm max-w-[200px] truncate block" title={reason}>
          {reason || '-'}
        </span>
      );
    },
  },
  {
    id: 'actions',
    header: 'Actions',
    cell: ({ row }) => {
      const leave = row.original;
      const isPending = leave.status === 'PENDING';
      return (
        <div className="text-right">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onViewDetails(leave)}
          >
            <Eye className="h-4 w-4 mr-2" />
            {isPending ? 'Edit' : 'View'}
          </Button>
        </div>
      );
    },
  },
];
