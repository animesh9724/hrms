/**
 * Page: Timesheet Detail
 * Main timesheet entry and management page
 */

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTimesheetDetail } from '../model';
import { TimesheetStatus, TimeEntry } from '@/entities/timesheet';
import { TimesheetGrid } from '@/widgets/timesheet/timesheet-grid';
import { AddTimeEntryDialog } from '@/features/timesheet/add-time-entry';
import { Button } from '@/shared/ui/button';
import { ArrowLeft, Send, Save } from 'lucide-react';
import { format } from 'date-fns';

interface TimesheetDetailPageProps {
  timesheetId: string;
}

export function TimesheetDetailPage({ timesheetId }: TimesheetDetailPageProps) {
  const router = useRouter();
  const {
    timesheet,
    projects,
    isLoading,
    addEntry,
    updateEntry,
    deleteEntry,
    submitTimesheet,
  } = useTimesheetDetail(timesheetId);

  const [isEntryDialogOpen, setIsEntryDialogOpen] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [editingEntry, setEditingEntry] = useState<TimeEntry | null>(null);

  const handleAddEntry = (projectId: string, date: string) => {
    setSelectedProjectId(projectId);
    setSelectedDate(date);
    setEditingEntry(null);
    setIsEntryDialogOpen(true);
  };

  const handleEditEntry = (entry: TimeEntry) => {
    setEditingEntry(entry);
    setSelectedProjectId('');
    setSelectedDate('');
    setIsEntryDialogOpen(true);
  };

  const handleEntrySuccess = (entry: TimeEntry) => {
    if (editingEntry) {
      updateEntry(entry);
    } else {
      addEntry(entry);
    }
  };

  const handleSubmit = async () => {
    await submitTimesheet();
  };

  const canEdit = timesheet.status === TimesheetStatus.DRAFT;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => router.push('/timesheet')}
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <h1 className="text-3xl font-bold">Timesheet</h1>
          </div>
          <p className="text-muted-foreground ml-12">
            {format(new Date(timesheet.startDate), 'MMMM d')} -{' '}
            {format(new Date(timesheet.endDate), 'MMMM d, yyyy')}
          </p>
        </div>

        <div className="flex gap-2">
          {canEdit && (
            <>
              <Button variant="outline" disabled={isLoading}>
                <Save className="h-4 w-4 mr-2" />
                Save Draft
              </Button>
              <Button onClick={handleSubmit} disabled={isLoading || timesheet.totalHours === 0}>
                <Send className="h-4 w-4 mr-2" />
                Submit
              </Button>
            </>
          )}
        </div>
      </div>

      {/* Timesheet Grid with Summary */}
      <TimesheetGrid
        timesheet={timesheet}
        onAddEntry={handleAddEntry}
        onEditEntry={handleEditEntry}
        onDeleteEntry={canEdit ? deleteEntry : undefined}
        workPlans={timesheet.workPlanAllocations}
        readOnly={!canEdit}
      />

      {/* Add/Edit Entry Dialog */}
      <AddTimeEntryDialog
        open={isEntryDialogOpen}
        onOpenChange={setIsEntryDialogOpen}
        timesheetId={timesheetId}
        projects={projects}
        initialDate={selectedDate}
        initialProjectId={selectedProjectId}
        entry={editingEntry}
        onSuccess={handleEntrySuccess}
      />
    </div>
  );
}
