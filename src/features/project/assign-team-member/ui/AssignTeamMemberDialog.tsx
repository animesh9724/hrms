/**
 * Feature: Assign Team Member - Employee Selection Dialog
 */

'use client';

import { useState, useMemo } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/shared/ui/dialog';
import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { Label } from '@/shared/ui/label';
import { Avatar } from '@/shared/ui/avatar';
import { Badge } from '@/shared/ui/badge';
import { ScrollArea } from '@/shared/ui/scroll-area';
import { Skeleton } from '@/shared/ui/skeleton';
import { Search, UserPlus, Briefcase, Mail } from 'lucide-react';
import type { EmployeeListItem } from '../model/types';

export interface AssignTeamMemberDialogProps {
  isOpen: boolean;
  onClose: () => void;
  employees: EmployeeListItem[];
  isLoadingEmployees: boolean;
  onAssign: (employeeId: string, role: string) => Promise<void>;
  isAssigning: boolean;
}

export function AssignTeamMemberDialog({
  isOpen,
  onClose,
  employees,
  isLoadingEmployees,
  onAssign,
  isAssigning,
}: AssignTeamMemberDialogProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEmployee, setSelectedEmployee] = useState<EmployeeListItem | null>(null);
  const [role, setRole] = useState('');
  const [step, setStep] = useState<'select' | 'assign'>('select');

  // Filter employees based on search query
  const filteredEmployees = useMemo(() => {
    if (!searchQuery.trim()) return employees;

    const query = searchQuery.toLowerCase();
    return employees.filter(
      (emp) =>
        emp.name.toLowerCase().includes(query) ||
        emp.email.toLowerCase().includes(query) ||
        emp.position.toLowerCase().includes(query) ||
        emp.department.toLowerCase().includes(query)
    );
  }, [employees, searchQuery]);

  const handleEmployeeSelect = (employee: EmployeeListItem) => {
    setSelectedEmployee(employee);
    setRole(employee.position); // Pre-fill role with current position
    setStep('assign');
  };

  const handleBack = () => {
    setStep('select');
    setSelectedEmployee(null);
    setRole('');
  };

  const handleAssign = async () => {
    if (!selectedEmployee || !role.trim()) return;

    try {
      await onAssign(selectedEmployee.id, role.trim());
      handleClose();
    } catch (error) {
      // Error handled by parent
    }
  };

  const handleClose = () => {
    setSearchQuery('');
    setSelectedEmployee(null);
    setRole('');
    setStep('select');
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[85vh]">
        <DialogHeader>
          <DialogTitle>
            {step === 'select' ? 'Select Team Member' : 'Assign Role'}
          </DialogTitle>
          <DialogDescription>
            {step === 'select'
              ? 'Search and select an employee to add to the project team'
              : `Assign a role for ${selectedEmployee?.name} in this project`}
          </DialogDescription>
        </DialogHeader>

        {step === 'select' ? (
          <>
            {/* Search Input */}
            <div className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name, email, position, or department..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Employee List */}
              <ScrollArea className="h-[400px] pr-4">
                {isLoadingEmployees ? (
                  <div className="space-y-3">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="flex items-center gap-3 p-3">
                        <Skeleton className="h-12 w-12 rounded-full" />
                        <div className="flex-1 space-y-2">
                          <Skeleton className="h-4 w-40" />
                          <Skeleton className="h-3 w-60" />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : filteredEmployees.length === 0 ? (
                  <div className="text-center py-12">
                    <UserPlus className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
                    <p className="text-muted-foreground">
                      {searchQuery ? 'No employees found matching your search' : 'No employees available'}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {filteredEmployees.map((employee) => (
                      <button
                        key={employee.id}
                        onClick={() => handleEmployeeSelect(employee)}
                        disabled={employee.isAssigned}
                        className="w-full flex items-center gap-3 p-3 rounded-lg border bg-card hover:bg-accent transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-left"
                      >
                        <Avatar className="h-12 w-12">
                          <div className="h-full w-full flex items-center justify-center bg-primary/10 text-primary font-semibold">
                            {employee.name
                              .split(' ')
                              .map((n) => n[0])
                              .join('')
                              .toUpperCase()}
                          </div>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="font-medium truncate">{employee.name}</p>
                            {employee.isAssigned && (
                              <Badge variant="secondary" className="text-xs">
                                Assigned
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-3 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Briefcase className="h-3 w-3" />
                              {employee.position}
                            </span>
                            <span>•</span>
                            <span>{employee.department}</span>
                          </div>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                            <Mail className="h-3 w-3" />
                            {employee.email}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </ScrollArea>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={handleClose}>
                Cancel
              </Button>
            </DialogFooter>
          </>
        ) : (
          <>
            {/* Role Assignment Form */}
            <div className="space-y-4 py-4">
              {/* Selected Employee Info */}
              <div className="flex items-center gap-3 p-4 rounded-lg border bg-muted/50">
                <Avatar className="h-12 w-12">
                  <div className="h-full w-full flex items-center justify-center bg-primary/10 text-primary font-semibold">
                    {selectedEmployee?.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')
                      .toUpperCase()}
                  </div>
                </Avatar>
                <div>
                  <p className="font-medium">{selectedEmployee?.name}</p>
                  <p className="text-sm text-muted-foreground">{selectedEmployee?.position}</p>
                </div>
              </div>

              {/* Role Input */}
              <div className="space-y-2">
                <Label htmlFor="team-role">
                  Role in Project <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="team-role"
                  placeholder="e.g., Frontend Developer, Project Lead, QA Engineer"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  disabled={isAssigning}
                />
                <p className="text-xs text-muted-foreground">
                  Specify the role or responsibility for this team member in the project
                </p>
              </div>
            </div>

            <DialogFooter>
              <Button variant="outline" onClick={handleBack} disabled={isAssigning}>
                Back
              </Button>
              <Button
                onClick={handleAssign}
                disabled={!role.trim() || isAssigning}
              >
                {isAssigning ? 'Adding...' : 'Add to Team'}
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
