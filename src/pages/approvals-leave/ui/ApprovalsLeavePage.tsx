/**
 * Page: Approvals Leave Page
 * UI Segment - Presentation component for leave approvals
 */

'use client';

import { Card, CardContent, CardHeader } from '@/shared/ui/card';
import { Button } from '@/shared/ui/button';
import { Badge } from '@/shared/ui/badge';
import { STAT_GRID_CLASS, StatCard } from '@/shared/ui/stat-card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/shared/ui/dialog';
import { CalendarDays, CheckCircle, XCircle, Clock, Check, X, Search, Filter } from 'lucide-react';
import { useApprovalsLeave, MONTHS } from '../model/useApprovalsLeave';

export function ApprovalsLeavePage() {
  const {
    loading,
    activeTab,
    setActiveTab,
    searchQuery,
    setSearchQuery,
    typeFilter,
    setTypeFilter,
    monthFilter,
    setMonthFilter,
    yearFilter,
    setYearFilter,
    selectedLeave,
    setSelectedLeave,
    actionType,
    comment,
    setComment,
    isSubmitting,
    isDateSelected,
    filteredLeaves,
    counts,
    handleActionClick,
    handleConfirmAction,
    resetFilters,
  } = useApprovalsLeave();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="min-w-0">
        <h1 className="flex items-center gap-2 text-2xl font-bold tracking-tight xl:text-3xl">
          <CalendarDays className="h-7 w-7 shrink-0 text-primary xl:h-8 xl:w-8" />
          Leave Approvals
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Review, approve, or reject employee leave requests.
        </p>
      </div>

      {/* Stat Cards */}
      <div className={STAT_GRID_CLASS}>
        <StatCard
          title="Pending Approvals"
          value={counts.pending}
          icon={Clock}
          subtitle="Requires action"
        />
        <StatCard
          title="Approved Leaves"
          value={counts.approved}
          icon={CheckCircle}
          subtitle="Total approved"
        />
        <StatCard
          title="Rejected Requests"
          value={counts.rejected}
          icon={XCircle}
          subtitle="Total rejected"
        />
        <StatCard
          title="Total Applications"
          value={counts.total}
          icon={CalendarDays}
          subtitle="All time requests"
        />
      </div>

      {/* Main Content */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
            {/* Status Filter Chips */}
            <div className="flex items-center gap-2 overflow-x-auto">
              <button
                type="button"
                onClick={() => setActiveTab('pending')}
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                  activeTab === 'pending'
                    ? 'bg-secondary border-primary/40 text-foreground ring-2 ring-ring/20 shadow-xs'
                    : 'bg-background hover:bg-muted text-muted-foreground border-border'
                }`}
              >
                <Clock className="h-3.5 w-3.5 text-foreground" />
                <span>Pending</span>
                <span className="ml-0.5 rounded-full bg-muted px-2 py-0.5 text-[11px] font-bold text-foreground">
                  {counts.pending}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('approved')}
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                  activeTab === 'approved'
                    ? 'bg-secondary border-primary/40 text-foreground ring-2 ring-ring/20 shadow-xs'
                    : 'bg-background hover:bg-muted text-muted-foreground border-border'
                }`}
              >
                <CheckCircle className="h-3.5 w-3.5 text-foreground" />
                <span>Approved</span>
                <span className="ml-0.5 rounded-full bg-muted px-2 py-0.5 text-[11px] font-bold text-foreground">
                  {counts.approved}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('rejected')}
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                  activeTab === 'rejected'
                    ? 'bg-secondary border-primary/40 text-foreground ring-2 ring-ring/20 shadow-xs'
                    : 'bg-background hover:bg-muted text-muted-foreground border-border'
                }`}
              >
                <XCircle className="h-3.5 w-3.5 text-foreground" />
                <span>Rejected</span>
                <span className="ml-0.5 rounded-full bg-muted px-2 py-0.5 text-[11px] font-bold text-foreground">
                  {counts.rejected}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('all')}
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                  activeTab === 'all'
                    ? 'bg-primary border-primary text-primary-foreground shadow-xs'
                    : 'bg-background hover:bg-muted text-muted-foreground border-border'
                }`}
              >
                <Filter className="h-3.5 w-3.5" />
                <span>All Requests</span>
                <span className="ml-0.5 rounded-full bg-primary-foreground/20 px-2 py-0.5 text-[11px] font-bold text-primary-foreground">
                  {counts.total}
                </span>
              </button>
            </div>

            <div className="flex min-w-0 items-center gap-2 overflow-x-auto">
              {/* Search by Person Name / ID */}
              <div className="relative min-w-[180px] flex-1 xl:max-w-xs">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Filter by person name or ID..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-md border border-input bg-background pl-9 pr-3 py-1.5 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>

              {/* Month Filter */}
              <Select value={monthFilter} onValueChange={setMonthFilter}>
                <SelectTrigger className="h-9 w-[110px] shrink-0">
                  <SelectValue placeholder="Month" />
                </SelectTrigger>
                <SelectContent>
                  {MONTHS.map((m) => (
                    <SelectItem key={m.value} value={m.value}>
                      {m.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Year Filter */}
              <Select value={yearFilter} onValueChange={setYearFilter}>
                <SelectTrigger className="h-9 w-[100px] shrink-0">
                  <SelectValue placeholder="Year" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Years</SelectItem>
                  <SelectItem value="2026">2026</SelectItem>
                  <SelectItem value="2025">2025</SelectItem>
                  <SelectItem value="2024">2024</SelectItem>
                </SelectContent>
              </Select>

              {/* Leave Type Filter */}
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="h-9 w-[130px] shrink-0">
                  <SelectValue placeholder="Leave Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="Casual Leave">Casual Leave</SelectItem>
                  <SelectItem value="Sick Leave">Sick Leave</SelectItem>
                  <SelectItem value="Earned Leave">Earned Leave</SelectItem>
                </SelectContent>
              </Select>

              {/* Reset Filters */}
              {(searchQuery || monthFilter !== 'all' || yearFilter !== 'all' || typeFilter !== 'all') && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setSearchQuery('');
                    setMonthFilter('all');
                    setYearFilter('all');
                    setTypeFilter('all');
                  }}
                  className="h-8 text-xs text-muted-foreground hover:text-foreground"
                >
                  Reset Filters
                </Button>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex h-48 items-center justify-center text-sm text-muted-foreground">
              Loading leave requests...
            </div>
          ) : filteredLeaves.length === 0 ? (
            <div className="text-center py-12 bg-muted/20 rounded-lg">
              <CalendarDays className="w-12 h-12 mx-auto text-muted-foreground/50 mb-3" />
              {activeTab !== 'pending' && !isDateSelected ? (
                <>
                  <p className="text-muted-foreground font-medium">Select Month and Year</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Please select both a Month and a Year to view approved or rejected leaves.
                  </p>
                </>
              ) : (
                <>
                  <p className="text-muted-foreground font-medium">No leave requests found</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    There are no leave applications matching your current filter criteria.
                  </p>
                </>
              )}
            </div>
          ) : (
            <div className="overflow-x-auto rounded-lg border">
              <table className="w-full text-sm text-left">
                <thead className="bg-muted/50 text-muted-foreground font-medium border-b">
                  <tr>
                    <th className="py-3 px-4">Employee</th>
                    <th className="py-3 px-4">Type</th>
                    <th className="py-3 px-4">Dates</th>
                    <th className="py-3 px-4">Reason</th>
                    <th className="py-3 px-4">Applied On</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {filteredLeaves.map((leave) => (
                    <tr key={leave.id} className="hover:bg-muted/30 transition-colors">
                      <td className="py-3 px-4">
                        <div className="font-medium text-foreground">{leave.employeeName}</div>
                        <div className="text-xs text-muted-foreground">{leave.employeeId}</div>
                      </td>
                      <td className="py-3 px-4">
                        <Badge variant="outline">{leave.leaveType}</Badge>
                      </td>
                      <td className="py-3 px-4 font-medium whitespace-nowrap">
                        {leave.fromDate} to {leave.toDate}
                      </td>
                      <td className="py-3 px-4 max-w-[200px] truncate text-muted-foreground">
                        {leave.reason}
                      </td>
                      <td className="py-3 px-4 text-muted-foreground whitespace-nowrap">
                        {leave.appliedOn}
                      </td>
                      <td className="py-3 px-4">
                        {leave.status === 'pending' && (
                          <Badge variant="secondary">
                            Pending
                          </Badge>
                        )}
                        {leave.status === 'approved' && (
                          <Badge variant="default">
                            Approved
                          </Badge>
                        )}
                        {leave.status === 'rejected' && (
                          <Badge variant="destructive">
                            Rejected
                          </Badge>
                        )}
                      </td>
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        {leave.status === 'pending' ? (
                          <div className="flex justify-end gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleActionClick(leave, 'approve')}
                            >
                              <Check className="h-4 w-4 mr-1" /> Approve
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => handleActionClick(leave, 'reject')}
                            >
                              <X className="h-4 w-4 mr-1" /> Reject
                            </Button>
                          </div>
                        ) : (
                          <span className="text-xs text-muted-foreground italic">No actions available</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Confirmation Modal */}
      <Dialog open={!!selectedLeave} onOpenChange={(open) => !open && setSelectedLeave(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {actionType === 'approve' ? 'Approve Leave Request' : 'Reject Leave Request'}
            </DialogTitle>
            <DialogDescription>
              {actionType === 'approve'
                ? `Are you sure you want to approve leave for ${selectedLeave?.employeeName}?`
                : `Are you sure you want to reject leave for ${selectedLeave?.employeeName}?`}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-2">
            <div className="text-sm bg-muted/40 p-3 rounded-md space-y-1">
              <div><span className="font-semibold">Type:</span> {selectedLeave?.leaveType}</div>
              <div><span className="font-semibold">Duration:</span> {selectedLeave?.fromDate} to {selectedLeave?.toDate}</div>
              <div><span className="font-semibold">Reason:</span> {selectedLeave?.reason}</div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Comments (Optional)</label>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder={actionType === 'approve' ? 'Add any notes for employee...' : 'State reason for rejection...'}
                className="w-full px-3 py-2 border rounded-md min-h-[80px] bg-background text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setSelectedLeave(null)} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button
              variant={actionType === 'approve' ? 'default' : 'destructive'}
              onClick={handleConfirmAction}
              disabled={isSubmitting}
            >
              {isSubmitting
                ? actionType === 'approve'
                  ? 'Approving...'
                  : 'Rejecting...'
                : actionType === 'approve'
                ? 'Confirm Approval'
                : 'Confirm Rejection'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
