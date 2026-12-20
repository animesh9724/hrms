/**
 * Page: Employee List
 * Main page component for browsing all employees
 */

'use client';

import Link from 'next/link';
import {
  Users,
  UserCheck,
  Home,
  CalendarOff,
  Search,
  Plus,
  ArrowUpDown,
  RefreshCw,
  Mail,
  Phone,
  Building2,
  Briefcase,
  Clock,
} from 'lucide-react';
import type { Employee } from '@/data/employees';
import { Button } from '@/shared/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';
import { StatCard, STAT_GRID_CLASS } from '@/shared/ui/stat-card';
import { Badge } from '@/shared/ui/badge';
import { Avatar, AvatarFallback } from '@/shared/ui/avatar';
import { Input } from '@/shared/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/shared/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/shared/ui/dialog';
import { cn } from '@/shared/lib/utils';
import { useEmployeeList } from '../model/useEmployeeList';
import {
  EmployeeListStoreProvider,
  type SortField,
} from '../model/store';
import {
  AVAILABILITY_LABELS,
  getDepartmentName,
  getDesignationName,
  getEmployeeInitials,
  getProjectName,
} from '../model/lookups';

const AVAILABILITY_VARIANTS: Record<
  Employee['availability'],
  'default' | 'secondary' | 'outline' | 'destructive'
> = {
  available: 'default',
  wfh: 'secondary',
  'on-leave': 'outline',
  unavailable: 'destructive',
};

