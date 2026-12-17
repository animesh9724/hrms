/**
 * Page: Organization Policies
 * UI Segment - Dialog for adding/editing leave type configurations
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
import { LeaveType } from '@/types/leaveType';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui/select';

interface LeaveTypeDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialData: LeaveType | null;
  onSave: (data: LeaveType) => void;
}

const COLOR_OPTIONS = [
  '#3B82F6',
  '#10B981',
  '#F59E0B',
  '#EC4899',
  '#8B5CF6',
  '#EF4444',
  '#06B6D4',
  '#6366F1',
];

export function LeaveTypeDialog({
  open,
  onOpenChange,
  initialData,
  onSave,
}: LeaveTypeDialogProps) {
  const [formData, setFormData] = useState<LeaveType>({
    id: '',
    companyId: 'C-101',
    name: '',
    description: '',
    maxDays: 12,
    requiresApproval: true,
    isPaid: true,
    accrualType: 'monthly',
    accrualRate: 1,
    carryOverAllowed: true,
    maxCarryOverDays: 5,
    genderSpecific: 'all',
    probationPeriodDays: 0,
    colorCode: '#3B82F6',
    isActive: true,
  });

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    } else {
      setFormData({
        id: '',
        companyId: 'C-101',
        name: '',
        description: '',
        maxDays: 12,
        requiresApproval: true,
        isPaid: true,
        accrualType: 'monthly',
        accrualRate: 1,
        carryOverAllowed: true,
        maxCarryOverDays: 5,
        genderSpecific: 'all',
        probationPeriodDays: 0,
        colorCode: '#3B82F6',
        isActive: true,
      });
    }
  }, [initialData, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {initialData ? 'Edit Leave Type Policy' : 'Create New Leave Type'}
          </DialogTitle>
          <DialogDescription>
            Configure leave entitlements, accrual rules, and carry-over policy parameters.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 py-2">
          {/* Name & Color */}
          <div className="grid grid-cols-3 gap-3">
            <div className="col-span-2 space-y-1.5">
              <label className="text-xs font-semibold text-foreground">
                Leave Type Name <span className="text-destructive">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Annual Leave, Casual Leave"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full h-9 rounded-md border border-input bg-background px-3 py-1 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-foreground">Color Tag</label>
              <div className="flex items-center gap-1.5 h-9 pt-1">
                {COLOR_OPTIONS.slice(0, 5).map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setFormData({ ...formData, colorCode: color })}
                    style={{ backgroundColor: color }}
                    className={`h-6 w-6 rounded-full transition-transform ${
                      formData.colorCode === color ? 'ring-2 ring-primary ring-offset-1 scale-110' : 'opacity-80 hover:opacity-100'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-foreground">Description</label>
            <input
              type="text"
              placeholder="Brief description of leave policy purpose"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full h-9 rounded-md border border-input bg-background px-3 py-1 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>

          {/* Max Days & Accrual Type */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-foreground">
                Max Days Entitlement (Annual)
              </label>
              <input
                type="number"
                min="0"
                value={formData.maxDays}
                onChange={(e) => setFormData({ ...formData, maxDays: parseInt(e.target.value) || 0 })}
                className="w-full h-9 rounded-md border border-input bg-background px-3 py-1 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-foreground">Accrual Schedule</label>
              <Select
                value={formData.accrualType}
                onValueChange={(val: any) => setFormData({ ...formData, accrualType: val })}
              >
                <SelectTrigger className="h-9">
                  <SelectValue placeholder="Accrual Schedule" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="annual">Lump Sum (Annual)</SelectItem>
                  <SelectItem value="monthly">Monthly Accrual</SelectItem>
                  <SelectItem value="none">None (Statutory/Special)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Carry-over Rules */}
          <div className="grid grid-cols-2 gap-3 rounded-lg border bg-muted/20 p-3">
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="carryOverAllowed"
                checked={formData.carryOverAllowed}
                onChange={(e) => setFormData({ ...formData, carryOverAllowed: e.target.checked })}
                className="h-4 w-4 rounded border-input"
              />
              <label htmlFor="carryOverAllowed" className="text-xs font-semibold cursor-pointer">
                Allow Carry-Forward
              </label>
            </div>

            {formData.carryOverAllowed && (
              <div className="space-y-1">
                <label className="text-[11px] font-medium text-muted-foreground">
                  Max Carry Over Days
                </label>
                <input
                  type="number"
                  min="0"
                  value={formData.maxCarryOverDays || 0}
                  onChange={(e) =>
                    setFormData({ ...formData, maxCarryOverDays: parseInt(e.target.value) || 0 })
                  }
                  className="w-full h-8 rounded-md border border-input bg-background px-2 text-xs"
                />
              </div>
            )}
          </div>

          {/* Paid status & Approval requirement */}
          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-center gap-2 rounded-lg border p-3">
              <input
                type="checkbox"
                id="isPaid"
                checked={formData.isPaid}
                onChange={(e) => setFormData({ ...formData, isPaid: e.target.checked })}
                className="h-4 w-4 rounded border-input"
              />
              <div>
                <label htmlFor="isPaid" className="text-xs font-semibold cursor-pointer block">
                  Paid Leave
                </label>
                <span className="text-[10px] text-muted-foreground">Full salary during leave</span>
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-lg border p-3">
              <input
                type="checkbox"
                id="requiresApproval"
                checked={formData.requiresApproval}
                onChange={(e) => setFormData({ ...formData, requiresApproval: e.target.checked })}
                className="h-4 w-4 rounded border-input"
              />
              <div>
                <label htmlFor="requiresApproval" className="text-xs font-semibold cursor-pointer block">
                  Approval Required
                </label>
                <span className="text-[10px] text-muted-foreground">Supervisor must approve</span>
              </div>
            </div>
          </div>

          {/* Gender Specificity & Probation */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-foreground">Gender Eligibility</label>
              <Select
                value={formData.genderSpecific}
                onValueChange={(val: any) => setFormData({ ...formData, genderSpecific: val })}
              >
                <SelectTrigger className="h-9">
                  <SelectValue placeholder="Gender Eligibility" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Employees</SelectItem>
                  <SelectItem value="female">Female Only</SelectItem>
                  <SelectItem value="male">Male Only</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-foreground">
                Probation Waiting Period (Days)
              </label>
              <input
                type="number"
                min="0"
                value={formData.probationPeriodDays || 0}
                onChange={(e) =>
                  setFormData({ ...formData, probationPeriodDays: parseInt(e.target.value) || 0 })
                }
                className="w-full h-9 rounded-md border border-input bg-background px-3 py-1 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>
          </div>

          {/* Active Status */}
          <div className="flex items-center justify-between rounded-lg border p-3 bg-muted/10">
            <div>
              <p className="text-xs font-semibold">Active Status</p>
              <p className="text-[10px] text-muted-foreground">
                When active, employees & HR can apply or assign this policy
              </p>
            </div>
            <input
              type="checkbox"
              checked={formData.isActive}
              onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
              className="h-5 w-5 rounded border-input"
            />
          </div>

          <DialogFooter className="pt-2">
            <Button variant="outline" type="button" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">
              {initialData ? 'Save Changes' : 'Create Leave Type'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
