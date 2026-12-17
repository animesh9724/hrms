/**
 * Page: Employee Leave Mapping
 * UI Segment - Modal dialog to customize leave allocation per employee
 */

'use client';

import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/shared/ui/dialog';
import { Button } from '@/shared/ui/button';
import { Badge } from '@/shared/ui/badge';
import { EmployeeLeavePolicy, EmployeeLeaveTypeMapping } from '@/data/employee-leave-mappings';
import { User, ShieldAlert, Check } from 'lucide-react';

interface ConfigureEmployeeLeaveDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  policy: EmployeeLeavePolicy | null;
  onSave: (updated: EmployeeLeavePolicy) => void;
}

export function ConfigureEmployeeLeaveDialog({
  open,
  onOpenChange,
  policy,
  onSave,
}: ConfigureEmployeeLeaveDialogProps) {
  const [currentPolicy, setCurrentPolicy] = useState<EmployeeLeavePolicy | null>(null);

  useEffect(() => {
    if (policy) {
      setCurrentPolicy(JSON.parse(JSON.stringify(policy)));
    }
  }, [policy, open]);

  if (!currentPolicy) return null;

  const handleToggleLeave = (index: number) => {
    const updated = { ...currentPolicy };
    const target = updated.mappings[index];
    if (target) {
      target.isEnabled = !target.isEnabled;
      if (!target.isEnabled) {
        target.maxDaysQuota = 0;
      } else if (target.maxDaysQuota === 0) {
        target.maxDaysQuota = 12;
      }
    }
    setCurrentPolicy(updated);
  };

  const handleQuotaChange = (index: number, days: number) => {
    const updated = { ...currentPolicy };
    const target = updated.mappings[index];
    if (target) {
      target.maxDaysQuota = days;
      if (days > 0) {
        target.isEnabled = true;
      }
    }
    setCurrentPolicy(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(currentPolicy);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <User className="h-5 w-5 text-primary" />
            <DialogTitle>Configure Employee Leave Entitlements</DialogTitle>
          </div>
          <DialogDescription>
            Customize eligible leave types and yearly quota limits for {currentPolicy.employeeName}.
          </DialogDescription>
        </DialogHeader>

        {/* Employee Summary Bar */}
        <div className="flex items-center justify-between rounded-lg bg-muted/40 p-3 border text-xs">
          <div>
            <p className="font-semibold text-foreground text-sm">{currentPolicy.employeeName}</p>
            <p className="text-muted-foreground">ID: {currentPolicy.employeeId} • Dept: {currentPolicy.departmentId}</p>
          </div>
          <Badge
            variant={
              currentPolicy.employmentType === 'Consultant'
                ? 'outline'
                : currentPolicy.employmentType === 'Intern'
                ? 'secondary'
                : 'default'
            }
            className="font-semibold"
          >
            {currentPolicy.employmentType}
          </Badge>
        </div>

        {currentPolicy.employmentType === 'Consultant' && (
          <div className="flex items-center gap-2 rounded-lg bg-amber-500/10 border border-amber-500/20 p-2.5 text-xs text-amber-700 dark:text-amber-300">
            <ShieldAlert className="h-4 w-4 shrink-0" />
            <span>Consultants & Contractors are typically excluded from Sick and Paid Statutory leaves by policy.</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 py-2">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Eligible Leave Types & Annual Quotas
            </label>

            <div className="rounded-xl border divide-y">
              {currentPolicy.mappings.map((mapping, idx) => (
                <div
                  key={mapping.leaveTypeId}
                  className={`flex items-center justify-between p-3 transition-colors ${
                    mapping.isEnabled ? 'bg-card' : 'bg-muted/20 opacity-60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      id={`chk-${mapping.leaveTypeId}`}
                      checked={mapping.isEnabled}
                      onChange={() => handleToggleLeave(idx)}
                      className="h-4 w-4 rounded border-input text-primary focus:ring-primary"
                    />
                    <div>
                      <label
                        htmlFor={`chk-${mapping.leaveTypeId}`}
                        className="text-sm font-semibold cursor-pointer text-foreground block"
                      >
                        {mapping.leaveTypeName}
                      </label>
                      <span className="text-[11px] text-muted-foreground">
                        {mapping.isEnabled ? 'Eligible for employee' : 'Not assigned / Ineligible'}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">Quota:</span>
                    <input
                      type="number"
                      min="0"
                      disabled={!mapping.isEnabled}
                      value={mapping.maxDaysQuota}
                      onChange={(e) => handleQuotaChange(idx, parseInt(e.target.value) || 0)}
                      className="w-20 h-8 rounded-md border border-input bg-background px-2 text-xs font-bold text-center disabled:opacity-50"
                    />
                    <span className="text-xs text-muted-foreground">days/yr</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <DialogFooter className="pt-2">
            <Button variant="outline" type="button" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" className="gap-1">
              <Check className="h-4 w-4" /> Save Entitlements
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
