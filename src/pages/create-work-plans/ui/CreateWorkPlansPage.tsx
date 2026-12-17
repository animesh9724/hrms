/**
 * Page: Create Work Plans
 * Supervisor creates multiple work plan allocations for an employee
 */

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';
import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui/select';
import { Calendar } from '@/shared/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/shared/ui/popover';
import { FieldGroup, FieldLabel } from '@/shared/ui/field';
import { ArrowLeft, CalendarIcon, Save, Trash2 } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/shared/lib/utils';

// Mock data
const MOCK_EMPLOYEES = [
  { id: 'EMP-001', name: 'John Doe' },
  { id: 'EMP-002', name: 'Jane Smith' },
  { id: 'EMP-003', name: 'Robert Johnson' },
];

const MOCK_PROJECTS = [
  { id: 'PRJ-001', name: 'HRMS Development', isActive: true },
  { id: 'PRJ-002', name: 'Mobile App', isActive: true },
  { id: 'PRJ-003', name: 'Website Redesign', isActive: true },
  { id: 'PRJ-004', name: 'Infrastructure Upgrade', isActive: true },
  { id: 'PRJ-005', name: 'API Development', isActive: true },
];

interface ProjectAllocation {
  projectId: string;
  projectName: string;
  weeklyHours: number;
  biWeeklyHours: number;
  monthlyHours: number;
}

