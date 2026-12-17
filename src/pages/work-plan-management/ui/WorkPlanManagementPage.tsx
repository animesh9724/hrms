/**
 * Page: Work Plan Management
 * Supervisor view to manage employee work plans
 */

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  WorkPlanAllocation,
  WorkPlanStatus,
  TimesheetPeriodType,
} from '@/entities/timesheet';
import { WorkPlanCard } from '@/widgets/timesheet/work-plan-card';
import { CreateWorkPlanDialog } from '@/features/timesheet/create-work-plan';
import { Card, CardContent } from '@/shared/ui/card';
import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { Plus, Search, Calendar } from 'lucide-react';
import { format, startOfWeek, endOfWeek } from 'date-fns';

// Mock data
const MOCK_EMPLOYEES = [
  { id: 'EMP-001', name: 'John Doe' },
  { id: 'EMP-002', name: 'Jane Smith' },
  { id: 'EMP-003', name: 'Robert Johnson' },
];

const MOCK_PROJECTS = [
  { id: 'PRJ-001', name: 'HRMS Development' },
  { id: 'PRJ-002', name: 'Mobile App' },
  { id: 'PRJ-003', name: 'Website Redesign' },
  { id: 'PRJ-004', name: 'Infrastructure Upgrade' },
];

const MOCK_WORK_PLANS: WorkPlanAllocation[] = [
  {
    id: 'WP-001',
    employeeId: 'EMP-001',
    employeeName: 'John Doe',
    projectId: 'PRJ-001',
    projectName: 'HRMS Development',
    periodType: TimesheetPeriodType.WEEKLY,
    startDate: format(startOfWeek(new Date()), 'yyyy-MM-dd'),
    endDate: format(endOfWeek(new Date()), 'yyyy-MM-dd'),
    hoursPerWeek: 32,
    status: WorkPlanStatus.ACTIVE,
    createdBy: 'SUP-001',
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-01-01T00:00:00Z',
  },
  {
    id: 'WP-002',
    employeeId: 'EMP-001',
    employeeName: 'John Doe',
    projectId: 'PRJ-002',
    projectName: 'Mobile App',
    periodType: TimesheetPeriodType.WEEKLY,
    startDate: format(startOfWeek(new Date()), 'yyyy-MM-dd'),
    endDate: format(endOfWeek(new Date()), 'yyyy-MM-dd'),
    hoursPerWeek: 8,
    status: WorkPlanStatus.ACTIVE,
    createdBy: 'SUP-001',
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-01-01T00:00:00Z',
  },
  {
    id: 'WP-003',
    employeeId: 'EMP-002',
    employeeName: 'Jane Smith',
    projectId: 'PRJ-003',
    projectName: 'Website Redesign',
    periodType: TimesheetPeriodType.WEEKLY,
    startDate: format(startOfWeek(new Date()), 'yyyy-MM-dd'),
    endDate: format(endOfWeek(new Date()), 'yyyy-MM-dd'),
    daysPerWeek: 5,
    status: WorkPlanStatus.ACTIVE,
    createdBy: 'SUP-001',
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-01-01T00:00:00Z',
  },
];

export function WorkPlanManagementPage() {
  const router = useRouter();
  const [workPlans, setWorkPlans] = useState<WorkPlanAllocation[]>(
    MOCK_WORK_PLANS
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [editingWorkPlan, setEditingWorkPlan] = useState<WorkPlanAllocation | null>(null);

  // Filter work plans
  const filteredWorkPlans = workPlans.filter(
    (wp) =>
      wp.employeeName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      wp.projectName?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Group by employee
  const groupedWorkPlans = filteredWorkPlans.reduce((acc, wp) => {
    if (!acc[wp.employeeId]) {
      acc[wp.employeeId] = {
        employeeName: wp.employeeName || 'Unknown',
        workPlans: [],
      };
    }
    acc[wp.employeeId].workPlans.push(wp);
    return acc;
  }, {} as Record<string, { employeeName: string; workPlans: WorkPlanAllocation[] }>);

  const handleCreateSuccess = (newWorkPlan: WorkPlanAllocation) => {
    if (editingWorkPlan) {
      // Update existing work plan
      setWorkPlans((prev) =>
        prev.map((wp) => (wp.id === newWorkPlan.id ? newWorkPlan : wp))
      );
      setEditingWorkPlan(null);
    } else {
      // Add new work plan
      setWorkPlans((prev) => [...prev, newWorkPlan]);
    }
  };

  const handleEdit = (workPlan: WorkPlanAllocation) => {
    setEditingWorkPlan(workPlan);
    setIsCreateDialogOpen(true);
  };

  const handleDelete = (workPlanId: string) => {
    // TODO: Add confirmation dialog
    setWorkPlans((prev) => prev.filter((wp) => wp.id !== workPlanId));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold">Work Plan Management</h1>
          <p className="text-muted-foreground mt-1">
            Configure employee work allocations across projects
          </p>
        </div>
        <Button onClick={() => router.push('/timesheet/work-plans/create')}>
          <Plus className="h-4 w-4 mr-2" />
          Create Work Plan
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-muted-foreground">Active Work Plans</div>
                <div className="text-2xl font-bold">
                  {workPlans.filter((wp) => wp.status === WorkPlanStatus.ACTIVE).length}
                </div>
              </div>
              <Calendar className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-muted-foreground">Employees</div>
                <div className="text-2xl font-bold">
                  {Object.keys(groupedWorkPlans).length}
                </div>
              </div>
              <Calendar className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-muted-foreground">Total Allocations</div>
                <div className="text-2xl font-bold">{workPlans.length}</div>
              </div>
              <Calendar className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search by employee or project..."
          className="pl-9"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Work Plans Grouped by Employee */}
      <div className="space-y-6">
        {Object.keys(groupedWorkPlans).length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <Calendar className="h-12 w-12 mx-auto mb-3 text-muted-foreground opacity-50" />
              <p className="text-muted-foreground">
                {searchQuery ? 'No work plans found' : 'No work plans created yet'}
              </p>
              {!searchQuery && (
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => router.push('/timesheet/work-plans/create')}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Create Your First Work Plan
                </Button>
              )}
            </CardContent>
          </Card>
        ) : (
          Object.entries(groupedWorkPlans).map(([employeeId, data]) => (
            <div key={employeeId} className="space-y-3">
              <h3 className="text-lg font-semibold">{data.employeeName}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {data.workPlans.map((workPlan) => (
                  <WorkPlanCard
                    key={workPlan.id}
                    workPlan={workPlan}
                    onEdit={() => handleEdit(workPlan)}
                    onDelete={() => handleDelete(workPlan.id)}
                  />
                ))}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Create/Edit Work Plan Dialog */}
      <CreateWorkPlanDialog
        open={isCreateDialogOpen}
        onOpenChange={(open) => {
          setIsCreateDialogOpen(open);
          if (!open) setEditingWorkPlan(null);
        }}
        employees={MOCK_EMPLOYEES}
        projects={MOCK_PROJECTS}
        workPlan={editingWorkPlan}
        onSuccess={handleCreateSuccess}
      />
    </div>
  );
}
