/**
 * Widget: Attendance Table - Column Definitions
 * TanStack Table column configuration with inline editing
 */

'use client';

import { ColumnDef } from '@tanstack/react-table';
import { AttendanceRecord, AttendanceStatus } from '@/entities/attendance/model/types';
import { Badge } from '@/shared/ui/badge';
import { Input } from '@/shared/ui/input';
import { Textarea } from '@/shared/ui/textarea';
import { Button } from '@/shared/ui/button';
import { 
  CheckCircle2,
  XCircle,
  Clock,
  Home,
  Coffee,
  AlertTriangle,
  Edit2,
  Save,
  X as XIcon,
} from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/shared/lib/utils';
import { useState, useEffect } from 'react';

const STATUS_CONFIG = {
  [AttendanceStatus.PRESENT]: {
    icon: CheckCircle2,
    variant: 'outline' as const,
    color: 'text-primary',
    label: 'Present',
  },
  [AttendanceStatus.ABSENT]: {
    icon: XCircle,
    variant: 'destructive' as const,
    color: 'text-destructive',
    label: 'Absent',
  },
  [AttendanceStatus.PARTIAL]: {
    icon: AlertTriangle,
    variant: 'secondary' as const,
    color: 'text-foreground',
    label: 'Partial',
  },
  [AttendanceStatus.WEEKEND]: {
    icon: Coffee,
    variant: 'secondary' as const,
    color: 'text-muted-foreground',
    label: 'Weekend',
  },
  [AttendanceStatus.HOLIDAY]: {
    icon: Coffee,
    variant: 'outline' as const,
    color: 'text-accent-foreground',
    label: 'Holiday',
  },
  [AttendanceStatus.LEAVE]: {
    icon: Coffee,
    variant: 'secondary' as const,
    color: 'text-foreground',
    label: 'Leave',
  },
  [AttendanceStatus.WFH]: {
    icon: Home,
    variant: 'outline' as const,
    color: 'text-foreground',
    label: 'WFH',
  },
  [AttendanceStatus.INCOMPLETE]: {
    icon: Clock,
    variant: 'secondary' as const,
    color: 'text-muted-foreground',
    label: 'Incomplete',
  },
};

