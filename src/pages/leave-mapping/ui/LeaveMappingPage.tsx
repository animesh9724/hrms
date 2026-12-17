/**
 * Page: Employee Leave Mapping
 * UI Segment - Presentation component for HR Leave Assignment & Quota Allocation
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
  Users,
  Search,
  CheckCircle,
  Shield,
  Sliders,
  CalendarDays,
  Layers,
  Sparkles,
  ArrowRight,
  Briefcase,
} from 'lucide-react';
import { useLeaveMapping } from '../model/useLeaveMapping';
import { ConfigureEmployeeLeaveDialog } from './ConfigureEmployeeLeaveDialog';

export function LeaveMappingPage() {
  const {
    filteredPolicies,
    stats,
    searchQuery,
    setSearchQuery,
    employmentTypeFilter,
    setEmploymentTypeFilter,
    departmentFilter,
    setDepartmentFilter,
    selectedPolicy,
    isModalOpen,
    setIsModalOpen,
    handleOpenConfigure,
    handleSavePolicy,
    handleBulkAssignPackage,
  } = useLeaveMapping();

  return (
    <div className="flex flex-col gap-6">
      {/* Executive Header */}
      <div className="flex flex-col gap-3 xl:flex-row xl:items-start xl:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-foreground xl:text-3xl">
              Employee Leave Allocation & Mapping
            </h1>
            <Badge variant="outline" className="gap-1 font-semibold text-xs border-primary/30 text-primary">
              <Shield className="h-3 w-3" /> HR Management
            </Badge>
          </div>
          <p className="text-muted-foreground mt-1 text-sm">
            Assign leave policy packages and customize entitlements per worker type or individual employee.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <Link href="/organization/policies">
            <Button variant="outline" className="gap-1.5 border-primary/30 text-primary hover:bg-primary/5">
              <CalendarDays className="h-4 w-4" />
              <span>Leave Types & Policies</span>
              <ArrowRight className="h-3.5 w-3.5 ml-1" />
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Summary Grid */}
      <div className={STAT_GRID_CLASS}>
        <StatCard
          title="Total Mapped Employees"
          value={stats.totalEmployees}
          subtitle="Organization members"
          icon={Users}
        />
        <StatCard
          title="Full-Time Employees"
          value={stats.fullTimeCount}
          subtitle="Full policy entitlement"
          icon={CheckCircle}
        />
        <StatCard
          title="Consultants / Contractors"
          value={stats.consultantCount}
          subtitle="Special / Casual entitlement"
          icon={Briefcase}
        />
        <StatCard
          title="Interns"
          value={stats.internCount}
          subtitle="Probationary entitlement"
          icon={Layers}
        />
      </div>

      {/* Bulk Package Presets Banner */}
      <Card className="bg-gradient-to-r from-primary/10 via-muted/30 to-background border-primary/20">
        <CardContent className="p-4">
          <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
            <div className="space-y-0.5 min-w-0">
              <p className="text-sm font-bold text-foreground flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-primary" />
                Quick Package Presets
              </p>
              <p className="text-xs text-muted-foreground">
                Apply standard leave policy packages across worker types in one click.
              </p>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleBulkAssignPackage('Full-Time')}
                className="h-8 text-xs font-semibold"
              >
                Apply Full-Time Package (Full Entitlement)
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleBulkAssignPackage('Consultant')}
                className="h-8 text-xs font-semibold border-amber-500/30 text-amber-700 dark:text-amber-300"
              >
                Apply Consultant Package (Casual Only)
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Search & Filter Controls */}
      <Card className="p-4 shadow-xs">
        <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
          <div className="relative min-w-0 flex-1 xl:max-w-md">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search employee by name or ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-9 rounded-md border border-input bg-background pl-9 pr-3 py-1 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto">
            <Select
              value={employmentTypeFilter}
              onValueChange={(val) => setEmploymentTypeFilter(val)}
            >
              <SelectTrigger className="h-9 w-[150px] shrink-0">
                <SelectValue placeholder="Worker Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Worker Types</SelectItem>
                <SelectItem value="Full-Time">Full-Time</SelectItem>
                <SelectItem value="Consultant">Consultant</SelectItem>
                <SelectItem value="Intern">Intern</SelectItem>
              </SelectContent>
            </Select>

            <Select value={departmentFilter} onValueChange={(val) => setDepartmentFilter(val)}>
              <SelectTrigger className="h-9 w-[140px] shrink-0">
                <SelectValue placeholder="Department" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>
                <SelectItem value="D-01">Engineering (D-01)</SelectItem>
                <SelectItem value="D-02">Design (D-02)</SelectItem>
                <SelectItem value="D-03">Product (D-03)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </Card>

      {/* Employee Policy Allocations List / Table */}
      <div className="grid gap-4 lg:grid-cols-2">
        {filteredPolicies.map((pol) => {
          const enabledMappings = pol.mappings.filter((m) => m.isEnabled);
          const disabledMappings = pol.mappings.filter((m) => !m.isEnabled);

          return (
            <Card
              key={pol.employeeId}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border bg-card transition-all hover:shadow-md"
            >
              <div className="p-5 space-y-4">
                {/* Header: Employee Info */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary font-bold text-base shrink-0">
                      {pol.employeeName.split(' ').map((n) => n[0]).join('')}
                    </div>
                    <div>
                      <h2 className="text-base font-bold text-foreground">{pol.employeeName}</h2>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        ID: {pol.employeeId} • Dept: {pol.departmentId}
                      </p>
                    </div>
                  </div>

                  <Badge
                    variant={
                      pol.employmentType === 'Consultant'
                        ? 'outline'
                        : pol.employmentType === 'Intern'
                        ? 'secondary'
                        : 'default'
                    }
                    className="font-semibold text-xs shrink-0"
                  >
                    {pol.employmentType}
                  </Badge>
                </div>

                {/* Assigned Leave Badges & Quotas */}
                <div className="space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Assigned Leave Types & Quotas
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {enabledMappings.map((m) => (
                      <Badge
                        key={m.leaveTypeId}
                        variant="secondary"
                        className="gap-1.5 py-1 px-2.5 text-xs font-semibold bg-primary/10 text-primary border-primary/20"
                      >
                        <span>{m.leaveTypeName}:</span>
                        <span className="font-extrabold">{m.maxDaysQuota}d</span>
                      </Badge>
                    ))}
                    {disabledMappings.map((m) => (
                      <Badge
                        key={m.leaveTypeId}
                        variant="outline"
                        className="py-1 px-2 text-[11px] text-muted-foreground/60 line-through decoration-muted-foreground/40"
                      >
                        {m.leaveTypeName}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Footer */}
              <div className="border-t bg-muted/20 px-5 py-3 flex items-center justify-between rounded-b-2xl">
                <span className="text-xs text-muted-foreground">
                  {enabledMappings.length} leave types enabled
                </span>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleOpenConfigure(pol)}
                  className="h-8 gap-1.5 text-xs font-semibold"
                >
                  <Sliders className="h-3.5 w-3.5" />
                  <span>Configure Entitlements</span>
                </Button>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Configure Modal Dialog */}
      <ConfigureEmployeeLeaveDialog
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        policy={selectedPolicy}
        onSave={handleSavePolicy}
      />
    </div>
  );
}
