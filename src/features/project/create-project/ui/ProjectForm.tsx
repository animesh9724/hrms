/**
 * Feature: Create Project - Project Form Component
 */

'use client';

import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  ProjectStatus,
  PROJECT_STATUS_LABELS,
} from '@/entities/project';
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/shared/ui/field';
import { Input } from '@/shared/ui/input';
import { Textarea } from '@/shared/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui/select';
import { Button } from '@/shared/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/shared/ui/popover';
import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/shared/ui/command';
import { Calendar, Check, ChevronsUpDown } from 'lucide-react';
import type { CreateProjectRequest } from '../model/types';
import { useEmployeeStore } from '@/shared/store/employee-store';
import { EmployeeStatus } from '@/entities/employee';

// Extended schema with additional validation
const projectFormSchema = z.object({
  name: z.string()
    .min(3, 'Project name must be at least 3 characters')
    .max(100, 'Project name must be less than 100 characters'),
  description: z.string()
    .max(500, 'Description must be less than 500 characters')
    .optional(),
  status: z.nativeEnum(ProjectStatus),
  startDate: z.string()
    .min(1, 'Start date is required'),
  deadline: z.string()
    .min(1, 'Deadline is required'),
  budget: z.number()
    .positive('Budget must be positive')
    .optional(),
  department: z.string()
    .min(1, 'Department is required')
    .optional(),
  priority: z.enum(['low', 'medium', 'high', 'critical'])
    .optional(),
  ownerIds: z.array(z.string()).min(1, 'Select at least one project owner'),
  supervisorId: z.string().optional(),
}).refine((data: { startDate?: string; deadline?: string }) => {
  if (data.startDate && data.deadline) {
    return new Date(data.deadline) >= new Date(data.startDate);
  }
  return true;
}, {
  message: 'Deadline must be after start date',
  path: ['deadline'],
});

type ProjectFormData = z.infer<typeof projectFormSchema>;

const FALLBACK_OWNER_CANDIDATES = [
  { id: 'sup-1', name: 'John Smith', email: 'john.smith@company.com' },
  { id: 'sup-2', name: 'Sarah Johnson', email: 'sarah.johnson@company.com' },
  { id: 'sup-3', name: 'Mike Davis', email: 'mike.davis@company.com' },
  { id: 'sup-4', name: 'Lisa Brown', email: 'lisa.brown@company.com' },
];

export interface ProjectFormProps {
  onSubmit: (data: CreateProjectRequest) => Promise<void>;
  onCancel: () => void;
  isLoading: boolean;
}