// Editable cell component for time inputs
function EditableTimeCell({
  value,
  recordId,
  field,
  onUpdate,
  isDisabled = false,
  isModified = false,
}: {
  value: string | null;
  recordId: string;
  field: keyof AttendanceRecord;
  onUpdate?: (recordId: string, updates: Partial<AttendanceRecord>) => void;
  isDisabled?: boolean;
  isModified?: boolean;
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(value || '');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (isDisabled) {
    return <span className="text-xs text-muted-foreground">-</span>;
  }

  if (!isEditing) {
    return (
      <div className="flex items-center gap-2 group">
        <div className={cn(
          'font-mono text-sm rounded px-1',
          !value && 'text-destructive',
          isModified && 'bg-accent text-accent-foreground ring-1 ring-accent'
        )}>
          {value || 'Missing'}
        </div>
        {onUpdate && isMounted && (
          <Button
            variant="ghost"
            size="sm"
            className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100"
            onClick={() => setIsEditing(true)}
          >
            <Edit2 className="h-3 w-3" />
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className="flex items-center gap-1">
      <Input
        type="time"
        value={editValue}
        onChange={(e) => setEditValue(e.target.value)}
        className="h-8 w-24 text-xs"
        autoFocus
      />
      <Button
        variant="ghost"
        size="sm"
        className="h-6 w-6 p-0"
        onClick={() => {
          onUpdate?.(recordId, { [field]: editValue || null });
          setIsEditing(false);
        }}
      >
        <Save className="h-3 w-3 text-primary" />
      </Button>
      <Button
        variant="ghost"
        size="sm"
        className="h-6 w-6 p-0"
        onClick={() => {
          setEditValue(value || '');
          setIsEditing(false);
        }}
      >
        <XIcon className="h-3 w-3" />
      </Button>
    </div>
  );
}

// Editable breaks cell
function EditableBreaksCell({
  record,
  onUpdate,
  isDisabled = false,
  isModified = false,
}: {
  record: AttendanceRecord;
  onUpdate?: (recordId: string, updates: Partial<AttendanceRecord>) => void;
  isDisabled?: boolean;
  isModified?: boolean;
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [break1Out, setBreak1Out] = useState(record.break1Out || '');
  const [break1In, setBreak1In] = useState(record.break1In || '');
  const [break2Out, setBreak2Out] = useState(record.break2Out || '');
  const [break2In, setBreak2In] = useState(record.break2In || '');
  const [break3Out, setBreak3Out] = useState(record.break3Out || '');
  const [break3In, setBreak3In] = useState(record.break3In || '');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (isDisabled) {
    return <span className="text-xs text-muted-foreground">-</span>;
  }

  const breaks = [];
  if (record.break1Out && record.break1In) breaks.push(`${record.break1Out}-${record.break1In}`);
  if (record.break2Out && record.break2In) breaks.push(`${record.break2Out}-${record.break2In}`);
  if (record.break3Out && record.break3In) breaks.push(`${record.break3Out}-${record.break3In}`);

  if (!isEditing) {
    return (
      <div className="flex items-start gap-2 group">
        <div className={cn(
          'space-y-1 rounded px-1',
          isModified && 'bg-accent text-accent-foreground ring-1 ring-accent'
        )}>
          {breaks.length === 0 ? (
            <span className="text-xs text-muted-foreground">-</span>
          ) : (
            breaks.map((breakTime, idx) => (
              <p key={idx} className="font-mono text-xs">{breakTime}</p>
            ))
          )}
        </div>
        {onUpdate && isMounted && (
          <Button
            variant="ghost"
            size="sm"
            className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100"
            onClick={() => setIsEditing(true)}
          >
            <Edit2 className="h-3 w-3" />
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="space-y-1">
        <div className="flex items-center gap-1">
          <Input
            type="time"
            value={break1Out}
            onChange={(e) => setBreak1Out(e.target.value)}
            placeholder="Out"
            className="h-7 w-20 text-xs"
          />
          <span className="text-xs">-</span>
          <Input
            type="time"
            value={break1In}
            onChange={(e) => setBreak1In(e.target.value)}
            placeholder="In"
            className="h-7 w-20 text-xs"
          />
        </div>
        <div className="flex items-center gap-1">
          <Input
            type="time"
            value={break2Out}
            onChange={(e) => setBreak2Out(e.target.value)}
            placeholder="Out"
            className="h-7 w-20 text-xs"
          />
          <span className="text-xs">-</span>
          <Input
            type="time"
            value={break2In}
            onChange={(e) => setBreak2In(e.target.value)}
            placeholder="In"
            className="h-7 w-20 text-xs"
          />
        </div>
        <div className="flex items-center gap-1">
          <Input
            type="time"
            value={break3Out}
            onChange={(e) => setBreak3Out(e.target.value)}
            placeholder="Out"
            className="h-7 w-20 text-xs"
          />
          <span className="text-xs">-</span>
          <Input
            type="time"
            value={break3In}
            onChange={(e) => setBreak3In(e.target.value)}
            placeholder="In"
            className="h-7 w-20 text-xs"
          />
        </div>
      </div>
      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="sm"
          className="h-6 px-2 text-xs"
          onClick={() => {
            onUpdate?.(record.id, {
              break1Out: break1Out || null,
              break1In: break1In || null,
              break2Out: break2Out || null,
              break2In: break2In || null,
              break3Out: break3Out || null,
              break3In: break3In || null,
            });
            setIsEditing(false);
          }}
        >
          <Save className="h-3 w-3 mr-1" />
          Save
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="h-6 px-2 text-xs"
          onClick={() => {
            setBreak1Out(record.break1Out || '');
            setBreak1In(record.break1In || '');
            setBreak2Out(record.break2Out || '');
            setBreak2In(record.break2In || '');
            setBreak3Out(record.break3Out || '');
            setBreak3In(record.break3In || '');
            setIsEditing(false);
          }}
        >
          <XIcon className="h-3 w-3 mr-1" />
          Cancel
        </Button>
      </div>
    </div>
  );
}

// Editable remarks cell
function EditableRemarksCell({
  value,
  recordId,
  systemMessage,
  onUpdate,
  isModified = false,
}: {
  value: string | null;
  recordId: string;
  systemMessage: string | null;
  onUpdate?: (recordId: string, updates: Partial<AttendanceRecord>) => void;
  isModified?: boolean;
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(value || '');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isEditing) {
    return (
      <div className="max-w-xs group">
        <div className="flex items-start gap-2">
          <div className={cn(
            'flex-1 rounded px-1',
            isModified && 'bg-accent text-accent-foreground ring-1 ring-accent'
          )}>
            {value && <p className="text-sm truncate">{value}</p>}
            {systemMessage && <p className="text-xs text-muted-foreground truncate">{systemMessage}</p>}
            {!value && !systemMessage && <span className="text-xs text-muted-foreground">-</span>}
          </div>
          {onUpdate && isMounted && (
            <Button
              variant="ghost"
              size="sm"
              className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100"
              onClick={() => setIsEditing(true)}
            >
              <Edit2 className="h-3 w-3" />
            </Button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2 w-64">
      <Textarea
        value={editValue}
        onChange={(e) => setEditValue(e.target.value)}
        placeholder="Add remarks or comments..."
        className="min-h-[60px] text-xs"
        autoFocus
      />
      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="sm"
          className="h-6 px-2 text-xs"
          onClick={() => {
            onUpdate?.(recordId, { remarks: editValue || null });
            setIsEditing(false);
          }}
        >
          <Save className="h-3 w-3 mr-1" />
          Save
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="h-6 px-2 text-xs"
          onClick={() => {
            setEditValue(value || '');
            setIsEditing(false);
          }}
        >
          <XIcon className="h-3 w-3 mr-1" />
          Cancel
        </Button>
      </div>
    </div>
  );
}

export const createAttendanceColumns = (
  onUpdate?: (recordId: string, updates: Partial<AttendanceRecord>) => void,
  modifiedRecords?: Map<string, Partial<AttendanceRecord>>
): ColumnDef<AttendanceRecord>[] => [
  {
    accessorKey: 'date',
    header: 'Date',
    cell: ({ row }) => {
      const date = row.getValue('date') as string;
      const dayOfWeek = row.original.dayOfWeek;
      const isWeekend = row.original.isWeekend;
      
      return (
        <div className="space-y-1">
          <p className={cn('font-medium', isWeekend && 'text-muted-foreground')}>
            {format(new Date(date), 'dd MMM yyyy')}
          </p>
          <p className="text-xs text-muted-foreground">{dayOfWeek}</p>
        </div>
      );
    },
  },
  {
    accessorKey: 'timeIn',
    header: 'Time In',
    cell: ({ row }) => {
      const timeIn = row.getValue('timeIn') as string | null;
      const isWeekend = row.original.isWeekend;
      const isHoliday = row.original.isHoliday;
      const isModified = modifiedRecords?.has(row.original.id) && modifiedRecords.get(row.original.id)?.timeIn !== undefined;
      
      return (
        <EditableTimeCell
          value={timeIn}
          recordId={row.original.id}
          field="timeIn"
          onUpdate={onUpdate}
          isDisabled={isWeekend || isHoliday}
          isModified={isModified}
        />
      );
    },
  },
  {
    accessorKey: 'timeOut',
    header: 'Time Out',
    cell: ({ row }) => {
      const timeOut = row.getValue('timeOut') as string | null;
      const isWeekend = row.original.isWeekend;
      const isHoliday = row.original.isHoliday;
      const isModified = modifiedRecords?.has(row.original.id) && modifiedRecords.get(row.original.id)?.timeOut !== undefined;
      
      return (
        <EditableTimeCell
          value={timeOut}
          recordId={row.original.id}
          field="timeOut"
          onUpdate={onUpdate}
          isDisabled={isWeekend || isHoliday}
          isModified={isModified}
        />
      );
    },
  },
  {
    accessorKey: 'breaks',
    header: 'Breaks',
    cell: ({ row }) => {
      const isWeekend = row.original.isWeekend;
      const isHoliday = row.original.isHoliday;
      const modifications = modifiedRecords?.get(row.original.id);
      const isModified = modifications && (
        modifications.break1Out !== undefined ||
        modifications.break1In !== undefined ||
        modifications.break2Out !== undefined ||
        modifications.break2In !== undefined ||
        modifications.break3Out !== undefined ||
        modifications.break3In !== undefined
      );
      
      return (
        <EditableBreaksCell
          record={row.original}
          onUpdate={onUpdate}
          isDisabled={isWeekend || isHoliday}
          isModified={!!isModified}
        />
      );
    },
  },
  {
    accessorKey: 'netWorkingHours',
    header: 'Working Hours',
    cell: ({ row }) => {
      const hours = row.getValue('netWorkingHours') as number | null;
      const isWeekend = row.original.isWeekend;
      const isHoliday = row.original.isHoliday;
      
      if (isWeekend || isHoliday) {
        return <span className="text-xs text-muted-foreground">-</span>;
      }
      
      if (hours === null) {
        return <span className="text-xs text-muted-foreground">-</span>;
      }
      
      const isLow = hours < 8;
      
      return (
        <div className={cn('font-medium', isLow && 'text-destructive')}>
          {hours.toFixed(2)}h
        </div>
      );
    },
  },
  {
    accessorKey: 'dailyDebitCredit',
    header: 'Overtime',
    cell: ({ row }) => {
      const overtime = row.getValue('dailyDebitCredit') as number | null;
      const isWeekend = row.original.isWeekend;
      const isHoliday = row.original.isHoliday;
      
      if (isWeekend || isHoliday) {
        return <span className="text-xs text-muted-foreground">-</span>;
      }
      
      if (overtime === null) {
        return <span className="text-xs text-muted-foreground">-</span>;
      }
      
      const isPositive = overtime > 0;
      const isNegative = overtime < 0;
      
      return (
        <div className={cn(
          'font-medium',
          isPositive && 'text-primary',
          isNegative && 'text-destructive'
        )}>
          {overtime > 0 ? '+' : ''}{overtime.toFixed(2)}h
        </div>
      );
    },
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => {
      const status = row.getValue('status') as AttendanceStatus;
      const config = STATUS_CONFIG[status];
      const Icon = config.icon;
      const isIncomplete = row.original.isIncomplete;
      
      return (
        <div className="space-y-1">
          <Badge variant={config.variant} className="gap-1">
            <Icon className={cn('h-3 w-3', config.color)} />
            {config.label}
          </Badge>
          {isIncomplete && (
            <p className="text-xs text-destructive">Missing punch</p>
          )}
        </div>
      );
    },
  },
  {
    accessorKey: 'remarks',
    header: 'Remarks',
    cell: ({ row }) => {
      const remarks = row.getValue('remarks') as string | null;
      const systemMessage = row.original.systemMessage;
      const isModified = modifiedRecords?.has(row.original.id) && modifiedRecords.get(row.original.id)?.remarks !== undefined;
      
      return (
        <EditableRemarksCell
          value={remarks}
          recordId={row.original.id}
          systemMessage={systemMessage}
          onUpdate={onUpdate}
          isModified={isModified}
        />
      );
    },
  },
];
