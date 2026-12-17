/**
 * Widget: WFH Table - Column Definitions
 * TanStack Table column configuration for WFH requests
 */

'use client';

import { ColumnDef } from '@tanstack/react-table';
import { Wfh, WfhStatus, WfhType, WfhShift } from '@/entities/wfh/model/types';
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
  [WfhStatus.PENDING]: {
    icon: Clock,
    variant: 'secondary' as const,
    color: 'text-foreground',
  },
  [WfhStatus.APPROVED]: {
    icon: CheckCircle2,
    variant: 'outline' as const,
    color: 'text-foreground',
  },
  [WfhStatus.REJECTED]: {
    icon: XCircle,
    variant: 'destructive' as const,
    color: 'text-destructive',
  },
  [WfhStatus.CANCELLED]: {
    icon: Ban,
    variant: 'secondary' as const,
    color: 'text-muted-foreground',
  },
};

const WFH_TYPE_LABELS = {
  [WfhType.FULL_DAY]: 'Full Day',
  [WfhType.HALF_DAY]: 'Half Day',
  [WfhType.MULTIPLE_DAYS]: 'Multiple Days',
};

const WFH_SHIFT_LABELS = {
  [WfhShift.FIRST_HALF]: 'Morning',
  [WfhShift.SECOND_HALF]: 'Afternoon',
  [WfhShift.FULL_DAY]: 'Full Day',
};

export const createWfhColumns = (
  onViewDetails: (wfh: Wfh) => void
): ColumnDef<Wfh>[] => [
  {
    accessorKey: 'wfhType',
    header: 'Type',
    cell: ({ row }) => {
      const type = row.getValue('wfhType') as WfhType;
      const shift = row.original.shift;
      return (
        <div className="space-y-1">
          <Badge variant="secondary" className="font-medium">
            {WFH_TYPE_LABELS[type]}
          </Badge>
          {shift && shift !== WfhShift.FULL_DAY && (
            <p className="text-xs text-muted-foreground">
              {WFH_SHIFT_LABELS[shift]}
            </p>
          )}
        </div>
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
      const wfhType = row.original.wfhType;
      
      return (
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-muted-foreground" />
          <div>
            <p className="font-medium">
              {format(new Date(startDate), 'dd MMM yyyy')}
            </p>
            {wfhType === WfhType.MULTIPLE_DAYS && (
              <p className="text-xs text-muted-foreground">
                to {format(new Date(endDate), 'dd MMM yyyy')}
              </p>
            )}
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: 'totalDays',
    header: 'Days',
    cell: ({ row }) => {
      const days = row.getValue('totalDays') as number;
      return (
        <div className="font-medium">
          {days} {days === 1 ? 'day' : 'days'}
        </div>
      );
    },
  },
  {
    accessorKey: 'reason',
    header: 'Reason',
    cell: ({ row }) => {
      const reason = row.getValue('reason') as string;
      return (
        <div className="max-w-md">
          <p className="truncate text-sm">{reason}</p>
        </div>
      );
    },
  },
  {
    accessorKey: 'status',
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
          className="-ml-4"
        >
          Status
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => {
      const status = row.getValue('status') as WfhStatus;
      const config = STATUS_CONFIG[status];
      const Icon = config.icon;
      
      return (
        <Badge variant={config.variant} className="gap-1">
          <Icon className={cn('h-3 w-3', config.color)} />
          {status}
        </Badge>
      );
    },
  },
  {
    accessorKey: 'appliedDate',
    header: 'Applied',
    cell: ({ row }) => {
      const date = row.getValue('appliedDate') as string;
      return (
        <div className="text-sm text-muted-foreground">
          {format(new Date(date), 'dd MMM yyyy')}
        </div>
      );
    },
  },
  {
    id: 'actions',
    header: 'Actions',
    cell: ({ row }) => {
      const wfh = row.original;
      const isPending = wfh.status === WfhStatus.PENDING;
      return (
        <div className="text-right">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onViewDetails(wfh)}
          >
            <Eye className="h-4 w-4 mr-2" />
            {isPending ? 'Edit' : 'View'}
          </Button>
        </div>
      );
    },
  },
];
