/**
 * Page: Organization Policies
 * UI Segment - Presentation component for HR Leave Types & Policy Management
 */

'use client';

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/shared/ui/card';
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
  CalendarDays,
  Plus,
  Search,
  CheckCircle,
  XCircle,
  Clock,
  Shield,
  Edit,
  Power,
  Users,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { useOrganizationPolicies } from '../model/useOrganizationPolicies';
import { LeaveTypeDialog } from './LeaveTypeDialog';

export function OrganizationPoliciesPage() {
  const {
    filteredLeaveTypes,
    stats,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    accrualFilter,
    setAccrualFilter,
    isDialogOpen,
    setIsDialogOpen,
    editingType,
    handleOpenAdd,
    handleOpenEdit,
    handleToggleActive,
    handleSaveLeaveType,
  } = useOrganizationPolicies();

  return (
    <div className="flex flex-col gap-6">
      {/* Executive Page Header */}
      <div className="flex flex-col gap-3 xl:flex-row xl:items-start xl:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-foreground xl:text-3xl">
              Leave Types & Policy Configuration
            </h1>
            <Badge variant="outline" className="gap-1 font-semibold text-xs border-primary/30 text-primary">
              <Shield className="h-3 w-3" /> HR Management
            </Badge>
          </div>
          <p className="text-muted-foreground mt-1 text-sm">
            Configure statutory leave types, annual entitlements, carry-over caps, and accrual policies.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <Link href="/leave/mapping">
            <Button variant="outline" className="gap-1.5 border-primary/30 text-primary hover:bg-primary/5">
              <Users className="h-4 w-4" />
              <span>Employee Leave Allocation</span>
              <ArrowRight className="h-3.5 w-3.5 ml-1" />
            </Button>
          </Link>

          <Button onClick={handleOpenAdd} className="gap-1.5 shadow-xs">
            <Plus className="h-4 w-4" />
            Add Leave Type
          </Button>
        </div>
      </div>

      {/* Stats Summary Row */}
      <div className={STAT_GRID_CLASS}>
        <StatCard
          title="Total Leave Types"
          value={stats.total}
          subtitle="Configured policy rules"
          icon={CalendarDays}
        />
        <StatCard
          title="Active Policies"
          value={stats.active}
          subtitle="Available for allocation"
          icon={CheckCircle}
        />
        <StatCard
          title="Paid Leave Types"
          value={stats.paid}
          subtitle="Full salary coverage"
          icon={Sparkles}
        />
        <StatCard
          title="Carry-Over Policies"
          value={stats.carryOver}
          subtitle="Unused days carried forward"
          icon={Clock}
        />
      </div>

      {/* Search & Filter Bar */}
      <Card className="p-4 shadow-xs">
        <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
          <div className="relative min-w-0 flex-1 xl:max-w-md">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search leave policy by name or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-9 rounded-md border border-input bg-background pl-9 pr-3 py-1 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto">
            <Select value={statusFilter} onValueChange={(val: any) => setStatusFilter(val)}>
              <SelectTrigger className="h-9 w-[130px] shrink-0">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active Only</SelectItem>
                <SelectItem value="inactive">Inactive Only</SelectItem>
              </SelectContent>
            </Select>

            <Select value={accrualFilter} onValueChange={(val) => setAccrualFilter(val)}>
              <SelectTrigger className="h-9 w-[140px] shrink-0">
                <SelectValue placeholder="Accrual" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Accruals</SelectItem>
                <SelectItem value="monthly">Monthly Accrual</SelectItem>
                <SelectItem value="annual">Lump Sum (Annual)</SelectItem>
                <SelectItem value="none">None (Special)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </Card>

      {/* Leave Types Policy Grid */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filteredLeaveTypes.map((lt) => (
          <Card
            key={lt.id}
            className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border transition-all duration-300 hover:shadow-md ${
              !lt.isActive ? 'opacity-65 bg-muted/20' : 'bg-card'
            }`}
          >
            {/* Top Color Accent Line */}
            <div
              className="h-1.5 w-full"
              style={{ backgroundColor: lt.colorCode || '#3B82F6' }}
            />

            <div className="p-5 space-y-4">
              {/* Card Title & Status Badge */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div
                    className="h-4 w-4 rounded-full shrink-0 ring-2 ring-background"
                    style={{ backgroundColor: lt.colorCode || '#3B82F6' }}
                  />
                  <div>
                    <CardTitle className="text-base font-bold text-foreground">
                      {lt.name}
                    </CardTitle>
                    <p className="text-xs text-muted-foreground mt-0.5 leading-snug line-clamp-2">
                      {lt.description || 'No detailed description provided.'}
                    </p>
                  </div>
                </div>

                <Badge
                  variant={lt.isActive ? 'default' : 'secondary'}
                  className="text-[10px] font-semibold shrink-0 uppercase"
                >
                  {lt.isActive ? 'Active' : 'Inactive'}
                </Badge>
              </div>

              {/* Primary Entitlement Metric */}
              <div className="flex items-baseline justify-between border-t border-b py-3">
                <div>
                  <span className="text-3xl font-extrabold text-foreground">
                    {lt.maxDays}
                  </span>
                  <span className="text-xs text-muted-foreground font-medium ml-1">
                    days / year
                  </span>
                </div>

                <div className="flex flex-col items-end gap-1">
                  <Badge variant={lt.isPaid ? 'secondary' : 'outline'} className="text-[11px]">
                    {lt.isPaid ? 'Paid Leave' : 'Unpaid Leave'}
                  </Badge>
                  <span className="text-[10px] text-muted-foreground capitalize">
                    Accrual: {lt.accrualType}
                  </span>
                </div>
              </div>

              {/* Key Policy Parameters */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="rounded-lg bg-muted/40 p-2 border space-y-0.5">
                  <span className="text-[10px] text-muted-foreground uppercase font-semibold">
                    Carry Forward
                  </span>
                  <p className="font-semibold text-foreground">
                    {lt.carryOverAllowed ? `Up to ${lt.maxCarryOverDays || 0}d` : 'Not Allowed'}
                  </p>
                </div>

                <div className="rounded-lg bg-muted/40 p-2 border space-y-0.5">
                  <span className="text-[10px] text-muted-foreground uppercase font-semibold">
                    Gender Eligibility
                  </span>
                  <p className="font-semibold text-foreground capitalize">
                    {lt.genderSpecific || 'all'}
                  </p>
                </div>

                <div className="rounded-lg bg-muted/40 p-2 border space-y-0.5">
                  <span className="text-[10px] text-muted-foreground uppercase font-semibold">
                    Approval Required
                  </span>
                  <p className="font-semibold text-foreground">
                    {lt.requiresApproval ? 'Yes (Supervisor)' : 'No Approval'}
                  </p>
                </div>

                <div className="rounded-lg bg-muted/40 p-2 border space-y-0.5">
                  <span className="text-[10px] text-muted-foreground uppercase font-semibold">
                    Probation Period
                  </span>
                  <p className="font-semibold text-foreground">
                    {lt.probationPeriodDays ? `${lt.probationPeriodDays} days` : 'Immediate'}
                  </p>
                </div>
              </div>
            </div>

            {/* Card Action Footer */}
            <div className="border-t bg-muted/20 px-5 py-3 flex items-center justify-between rounded-b-2xl">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleToggleActive(lt.id)}
                className={`h-8 gap-1.5 text-xs ${
                  lt.isActive ? 'text-destructive hover:bg-destructive/10' : 'text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/30'
                }`}
              >
                <Power className="h-3.5 w-3.5" />
                <span>{lt.isActive ? 'Deactivate' : 'Activate'}</span>
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={() => handleOpenEdit(lt)}
                className="h-8 gap-1.5 text-xs"
              >
                <Edit className="h-3.5 w-3.5" />
                <span>Edit Policy</span>
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Edit/Create Modal Dialog */}
      <LeaveTypeDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        initialData={editingType}
        onSave={handleSaveLeaveType}
      />
    </div>
  );
}
