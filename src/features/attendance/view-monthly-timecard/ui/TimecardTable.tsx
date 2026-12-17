/**
 * Feature: View Monthly Timecard - Excel-like Table
 * Displays attendance records in Excel format matching the user's timecard
 */

'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/shared/ui/table';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';
import { Skeleton } from '@/shared/ui/skeleton';
import type { MonthlyTimecard } from '@/entities/attendance';
import {
  formatTime,
  formatBalance,
  FLEX_BALANCE_COLORS,
} from '@/entities/attendance';
import { cn } from '@/shared/lib/utils';

export interface TimecardTableProps {
  timecard: MonthlyTimecard | undefined;
  isLoading: boolean;
}

export function TimecardTable({ timecard, isLoading }: TimecardTableProps) {
  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-48" />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-96 w-full" />
        </CardContent>
      </Card>
    );
  }

  if (!timecard) {
    return (
      <Card>
        <CardContent className="py-8 text-center text-muted-foreground">
          No timecard data available
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          {timecard.employeeName} - {timecard.monthName} {timecard.year}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[120px]">Date</TableHead>
                <TableHead className="text-right">Daily D/C</TableHead>
                <TableHead className="text-right">CTO Balance</TableHead>
                <TableHead>Time In</TableHead>
                <TableHead>Break 1 Out</TableHead>
                <TableHead>Break 1 In</TableHead>
                <TableHead>Break 2 Out</TableHead>
                <TableHead>Break 2 In</TableHead>
                <TableHead>Break 3 Out</TableHead>
                <TableHead>Break 3 In</TableHead>
                <TableHead>Time Out</TableHead>
                <TableHead>Absence (M)</TableHead>
                <TableHead>Absence (A)</TableHead>
                <TableHead>Corrected By</TableHead>
                <TableHead className="min-w-[150px]">Remarks</TableHead>
                <TableHead className="min-w-[200px]">System Message</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {timecard.records.map((record) => (
                <TableRow
                  key={record.id}
                  className={cn(
                    record.isWeekend && 'bg-muted/30',
                    record.isHoliday && 'bg-primary/10',
                    record.hasAbsence && 'bg-destructive/10'
                  )}
                >
                  <TableCell className="font-medium">
                    {record.dateDisplay}
                  </TableCell>
                  <TableCell
                    className={cn(
                      'text-right font-mono',
                      record.balanceType &&
                        FLEX_BALANCE_COLORS[record.balanceType]
                    )}
                  >
                    {record.dailyDebitCredit !== null
                      ? formatBalance(record.dailyDebitCredit)
                      : '-'}
                  </TableCell>
                  <TableCell className="text-right font-mono">
                    {record.ctoBalance !== null
                      ? formatBalance(record.ctoBalance)
                      : '-'}
                  </TableCell>
                  <TableCell>{formatTime(record.timeIn)}</TableCell>
                  <TableCell>{formatTime(record.break1Out)}</TableCell>
                  <TableCell>{formatTime(record.break1In)}</TableCell>
                  <TableCell>{formatTime(record.break2Out)}</TableCell>
                  <TableCell>{formatTime(record.break2In)}</TableCell>
                  <TableCell>{formatTime(record.break3Out)}</TableCell>
                  <TableCell>{formatTime(record.break3In)}</TableCell>
                  <TableCell>{formatTime(record.timeOut)}</TableCell>
                  <TableCell className="text-center">
                    {record.absenceMorning ? '✓' : '-'}
                  </TableCell>
                  <TableCell className="text-center">
                    {record.absenceAfternoon ? '✓' : '-'}
                  </TableCell>
                  <TableCell>{record.correctedBy || '-'}</TableCell>
                  <TableCell className="text-xs">
                    {record.remarks || '-'}
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">
                    {record.systemMessage || '-'}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Summary Footer */}
        <div className="mt-6 grid grid-cols-2 gap-4 border-t pt-4 md:grid-cols-4">
          <div>
            <div className="text-sm text-muted-foreground">Working Days</div>
            <div className="text-xl font-semibold">{timecard.workingDays}</div>
          </div>
          <div>
            <div className="text-sm text-muted-foreground">Total Hours</div>
            <div className="text-xl font-semibold">
              {timecard.totalNetWorkingHours.toFixed(1)} hrs
            </div>
          </div>
          <div>
            <div className="text-sm text-muted-foreground">Closing Balance</div>
            <div
              className={cn(
                'text-xl font-semibold',
                timecard.closingCTOBalance > 0 && 'text-green-600',
                timecard.closingCTOBalance < 0 && 'text-red-600'
              )}
            >
              {formatBalance(timecard.closingCTOBalance)}
            </div>
          </div>
          <div>
            <div className="text-sm text-muted-foreground">
              Core Hours Compliance
            </div>
            <div className="text-xl font-semibold">
              {timecard.coreHoursComplianceRate.toFixed(1)}%
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