export function ProjectForm({
  onSubmit,
  onCancel,
  isLoading,
}: ProjectFormProps) {
  const form = useForm<ProjectFormData>({
    resolver: zodResolver(projectFormSchema),
    defaultValues: {
      name: '',
      description: '',
      status: ProjectStatus.ON_TRACK,
      startDate: new Date().toISOString().split('T')[0],
      deadline: '',
      department: '',
      priority: 'medium',
      ownerIds: [],
    },
  });
  const employees = useEmployeeStore((state) => state.employees);
  const department = form.watch('department');
  const ownerCandidates = employees.length > 0
    ? employees
        .filter((employee) => employee.status === EmployeeStatus.ACTIVE)
        .filter((employee) => !department || employee.department === department)
        .map((employee) => ({
          id: employee.id,
          name: `${employee.firstName} ${employee.lastName}`,
          email: employee.email,
        }))
    : FALLBACK_OWNER_CANDIDATES;
  const handleSubmit = form.handleSubmit(async (data) => {
    // Transform budget from string to number if needed
    const projectData: CreateProjectRequest = {
      ...data,
      budget: data.budget ? Number(data.budget) : undefined,
    };
    await onSubmit(projectData);
  });

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <FieldGroup>
        {/* Project Name */}
        <Controller
          name="name"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="project-name">
                Project Name <span className="text-destructive">*</span>
              </FieldLabel>
              <Input
                {...field}
                id="project-name"
                placeholder="Enter project name"
                aria-invalid={fieldState.invalid}
                disabled={isLoading}
              />
              {fieldState.error && (
                <FieldError>{fieldState.error.message}</FieldError>
              )}
            </Field>
          )}
        />

        {/* Description */}
        <Controller
          name="description"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="project-description">
                Description
              </FieldLabel>
              <Textarea
                {...field}
                id="project-description"
                placeholder="Enter project description"
                rows={4}
                className="min-h-24 resize-none"
                aria-invalid={fieldState.invalid}
                disabled={isLoading}
              />
              <FieldDescription>
                Provide a brief overview of the project objectives and scope
              </FieldDescription>
              {fieldState.error && (
                <FieldError>{fieldState.error.message}</FieldError>
              )}
            </Field>
          )}
        />

        {/* Department */}
        <Controller
          name="department"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="project-department">
                Department
              </FieldLabel>
              <Input
                {...field}
                id="project-department"
                placeholder="Enter department"
                aria-invalid={fieldState.invalid}
                disabled={isLoading}
              />
              {fieldState.error && (
                <FieldError>{fieldState.error.message}</FieldError>
              )}
            </Field>
          )}
        />

        {/* Status and Priority Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Status */}
          <Controller
            name="status"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="project-status">
                  Status <span className="text-destructive">*</span>
                </FieldLabel>
                <Select
                  value={field.value}
                  onValueChange={field.onChange}
                  disabled={isLoading}
                >
                  <SelectTrigger id="project-status" aria-invalid={fieldState.invalid}>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(PROJECT_STATUS_LABELS).map(([value, label]) => (
                      <SelectItem key={value} value={value}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {fieldState.error && (
                  <FieldError>{fieldState.error.message}</FieldError>
                )}
              </Field>
            )}
          />

          {/* Priority */}
          <Controller
            name="priority"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="project-priority">
                  Priority
                </FieldLabel>
                <Select
                  value={field.value}
                  onValueChange={field.onChange}
                  disabled={isLoading}
                >
                  <SelectTrigger id="project-priority" aria-invalid={fieldState.invalid}>
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="critical">Critical</SelectItem>
                  </SelectContent>
                </Select>
                {fieldState.error && (
                  <FieldError>{fieldState.error.message}</FieldError>
                )}
              </Field>
            )}
          />
        </div>

        {/* Project Owners */}
        <Controller
          name="ownerIds"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel>
                Project Owners <span className="text-destructive">*</span>
              </FieldLabel>
              <FieldDescription>
                Owners can update the project and add team members. Select one or more.
              </FieldDescription>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    type="button"
                    variant="outline"
                    role="combobox"
                    aria-expanded="true"
                    disabled={isLoading}
                    className="w-full justify-between font-normal"
                  >
                    <span className="truncate">
                      {field.value.length > 0
                        ? `${field.value.length} owner${field.value.length === 1 ? '' : 's'} selected`
                        : 'Select project owners'}
                    </span>
                    <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-[--radix-popover-trigger-width] p-0" align="start">
                  <Command>
                    <CommandInput placeholder="Search employees..." />
                    <CommandList>
                      <CommandEmpty>No eligible employees found.</CommandEmpty>
                      {ownerCandidates.map((owner) => {
                        const checked = field.value.includes(owner.id);
                        return (
                          <CommandItem
                            key={owner.id}
                            value={`${owner.name} ${owner.email}`}
                            onSelect={() => {
                              field.onChange(
                                checked
                                  ? field.value.filter((id) => id !== owner.id)
                                  : [...field.value, owner.id]
                              );
                            }}
                          >
                            <Check className={checked ? 'opacity-100' : 'opacity-0'} />
                            <span className="min-w-0">
                              <span className="block truncate font-medium">{owner.name}</span>
                              <span className="block truncate text-xs text-muted-foreground">{owner.email}</span>
                            </span>
                          </CommandItem>
                        );
                      })}
                    </CommandList>
                  </Command>
                </PopoverContent>
              </Popover>
              {fieldState.error && <FieldError>{fieldState.error.message}</FieldError>}
            </Field>
          )}
        />

        {/* Start Date and Deadline Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Start Date */}
          <Controller
            name="startDate"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="project-start-date">
                  Start Date <span className="text-destructive">*</span>
                </FieldLabel>
                <div className="relative">
                  <Input
                    {...field}
                    id="project-start-date"
                    type="date"
                    aria-invalid={fieldState.invalid}
                    disabled={isLoading}
                  />
                  <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                </div>
                {fieldState.error && (
                  <FieldError>{fieldState.error.message}</FieldError>
                )}
              </Field>
            )}
          />

          {/* Deadline */}
          <Controller
            name="deadline"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="project-deadline">
                  Deadline <span className="text-destructive">*</span>
                </FieldLabel>
                <div className="relative">
                  <Input
                    {...field}
                    id="project-deadline"
                    type="date"
                    aria-invalid={fieldState.invalid}
                    disabled={isLoading}
                  />
                  <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                </div>
                {fieldState.error && (
                  <FieldError>{fieldState.error.message}</FieldError>
                )}
              </Field>
            )}
          />
        </div>

        {/* Budget */}
        <Controller
          name="budget"
          control={form.control}
          render={({ field: { value, onChange, ...field }, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="project-budget">
                Budget
              </FieldLabel>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  $
                </span>
                <Input
                  {...field}
                  id="project-budget"
                  type="number"
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                  value={value || ''}
                  onChange={(e) => onChange(e.target.value ? Number(e.target.value) : undefined)}
                  className="pl-7"
                  aria-invalid={fieldState.invalid}
                  disabled={isLoading}
                />
              </div>
              <FieldDescription>
                Optional: Enter project budget in USD
              </FieldDescription>
              {fieldState.error && (
                <FieldError>{fieldState.error.message}</FieldError>
              )}
            </Field>
          )}
        />
      </FieldGroup>

      {/* Form Actions */}
      <div className="flex items-center justify-end gap-3 pt-4 border-t">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={isLoading}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={isLoading}
        >
          {isLoading ? 'Creating...' : 'Create Project'}
        </Button>
      </div>
    </form>
  );
}
