/**
 * Feature: Employee Select
 * UI segment - Reusable ShadCN component with type-to-search for selecting role-filtered employees
 */

'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/shared/ui/button';
import { Badge } from '@/shared/ui/badge';
import { Popover, PopoverContent, PopoverTrigger } from '@/shared/ui/popover';
import { User, Search, ChevronsUpDown, Check } from 'lucide-react';
import { cn } from '@/shared/lib/utils';
import {
  useRoleFilteredEmployees,
  UseRoleFilteredEmployeesParams,
} from '../model/useRoleFilteredEmployees';
import { Employee } from '@/data/employees';

export interface RoleFilteredEmployeeSelectorProps extends UseRoleFilteredEmployeesParams {
  value: string;
  onValueChange: (employeeId: string, employee?: Employee) => void;
  className?: string;
  placeholder?: string;
}

export function RoleFilteredEmployeeSelector({
  value,
  onValueChange,
  viewerRole = 'HR',
  supervisorId,
  adminDepartmentId,
  supervisorProjectId,
  currentUserId,
  className,
  placeholder = 'Select Employee...',
}: RoleFilteredEmployeeSelectorProps) {
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const { visibleEmployees } = useRoleFilteredEmployees({
    viewerRole,
    supervisorId,
    adminDepartmentId,
    supervisorProjectId,
    currentUserId,
  });

  // Ensure selected value is valid for current role filter; fallback to first available
  useEffect(() => {
    if (visibleEmployees.length > 0) {
      const exists = visibleEmployees.some((e) => e.id === value);
      if (!exists) {
        const first = visibleEmployees[0]!;
        onValueChange(first.id, first);
      }
    }
  }, [visibleEmployees, value, onValueChange]);

  const selectedEmp = visibleEmployees.find((e) => e.id === value);

  const filteredEmployees = visibleEmployees.filter((emp) => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      emp.name.toLowerCase().includes(q) ||
      emp.id.toLowerCase().includes(q) ||
      emp.role.toLowerCase().includes(q) ||
      emp.departmentId.toLowerCase().includes(q)
    );
  });

  const handleSelect = (empId: string) => {
    const emp = visibleEmployees.find((e) => e.id === empId);
    onValueChange(empId, emp);
    setOpen(false);
    setSearchQuery('');
  };

  return (
    <div className={`relative ${className || ''}`}>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className="w-full justify-between font-normal text-left h-10 px-3 bg-background hover:bg-accent/50 border-input"
          >
            <div className="flex items-center gap-2 truncate">
              <User className="h-4 w-4 text-muted-foreground shrink-0" />
              <span className="truncate text-sm font-medium">
                {selectedEmp ? `${selectedEmp.name} (${selectedEmp.id})` : placeholder}
              </span>
            </div>
            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[320px] p-2" align="start">
          <div className="flex items-center border-b px-2.5 pb-2 mb-2 gap-2">
            <Search className="h-4 w-4 text-muted-foreground shrink-0" />
            <input
              type="text"
              placeholder="Type employee name or ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground text-foreground"
              autoFocus
            />
          </div>
          <div className="max-h-[240px] overflow-y-auto space-y-1">
            {filteredEmployees.length === 0 ? (
              <p className="text-xs text-muted-foreground text-center py-4">No employee found.</p>
            ) : (
              filteredEmployees.map((emp) => (
                <div
                  key={emp.id}
                  onClick={() => handleSelect(emp.id)}
                  className={cn(
                    'flex items-center justify-between p-2 rounded-md cursor-pointer text-sm transition-colors hover:bg-accent hover:text-accent-foreground',
                    emp.id === value && 'bg-accent/60 font-medium'
                  )}
                >
                  <div className="flex flex-col text-left truncate mr-2">
                    <span className="font-medium text-foreground truncate">
                      {emp.name} ({emp.id})
                    </span>
                    <span className="text-xs text-muted-foreground truncate">
                      {emp.role} • Dept: {emp.departmentId}
                    </span>
                  </div>
                  {emp.id === value && (
                    <Check className="h-4 w-4 text-primary shrink-0 ml-auto" />
                  )}
                </div>
              ))
            )}
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
