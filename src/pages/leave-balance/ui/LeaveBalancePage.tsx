/**
 * Page: Employee Leave Balances & History
 * UI Segment - Presentation component for viewing leave balances & history
 */

'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/shared/ui/card';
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
  Calendar,
  CalendarDays,
  Clock,
  CheckCircle,
  XCircle,
  Building2,
  Filter,
  Briefcase,
  Mail,
  UserCheck,
} from 'lucide-react';
import { LeaveBalanceOverview } from '@/widgets/leave/leave-balance-overview';
import { LeaveTable } from '@/widgets/leave/leave-table';
import { RoleFilteredEmployeeSelector } from '@/features/employee-select';
import { useLeaveBalancePage } from '../model/useLeaveBalancePage';

export function LeaveBalancePage() {
  const {
    selectedEmployeeId,
    setSelectedEmployeeId,
    selectedYear,
    setSelectedYear,
    activeTab,
    setActiveTab,
    activeRole,
    selectedEmployee,
    balances,
    employeeLeaves,
    stats,
  } = useLeaveBalancePage();

  return (
    <div className="flex flex-col gap-6">
      {/* Page Header */}
      <div className="min-w-0">
        <h1 className="flex items-center gap-2 text-2xl font-bold tracking-tight text-foreground xl:text-3xl">
          <CalendarDays className="h-7 w-7 shrink-0 text-primary xl:h-8 xl:w-8" />
          Employee Leave Balances & History
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          View leave balances, entitlements, and annual leave history for team and department members.
        </p>
      </div>

      {/* Filter Card - Left Aligned: Employee & Period */}
      <Card className="rounded-2xl border bg-card/70 backdrop-blur-sm p-4 shadow-xs max-w-xl">
        <div className="flex flex-col gap-3">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground shrink-0 w-[90px]">
              Employee
            </label>
            <div className="w-full min-w-0 sm:w-[320px]">
              <RoleFilteredEmployeeSelector
                value={selectedEmployeeId}
                onValueChange={setSelectedEmployeeId}
                viewerRole={activeRole}
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground shrink-0 w-[90px]">
              Period
            </label>
            <div className="w-[160px]">
              <Select value={selectedYear.toString()} onValueChange={(val) => setSelectedYear(parseInt(val))}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Period" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2026">2026 Cycle</SelectItem>
                  <SelectItem value="2025">2025 Cycle</SelectItem>
                  <SelectItem value="2024">2024 Cycle</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </Card>

      {/* Selected Employee Info Executive Summary Card */}
      <Card className="group relative overflow-hidden rounded-2xl border bg-card/80 backdrop-blur-sm shadow-xs transition-all duration-300">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary/30 via-primary/10 to-transparent" />
        <CardContent className="pt-6">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 text-primary font-extrabold text-xl shadow-xs ring-1 ring-primary/20">
                {selectedEmployee.name.split(' ').map((n) => n[0]).join('')}
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2.5">
                  <h2 className="text-xl font-bold tracking-tight text-foreground">{selectedEmployee.name}</h2>
                  <Badge variant="outline" className="font-mono text-xs">{selectedEmployee.id}</Badge>
                  <Badge
                    variant="secondary"
                    className={
                      selectedEmployee.availability === 'available'
                        ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/20 font-semibold'
                        : selectedEmployee.availability === 'on-leave'
                        ? 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/20 font-semibold'
                        : 'bg-muted text-muted-foreground'
                    }
                  >
                    {selectedEmployee.availability.toUpperCase()}
                  </Badge>
                </div>
                <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <Briefcase className="h-3.5 w-3.5 text-primary" /> {selectedEmployee.role}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Building2 className="h-3.5 w-3.5 text-muted-foreground" /> Dept: {selectedEmployee.departmentId}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Mail className="h-3.5 w-3.5 text-muted-foreground" /> {selectedEmployee.email}
                  </span>
                  {selectedEmployee.supervisorId && (
                    <span className="flex items-center gap-1.5">
                      <UserCheck className="h-3.5 w-3.5 text-muted-foreground" /> Supervisor: {selectedEmployee.supervisorId}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-muted/40 p-3 text-right border">
              <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">Viewing Cycle</p>
              <p className="text-base font-bold text-primary">{selectedYear} Leave Year</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <div className={STAT_GRID_CLASS}>
        <StatCard title="Total Requests" value={stats.total} subtitle={`Year ${selectedYear}`} icon={Calendar} />
        <StatCard title="Pending" value={stats.pending} subtitle="Awaiting approval" icon={Clock} />
        <StatCard title="Approved" value={stats.approved} subtitle={`Year ${selectedYear}`} icon={CheckCircle} />
        <StatCard title="Rejected / Cancelled" value={stats.rejected} subtitle={`Year ${selectedYear}`} icon={XCircle} />
      </div>

      {/* Leave Balances Overview */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold tracking-tight text-foreground">Leave Balance Overview</h2>
          <Badge variant="outline" className="text-xs text-muted-foreground font-normal">
            Year {selectedYear} Entitlements
          </Badge>
        </div>
        <LeaveBalanceOverview balances={balances} />
      </div>

      {/* Leave Requests Table */}
      <Card className="rounded-2xl border bg-card/80 backdrop-blur-sm shadow-xs">
        <CardHeader className="pb-4">
          <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <CardTitle className="text-lg font-bold">Leave History ({selectedYear})</CardTitle>
              <CardDescription className="text-xs">
                Detailed list of leave applications for {selectedEmployee.name}
              </CardDescription>
            </div>

            {/* Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto">
              <button
                type="button"
                onClick={() => setActiveTab('all')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                  activeTab === 'all'
                    ? 'bg-primary border-primary text-primary-foreground shadow-xs'
                    : 'bg-background text-muted-foreground border-border hover:bg-muted'
                }`}
              >
                <Filter className="h-3.5 w-3.5" />
                <span>All</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('pending')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                  activeTab === 'pending'
                    ? 'bg-secondary border-primary/40 text-foreground ring-2 ring-ring/20'
                    : 'bg-background text-muted-foreground border-border hover:bg-muted'
                }`}
              >
                <Clock className="h-3.5 w-3.5 text-foreground" />
                <span>Pending ({stats.pending})</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('approved')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                  activeTab === 'approved'
                    ? 'bg-secondary border-primary/40 text-foreground ring-2 ring-ring/20'
                    : 'bg-background text-muted-foreground border-border hover:bg-muted'
                }`}
              >
                <CheckCircle className="h-3.5 w-3.5 text-foreground" />
                <span>Approved ({stats.approved})</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('rejected')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                  activeTab === 'rejected'
                    ? 'bg-secondary border-primary/40 text-foreground ring-2 ring-ring/20'
                    : 'bg-background text-muted-foreground border-border hover:bg-muted'
                }`}
              >
                <XCircle className="h-3.5 w-3.5 text-foreground" />
                <span>Rejected ({stats.rejected})</span>
              </button>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          {employeeLeaves.length === 0 ? (
            <div className="text-center py-12 bg-muted/20 rounded-xl border border-dashed">
              <CalendarDays className="w-12 h-12 mx-auto text-muted-foreground/50 mb-3" />
              <p className="text-muted-foreground font-medium text-sm">No leave records found</p>
              <p className="text-xs text-muted-foreground mt-1">
                There are no leave history items recorded for {selectedEmployee.name} in {selectedYear}.
              </p>
            </div>
          ) : (
            <LeaveTable leaves={employeeLeaves} onViewLeave={() => {}} />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