export function CreateWorkPlansPage() {
  const router = useRouter();
  const [selectedEmployee, setSelectedEmployee] = useState<string>('');
  const [startDate, setStartDate] = useState<string>(
    format(new Date(), 'yyyy-MM-dd')
  );
  const [endDate, setEndDate] = useState<string>('');
  const [allocations, setAllocations] = useState<ProjectAllocation[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Initialize allocations when employee is selected
  const handleEmployeeChange = (employeeId: string) => {
    setSelectedEmployee(employeeId);
    // Initialize all active projects with 0 hours
    const initialAllocations = MOCK_PROJECTS.filter((p) => p.isActive).map(
      (project) => ({
        projectId: project.id,
        projectName: project.name,
        weeklyHours: 0,
        biWeeklyHours: 0,
        monthlyHours: 0,
      })
    );
    setAllocations(initialAllocations);
  };

  const updateAllocation = (
    projectId: string,
    field: 'weeklyHours' | 'biWeeklyHours' | 'monthlyHours',
    value: number
  ) => {
    setAllocations((prev) =>
      prev.map((alloc) =>
        alloc.projectId === projectId ? { ...alloc, [field]: value } : alloc
      )
    );
  };

  const removeProject = (projectId: string) => {
    setAllocations((prev) => prev.filter((a) => a.projectId !== projectId));
  };

  const handleSubmit = async () => {
    if (!selectedEmployee || !startDate || !endDate) {
      alert('Please fill in all required fields');
      return;
    }

    // Filter out projects with no allocations
    const activeAllocations = allocations.filter(
      (a) => a.weeklyHours > 0 || a.biWeeklyHours > 0 || a.monthlyHours > 0
    );

    if (activeAllocations.length === 0) {
      alert('Please set at least one project allocation');
      return;
    }

    setIsSubmitting(true);
    try {
      // TODO: API call to create multiple work plans
      console.log('Creating work plans:', {
        employeeId: selectedEmployee,
        startDate,
        endDate,
        allocations: activeAllocations,
      });
      await new Promise((resolve) => setTimeout(resolve, 1000));

      router.push('/timesheet/work-plans');
    } catch (error) {
      console.error('Failed to create work plans:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getTotalHours = (type: 'weekly' | 'biWeekly' | 'monthly') => {
    return allocations.reduce((sum, a) => {
      if (type === 'weekly') return sum + (a.weeklyHours || 0);
      if (type === 'biWeekly') return sum + (a.biWeeklyHours || 0);
      return sum + (a.monthlyHours || 0);
    }, 0);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => router.push('/timesheet/work-plans')}
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <h1 className="text-3xl font-bold">Create Work Plans</h1>
          </div>
          <p className="text-muted-foreground ml-12">
            Set up project allocations for an employee
          </p>
        </div>
        <Button onClick={handleSubmit} disabled={isSubmitting || !selectedEmployee}>
          <Save className="h-4 w-4 mr-2" />
          {isSubmitting ? 'Saving...' : 'Save Work Plans'}
        </Button>
      </div>

      {/* Employee & Period Selection */}
      <Card>
        <CardHeader>
          <CardTitle>Employee & Period</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Employee */}
            <FieldGroup>
              <FieldLabel>Employee *</FieldLabel>
              <Select value={selectedEmployee} onValueChange={handleEmployeeChange}>
                <SelectTrigger>
                  <SelectValue placeholder="Select employee" />
                </SelectTrigger>
                <SelectContent>
                  {MOCK_EMPLOYEES.map((employee) => (
                    <SelectItem key={employee.id} value={employee.id}>
                      {employee.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FieldGroup>

            {/* Start Date */}
            <FieldGroup>
              <FieldLabel>Start Date *</FieldLabel>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      'w-full justify-start text-left font-normal',
                      !startDate && 'text-muted-foreground'
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {startDate ? format(new Date(startDate), 'MMM d, yyyy') : 'Pick date'}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={startDate ? new Date(startDate) : undefined}
                    onSelect={(date) =>
                      setStartDate(date ? format(date, 'yyyy-MM-dd') : '')
                    }
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </FieldGroup>

            {/* End Date */}
            <FieldGroup>
              <FieldLabel>End Date *</FieldLabel>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      'w-full justify-start text-left font-normal',
                      !endDate && 'text-muted-foreground'
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {endDate ? format(new Date(endDate), 'MMM d, yyyy') : 'Pick date'}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={endDate ? new Date(endDate) : undefined}
                    onSelect={(date) =>
                      setEndDate(date ? format(date, 'yyyy-MM-dd') : '')
                    }
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </FieldGroup>
          </div>
        </CardContent>
      </Card>

      {/* Project Allocations Grid */}
      {selectedEmployee && (
        <Card>
          <CardHeader>
            <CardTitle>Project Allocations</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              Set hours per week, bi-weekly, and monthly for each project
            </p>
          </CardHeader>
          <CardContent>
            {allocations.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                No active projects available
              </div>
            ) : (
              <div className="space-y-4">
                {/* Table Header */}
                <div className="grid grid-cols-12 gap-4 pb-2 border-b font-medium text-sm">
                  <div className="col-span-4">Project</div>
                  <div className="col-span-2 text-center">Weekly (hrs)</div>
                  <div className="col-span-2 text-center">Bi-Weekly (hrs)</div>
                  <div className="col-span-2 text-center">Monthly (hrs)</div>
                  <div className="col-span-2 text-center">Actions</div>
                </div>

                {/* Project Rows */}
                {allocations.map((allocation) => (
                  <div
                    key={allocation.projectId}
                    className="grid grid-cols-12 gap-4 items-center py-2"
                  >
                    <div className="col-span-4 font-medium">
                      {allocation.projectName}
                    </div>

                    <div className="col-span-2">
                      <Input
                        type="number"
                        min="0"
                        max="168"
                        step="1"
                        value={allocation.weeklyHours || ''}
                        onChange={(e) =>
                          updateAllocation(
                            allocation.projectId,
                            'weeklyHours',
                            parseFloat(e.target.value) || 0
                          )
                        }
                        placeholder="0"
                        className="text-center"
                      />
                    </div>

                    <div className="col-span-2">
                      <Input
                        type="number"
                        min="0"
                        max="336"
                        step="1"
                        value={allocation.biWeeklyHours || ''}
                        onChange={(e) =>
                          updateAllocation(
                            allocation.projectId,
                            'biWeeklyHours',
                            parseFloat(e.target.value) || 0
                          )
                        }
                        placeholder="0"
                        className="text-center"
                      />
                    </div>

                    <div className="col-span-2">
                      <Input
                        type="number"
                        min="0"
                        max="744"
                        step="1"
                        value={allocation.monthlyHours || ''}
                        onChange={(e) =>
                          updateAllocation(
                            allocation.projectId,
                            'monthlyHours',
                            parseFloat(e.target.value) || 0
                          )
                        }
                        placeholder="0"
                        className="text-center"
                      />
                    </div>

                    <div className="col-span-2 flex justify-center">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeProject(allocation.projectId)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}

                {/* Totals Row */}
                <div className="grid grid-cols-12 gap-4 pt-2 border-t font-bold">
                  <div className="col-span-4">Total Hours</div>
                  <div className="col-span-2 text-center">
                    {getTotalHours('weekly')}h
                  </div>
                  <div className="col-span-2 text-center">
                    {getTotalHours('biWeekly')}h
                  </div>
                  <div className="col-span-2 text-center">
                    {getTotalHours('monthly')}h
                  </div>
                  <div className="col-span-2"></div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
