/**
 * Page: Leave List (My Leave)
 * Main page component for employee leave management
 */

'use client';

import { useState } from 'react';
import { LeaveBalanceOverview } from '@/widgets/leave/leave-balance-overview';
import { LeaveTable } from '@/widgets/leave/leave-table';
import { Button } from '@/shared/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';
import { STAT_GRID_CLASS, StatCard } from '@/shared/ui/stat-card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui/select';
import { Plus, Calendar, CheckCircle, XCircle, Clock } from 'lucide-react';
import { useMyLeave, LeaveFilters } from '../model/useMyLeave';
import { Leave } from '@/entities/leave/model/types';
import { ApplyLeaveDialog, ApplyLeaveFormValues } from '@/features/leave/apply-leave';

export function LeaveListPage() {
  const { leaves, balances, stats, filters, setFilters, approvers, defaultApproverId } = useMyLeave();
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'approved' | 'past'>('pending');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingLeave, setEditingLeave] = useState<Leave | undefined>(undefined);

  // Filter leaves by tab
  const getLeavesByTab = (tab: typeof activeTab) => {
    switch (tab) {
      case 'pending':
        return leaves.filter((l) => l.status === 'PENDING');
      case 'approved':
        return leaves.filter((l) => l.status === 'APPROVED');
      case 'past':
        return leaves.filter((l) => 
          l.status === 'REJECTED' || l.status === 'CANCELLED'
        );
      default:
        return leaves;
    }
  };

  const handleViewLeave = (leave: Leave) => {
    console.log('View leave:', leave);
    // If leave is pending, allow editing
    if (leave.status === 'PENDING') {
      setEditingLeave(leave);
      setDialogOpen(true);
    } else {
      // TODO: Open view-only leave detail dialog
    }
  };

  const handleRowClick = (leave: Leave) => {
    // Only allow editing for pending leaves
    if (leave.status === 'PENDING') {
      setEditingLeave(leave);
      setDialogOpen(true);
    }
  };

  const handleApplyLeave = () => {
    setEditingLeave(undefined);
    setDialogOpen(true);
  };

  const handleSubmitLeave = (data: ApplyLeaveFormValues & { approverModified: boolean }) => {
    if (editingLeave) {
      console.log('Update leave:', editingLeave.id, data);
      // TODO: API call to update leave
    } else {
      console.log('Create leave:', data);
      // TODO: API call to create leave
    }
    setDialogOpen(false);
    setEditingLeave(undefined);
  };

  const handleDialogClose = (open: boolean) => {
    setDialogOpen(open);
    if (!open) {
      setEditingLeave(undefined);
    }
  };

  const handleStatusFilter = (status: string) => {
    setFilters({
      ...filters,
      status: status as LeaveFilters['status'],
    });
  };

  const handleTypeFilter = (type: string) => {
    setFilters({
      ...filters,
      type: type as LeaveFilters['type'],
    });
  };

  const handleYearFilter = (year: string) => {
    setFilters({
      ...filters,
      year: parseInt(year),
    });
  };

  const currentYear = new Date().getFullYear();
  const years = [currentYear, currentYear - 1, currentYear - 2];

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-bold tracking-tight xl:text-3xl">My Leave</h1>
          <p className="text-sm text-muted-foreground">
            Manage your leave requests and view balances
          </p>
        </div>
        <Button onClick={handleApplyLeave} className="shrink-0 self-start sm:self-auto">
          <Plus className="h-4 w-4 mr-2" />
          Apply Leave
        </Button>
      </div>

      {/* Stats Cards */}
      <div className={STAT_GRID_CLASS}>
        <StatCard title="Total Requests" value={stats.total} subtitle="This year" icon={Calendar} />
        <StatCard title="Pending" value={stats.pending} subtitle="Awaiting approval" icon={Clock} />
        <StatCard title="Approved" value={stats.approved} subtitle="This year" icon={CheckCircle} />
        <StatCard title="Rejected" value={stats.rejected} subtitle="This year" icon={XCircle} />
      </div>

      {/* Leave Balances */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Leave Balance</h2>
        <LeaveBalanceOverview balances={balances} />
      </div>

      {/* Leave Requests Table */}
      <Card>
        <CardHeader>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <CardTitle className="shrink-0">Leave Requests</CardTitle>
            <div className="flex items-center gap-2 overflow-x-auto">
              <Select
                value={filters.status}
                onValueChange={handleStatusFilter}
              >
                <SelectTrigger className="h-9 w-[120px] shrink-0">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="PENDING">Pending</SelectItem>
                  <SelectItem value="APPROVED">Approved</SelectItem>
                  <SelectItem value="REJECTED">Rejected</SelectItem>
                  <SelectItem value="CANCELLED">Cancelled</SelectItem>
                </SelectContent>
              </Select>

              <Select
                value={filters.type}
                onValueChange={handleTypeFilter}
              >
                <SelectTrigger className="h-9 w-[120px] shrink-0">
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="ANNUAL">Annual</SelectItem>
                  <SelectItem value="SICK">Sick</SelectItem>
                  <SelectItem value="CASUAL">Casual</SelectItem>
                  <SelectItem value="MATERNITY">Maternity</SelectItem>
                  <SelectItem value="PATERNITY">Paternity</SelectItem>
                  <SelectItem value="UNPAID">Unpaid</SelectItem>
                  <SelectItem value="COMPENSATORY">Compensatory</SelectItem>
                </SelectContent>
              </Select>

              <Select
                value={filters.year.toString()}
                onValueChange={handleYearFilter}
              >
                <SelectTrigger className="h-9 w-[100px] shrink-0">
                  <SelectValue placeholder="Year" />
                </SelectTrigger>
                <SelectContent>
                  {years.map((year) => (
                    <SelectItem key={year} value={year.toString()}>
                      {year}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as typeof activeTab)}>
            <TabsList className="mb-4 grid h-auto min-h-9 w-full grid-cols-2 sm:grid-cols-4">
              <TabsTrigger value="pending">
                Pending ({getLeavesByTab('pending').length})
              </TabsTrigger>
              <TabsTrigger value="all">
                All ({leaves.length})
              </TabsTrigger>
              <TabsTrigger value="approved">
                Approved ({getLeavesByTab('approved').length})
              </TabsTrigger>
              <TabsTrigger value="past">
                Past ({getLeavesByTab('past').length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="pending" className="mt-0">
              <LeaveTable
                leaves={getLeavesByTab('pending')}
                onViewLeave={handleViewLeave}
                onRowClick={handleRowClick}
              />
            </TabsContent>

            <TabsContent value="all" className="mt-0">
              <LeaveTable
                leaves={getLeavesByTab('all')}
                onViewLeave={handleViewLeave}
                onRowClick={handleRowClick}
              />
            </TabsContent>

            <TabsContent value="approved" className="mt-0">
              <LeaveTable
                leaves={getLeavesByTab('approved')}
                onViewLeave={handleViewLeave}
                onRowClick={handleRowClick}
              />
            </TabsContent>

            <TabsContent value="past" className="mt-0">
              <LeaveTable
                leaves={getLeavesByTab('past')}
                onViewLeave={handleViewLeave}
                onRowClick={handleRowClick}
              />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Apply/Edit Leave Dialog */}
      <ApplyLeaveDialog
        open={dialogOpen}
        onOpenChange={handleDialogClose}
        approvers={approvers}
        defaultApproverId={defaultApproverId}
        editLeave={editingLeave}
        onSubmit={handleSubmitLeave}
      />
    </div>
  );
}