function formatDate(dateString?: string): string {
  if (!dateString) return '—';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function EmployeeListPage() {
  return (
    <EmployeeListStoreProvider>
      <EmployeeListContent />
    </EmployeeListStoreProvider>
  );
}

function EmployeeListContent() {
  const {
    employees,
    totalCount,
    stats,
    filters,
    setFilters,
    resetFilters,
    isLoading,
    isFetching,
    error,
    refetch,
    selectedEmployee,
    isDetailOpen,
    openEmployeeDetail,
    closeEmployeeDetail,
    departmentOptions,
    employmentTypeOptions,
  } = useEmployeeList();

  const hasActiveFilters =
    filters.searchQuery !== '' ||
    filters.departmentId !== 'all' ||
    filters.availability !== 'all' ||
    filters.employmentType !== 'all';

  const toggleSort = (field: SortField) => {
    if (filters.sortBy === field) {
      setFilters({
        sortDirection: filters.sortDirection === 'asc' ? 'desc' : 'asc',
      });
    } else {
      setFilters({ sortBy: field, sortDirection: 'asc' });
    }
  };

  const renderSortHeader = (field: SortField, label: string) => {
    const isActive = filters.sortBy === field;
    return (
      <button
        type="button"
        onClick={() => toggleSort(field)}
        className={cn(
          'inline-flex items-center gap-1 font-medium transition-colors hover:text-foreground',
          isActive ? 'text-foreground' : 'text-muted-foreground'
        )}
      >
        {label}
        <ArrowUpDown
          className={cn(
            'h-3.5 w-3.5',
            isActive ? 'opacity-100' : 'opacity-40'
          )}
        />
      </button>
    );
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-bold tracking-tight xl:text-3xl">
            Employees
          </h1>
          <p className="text-sm text-muted-foreground">
            {totalCount} people across {departmentOptions.length} departments
          </p>
        </div>
        <Button asChild className="shrink-0 self-start sm:self-auto">
          <Link href="/employees/add">
            <Plus className="mr-2 h-4 w-4" />
            Add Employee
          </Link>
        </Button>
      </div>

      {/* Stats Cards */}
      <div className={STAT_GRID_CLASS}>
        <StatCard
          title="Total Employees"
          value={stats.total}
          subtitle="Across all departments"
          icon={Users}
        />
        <StatCard
          title="Available"
          value={stats.available}
          subtitle="Ready for assignment"
          icon={UserCheck}
        />
        <StatCard
          title="Working from Home"
          value={stats.wfh}
          subtitle="Remote today"
          icon={Home}
        />
        <StatCard
          title="On Leave"
          value={stats.onLeave}
          subtitle={`${stats.unavailable} unavailable`}
          icon={CalendarOff}
        />
      </div>

      {/* Employee Table */}
      <Card>
        <CardHeader>
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <CardTitle className="shrink-0">Directory</CardTitle>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <div className="relative">
                <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={filters.searchQuery}
                  onChange={(e) =>
                    setFilters({ searchQuery: e.target.value })
                  }
                  placeholder="Search name, email, role…"
                  className="h-9 w-full pl-8 sm:w-64"
                />
              </div>
              <Select
                value={filters.departmentId}
                onValueChange={(value) =>
                  setFilters({ departmentId: value })
                }
              >
                <SelectTrigger className="h-9 w-full sm:w-40">
                  <SelectValue placeholder="Department" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Departments</SelectItem>
                  {departmentOptions.map((dept) => (
                    <SelectItem key={dept.id} value={dept.id}>
                      {dept.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select
                value={filters.availability}
                onValueChange={(value) =>
                  setFilters({
                    availability: value as typeof filters.availability,
                  })
                }
              >
                <SelectTrigger className="h-9 w-full sm:w-36">
                  <SelectValue placeholder="Availability" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="available">Available</SelectItem>
                  <SelectItem value="wfh">WFH</SelectItem>
                  <SelectItem value="on-leave">On Leave</SelectItem>
                  <SelectItem value="unavailable">Unavailable</SelectItem>
                </SelectContent>
              </Select>
              <Select
                value={filters.employmentType}
                onValueChange={(value) =>
                  setFilters({ employmentType: value })
                }
              >
                <SelectTrigger className="h-9 w-full sm:w-36">
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  {employmentTypeOptions.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button
                variant="outline"
                size="sm"
                className="h-9"
                onClick={() => refetch()}
                disabled={isFetching}
              >
                <RefreshCw
                  className={cn('mr-1.5 h-3.5 w-3.5', isFetching && 'animate-spin')}
                />
                {isFetching ? 'Refreshing…' : 'Refresh'}
              </Button>
              {hasActiveFilters && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-9"
                  onClick={resetFilters}
                >
                  Reset
                </Button>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{renderSortHeader('name', 'Employee')}</TableHead>
                <TableHead>{renderSortHeader('role', 'Role')}</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Project</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>{renderSortHeader('joiningDate', 'Joined')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell
                    colSpan={7}
                    className="py-10 text-center text-muted-foreground"
                  >
                    Loading employees…
                  </TableCell>
                </TableRow>
              ) : error ? (
                <TableRow>
                  <TableCell
                    colSpan={7}
                    className="py-10 text-center text-destructive"
                  >
                    Failed to load employees: {error}
                  </TableCell>
                </TableRow>
              ) : employees.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={7}
                    className="py-10 text-center text-muted-foreground"
                  >
                    No employees match the current filters.
                  </TableCell>
                </TableRow>
              ) : (
                employees.map((emp) => (
                  <TableRow
                    key={emp.id}
                    className="cursor-pointer"
                    onClick={() => openEmployeeDetail(emp.id)}
                  >
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-9 w-9">
                          <AvatarFallback className="text-xs">
                            {getEmployeeInitials(emp.name)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                          <div className="truncate font-medium">
                            {emp.name}
                          </div>
                          <div className="truncate text-xs text-muted-foreground">
                            {emp.email}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">{emp.role}</div>
                      <div className="text-xs text-muted-foreground">
                        {getDesignationName(emp.departmentId, emp.designationId)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5">
                        <Building2 className="h-3.5 w-3.5 text-muted-foreground" />
                        {getDepartmentName(emp.departmentId)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex max-w-48 items-center gap-1.5">
                        <Briefcase className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                        <span className="truncate">
                          {getProjectName(emp.currentProject)}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>{emp.employmentType ?? '—'}</TableCell>
                    <TableCell>
                      <Badge variant={AVAILABILITY_VARIANTS[emp.availability]}>
                        {AVAILABILITY_LABELS[emp.availability]}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {formatDate(emp.joiningDate)}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
          <div className="mt-4 text-xs text-muted-foreground">
            Showing {employees.length} of {totalCount} employees
          </div>
        </CardContent>
      </Card>

      {/* Employee Detail Dialog */}
      <Dialog
        open={isDetailOpen}
        onOpenChange={(open) => {
          if (!open) closeEmployeeDetail();
        }}
      >
        <DialogContent>
          {selectedEmployee && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback>
                      {getEmployeeInitials(selectedEmployee.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <DialogTitle>{selectedEmployee.name}</DialogTitle>
                    <DialogDescription>
                      {selectedEmployee.role} · {selectedEmployee.id}
                    </DialogDescription>
                  </div>
                </div>
              </DialogHeader>
              <div className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span className="truncate">{selectedEmployee.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span>{selectedEmployee.phone ?? '—'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-muted-foreground" />
                  <span>
                    {getDepartmentName(selectedEmployee.departmentId)}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Briefcase className="h-4 w-4 text-muted-foreground" />
                  <span className="truncate">
                    {getProjectName(selectedEmployee.currentProject)}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span>
                    Joined {formatDate(selectedEmployee.joiningDate)}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge
                    variant={
                      AVAILABILITY_VARIANTS[selectedEmployee.availability]
                    }
                  >
                    {AVAILABILITY_LABELS[selectedEmployee.availability]}
                  </Badge>
                  <span className="text-muted-foreground">
                    {selectedEmployee.employmentType}
                  </span>
                </div>
                {selectedEmployee.address && (
                  <div className="flex items-center gap-2 sm:col-span-2">
                    <Building2 className="h-4 w-4 text-muted-foreground" />
                    <span>{selectedEmployee.address}</span>
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
