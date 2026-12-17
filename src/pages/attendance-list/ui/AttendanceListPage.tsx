/**
 * Page: Attendance List
 * Main page component for viewing monthly attendance
 */

'use client';

import { useState } from 'react';
import { Button } from '@/shared/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/shared/ui/card';
import { Alert, AlertDescription } from '@/shared/ui/alert';
import { Separator } from '@/shared/ui/separator';
import { AttendanceRecord } from '@/entities/attendance/model/types';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui/select';
import { cn } from '@/shared/lib/utils';
import { 
  Calendar, 
  Download, 
  Upload, 
  RefreshCw,
  Save,
  X,
  AlertCircle,
} from 'lucide-react';
import { useAttendance } from '../model/useAttendance';
import { AttendanceSummary } from '@/widgets/attendance/attendance-summary';
import { AttendanceTable } from '@/widgets/attendance/attendance-table';

const MONTHS = [
  { value: 1, label: 'January' },
  { value: 2, label: 'February' },
  { value: 3, label: 'March' },
  { value: 4, label: 'April' },
  { value: 5, label: 'May' },
  { value: 6, label: 'June' },
  { value: 7, label: 'July' },
  { value: 8, label: 'August' },
  { value: 9, label: 'September' },
  { value: 10, label: 'October' },
  { value: 11, label: 'November' },
  { value: 12, label: 'December' },
];

export default function AttendanceListPage() {
  const {
    records,
    summary,
    selectedMonth,
    setSelectedMonth,
    selectedYear,
    setSelectedYear,
  } = useAttendance();

  const [isSyncing, setIsSyncing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [modifiedRecords, setModifiedRecords] = useState<Map<string, Partial<AttendanceRecord>>>(new Map());

  const handleSync = async () => {
    setIsSyncing(true);
    // Simulate sync delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    console.log('Syncing attendance data...');
    setIsSyncing(false);
  };

  const handleImport = () => {
    console.log('Import attendance data...');
    // TODO: Implement file import
  };

  const handleExport = () => {
    console.log('Exporting attendance data to Excel...');
    // TODO: Implement Excel export
  };

  const handleUpdateRecord = (recordId: string, updates: Partial<AttendanceRecord>) => {
    setModifiedRecords(prev => {
      const newMap = new Map(prev);
      const existing = newMap.get(recordId) || {};
      newMap.set(recordId, { ...existing, ...updates });
      return newMap;
    });
  };

  const handleSaveAll = async () => {
    if (modifiedRecords.size === 0) return;
    
    setIsSaving(true);
    try {
      // Simulate API calls
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      console.log('Saving modified records:', Array.from(modifiedRecords.entries()));
      
      // TODO: Implement batch API call
      // await Promise.all(
      //   Array.from(modifiedRecords.entries()).map(([recordId, updates]) =>
      //     fetch(`/api/attendance/${recordId}`, {
      //       method: 'PATCH',
      //       body: JSON.stringify(updates)
      //     })
      //   )
      // );
      
      // Clear modified records after successful save
      setModifiedRecords(new Map());
    } catch (error) {
      console.error('Error saving records:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDiscardChanges = () => {
    setModifiedRecords(new Map());
  };

  const currentMonthName = MONTHS.find(m => m.value === selectedMonth)?.label || 'January';

  return (
    <div className="flex flex-col gap-6">

      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 ring-1 ring-primary/20">
            <Calendar className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">Attendance</h1>
            <p className="text-sm text-muted-foreground">
              {currentMonthName} {selectedYear} &middot; Monthly records
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto">
          {/* Period selectors */}
          <Select
            value={selectedMonth.toString()}
            onValueChange={(value) => setSelectedMonth(parseInt(value))}
          >
            <SelectTrigger className="h-9 w-36">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {MONTHS.map((month) => (
                <SelectItem key={month.value} value={month.value.toString()}>
                  {month.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            value={selectedYear.toString()}
            onValueChange={(value) => setSelectedYear(parseInt(value))}
          >
            <SelectTrigger className="h-9 w-24">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="2026">2026</SelectItem>
              <SelectItem value="2025">2025</SelectItem>
              <SelectItem value="2024">2024</SelectItem>
            </SelectContent>
          </Select>

          <Separator orientation="vertical" className="hidden h-6 sm:block" />

          {/* Actions */}
          <Button variant="outline" size="sm" onClick={handleSync} disabled={isSyncing}>
            <RefreshCw className={cn("h-4 w-4 mr-1.5", isSyncing && "animate-spin")} />
            {isSyncing ? 'Syncing…' : 'Sync'}
          </Button>
          <Button variant="outline" size="sm" onClick={handleImport}>
            <Upload className="h-4 w-4 mr-1.5" />
            Import
          </Button>
          <Button variant="outline" size="sm" onClick={handleExport}>
            <Download className="h-4 w-4 mr-1.5" />
            Export
          </Button>
        </div>
      </div>

      {/* Summary */}
      <AttendanceSummary
        month={currentMonthName}
        year={selectedYear}
        totalWorkingDaysInMonth={summary.totalWorkingDaysInMonth}
        totalWorkingDays={summary.totalWorkingDays}
        daysPresent={summary.daysPresent}
        daysAbsent={summary.daysAbsent}
        holidays={summary.holidays}
        wfhDays={summary.wfhDays}
        weekends={summary.weekends}
        progressiveOvertime={summary.progressiveOvertime}
      />

      {/* Records Card */}
      <Card>
        <CardHeader className="flex flex-row items-start justify-between gap-4 space-y-0 pb-4">
          <div>
            <CardTitle className="text-base font-semibold">Daily Records</CardTitle>
            <CardDescription className="mt-1">
              {records.length} entries &mdash; click any time cell to edit inline
            </CardDescription>
          </div>
          {modifiedRecords.size > 0 && (
            <div className="flex shrink-0 items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleDiscardChanges}
                disabled={isSaving}
                className="h-8 text-muted-foreground hover:text-foreground"
              >
                <X className="h-3.5 w-3.5 mr-1.5" />
                Discard
              </Button>
              <Button size="sm" onClick={handleSaveAll} disabled={isSaving} className="h-8">
                <Save className="h-3.5 w-3.5 mr-1.5" />
                {isSaving
                  ? 'Saving…'
                  : `Save ${modifiedRecords.size} change${modifiedRecords.size !== 1 ? 's' : ''}`}
              </Button>
            </div>
          )}
        </CardHeader>

        {modifiedRecords.size > 0 && (
          <div className="px-6 pb-4">
            <Alert className="border-amber-200/70 bg-amber-50/60 dark:border-amber-800/40 dark:bg-amber-950/20">
              <AlertCircle className="h-4 w-4 text-amber-600 dark:text-amber-500" />
              <AlertDescription className="text-amber-700 dark:text-amber-400">
                You have <strong>{modifiedRecords.size}</strong> unsaved change{modifiedRecords.size !== 1 ? 's' : ''}. Save or discard before leaving this page.
              </AlertDescription>
            </Alert>
          </div>
        )}

        <CardContent className="pt-0">
          <AttendanceTable
            records={records}
            onUpdate={handleUpdateRecord}
            modifiedRecords={modifiedRecords}
          />
        </CardContent>
      </Card>
    </div>
  );
}
