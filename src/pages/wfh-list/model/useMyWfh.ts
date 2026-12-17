/**
 * Page: WFH List
 * Custom hook for managing WFH data and state
 */

'use client';

import { useMemo, useState } from 'react';
import { Wfh, WfhBalance, WfhStatus, WfhType, WfhShift, ApproverType } from '@/entities/wfh/model/types';

interface Approver {
  id: string;
  name: string;
  role: string;
  isDefault: boolean;
}

export function useMyWfh() {
  // Mock approvers (Austrian names)
  const approvers: Approver[] = [
    { id: 'MGR-001', name: 'Franz Müller', role: 'Direct Supervisor', isDefault: true },
    { id: 'MGR-002', name: 'Anna Schmidt', role: 'Project Supervisor', isDefault: false },
    { id: 'MGR-003', name: 'Klaus Weber', role: 'Department Head', isDefault: false },
  ];

  const defaultApproverId = approvers.find((a) => a.isDefault)?.id || approvers[0]?.id || 'MGR-001';

  // Mock WFH balance
  const balance: WfhBalance = {
    employeeId: 'EMP-001',
    totalAllowed: 25,
    used: 8,
    pending: 2,
    available: 15,
    year: 2026,
  };

  // Mock WFH requests (Austrian examples)
  const allWfhRequests: Wfh[] = [
    {
      id: 'WFH-2026-001',
      employeeId: 'EMP-001',
      wfhType: WfhType.FULL_DAY,
      startDate: '2026-01-15',
      endDate: '2026-01-15',
      totalDays: 1,
      reason: 'Home internet installation scheduled',
      status: WfhStatus.APPROVED,
      appliedDate: '2026-01-08',
      approvedBy: 'MGR-001',
      approvedDate: '2026-01-09',
      approverType: ApproverType.SUPERVISOR,
      workPlan: 'Continue with API development and code reviews',
      contactNumber: '+43 660 1234567',
      createdAt: '2026-01-08T09:00:00Z',
      updatedAt: '2026-01-09T10:00:00Z',
    } as Wfh,
    {
      id: 'WFH-2026-002',
      employeeId: 'EMP-001',
      wfhType: WfhType.HALF_DAY,
      startDate: '2026-01-20',
      endDate: '2026-01-20',
      shift: WfhShift.SECOND_HALF,
      totalDays: 0.5,
      reason: 'Avoiding rush hour traffic due to Vienna Marathon',
      status: WfhStatus.PENDING,
      appliedDate: '2026-01-09',
      approverId: 'MGR-001',
      approverType: ApproverType.SUPERVISOR,
      workPlan: 'Complete documentation and attend afternoon meetings remotely',
      contactNumber: '+43 660 1234567',
      createdAt: '2026-01-09T14:00:00Z',
      updatedAt: '2026-01-09T14:00:00Z',
    } as Wfh,
    {
      id: 'WFH-2026-003',
      employeeId: 'EMP-001',
      wfhType: WfhType.MULTIPLE_DAYS,
      startDate: '2026-02-10',
      endDate: '2026-02-12',
      totalDays: 3,
      reason: 'Heavy snowfall forecast in Vienna - public transport may be disrupted',
      status: WfhStatus.PENDING,
      appliedDate: '2026-01-09',
      approverId: 'MGR-001',
      approverType: ApproverType.SUPERVISOR,
      workPlan: 'Focus on sprint tasks and participate in daily standups via Teams',
      contactNumber: '+43 660 1234567',
      createdAt: '2026-01-09T15:00:00Z',
      updatedAt: '2026-01-09T15:00:00Z',
    } as Wfh,
    {
      id: 'WFH-2025-015',
      employeeId: 'EMP-001',
      wfhType: WfhType.FULL_DAY,
      startDate: '2025-12-15',
      endDate: '2025-12-15',
      totalDays: 1,
      reason: 'Waiting for furniture delivery',
      status: WfhStatus.APPROVED,
      appliedDate: '2025-12-10',
      approvedBy: 'MGR-001',
      approvedDate: '2025-12-11',
      approverType: ApproverType.SUPERVISOR,
      workPlan: 'Work on year-end reports',
      contactNumber: '+43 660 1234567',
      createdAt: '2025-12-10T09:00:00Z',
      updatedAt: '2025-12-11T10:00:00Z',
    } as Wfh,
    {
      id: 'WFH-2025-012',
      employeeId: 'EMP-001',
      wfhType: WfhType.MULTIPLE_DAYS,
      startDate: '2025-11-18',
      endDate: '2025-11-20',
      totalDays: 3,
      reason: 'Construction noise near office building',
      status: WfhStatus.APPROVED,
      appliedDate: '2025-11-10',
      approvedBy: 'MGR-001',
      approvedDate: '2025-11-11',
      approverType: ApproverType.SUPERVISOR,
      workPlan: 'Deep focus work on database optimization',
      contactNumber: '+43 660 1234567',
      createdAt: '2025-11-10T09:00:00Z',
      updatedAt: '2025-11-11T10:00:00Z',
    } as Wfh,
    {
      id: 'WFH-2025-009',
      employeeId: 'EMP-001',
      wfhType: WfhType.FULL_DAY,
      startDate: '2025-10-05',
      endDate: '2025-10-05',
      totalDays: 1,
      reason: 'Plumber appointment at home',
      status: WfhStatus.APPROVED,
      appliedDate: '2025-09-30',
      approvedBy: 'MGR-001',
      approvedDate: '2025-10-01',
      approverType: ApproverType.SUPERVISOR,
      workPlan: 'Code review and testing',
      contactNumber: '+43 660 1234567',
      createdAt: '2025-09-30T10:00:00Z',
      updatedAt: '2025-10-01T11:00:00Z',
    } as Wfh,
    {
      id: 'WFH-2025-007',
      employeeId: 'EMP-001',
      wfhType: WfhType.HALF_DAY,
      startDate: '2025-08-22',
      endDate: '2025-08-22',
      shift: WfhShift.FIRST_HALF,
      totalDays: 0.5,
      reason: 'Morning doctor appointment',
      status: WfhStatus.APPROVED,
      appliedDate: '2025-08-15',
      approvedBy: 'MGR-001',
      approvedDate: '2025-08-16',
      approverType: ApproverType.SUPERVISOR,
      workPlan: 'Continue with feature development',
      contactNumber: '+43 660 1234567',
      createdAt: '2025-08-15T09:00:00Z',
      updatedAt: '2025-08-16T10:00:00Z',
    } as Wfh,
    {
      id: 'WFH-2025-005',
      employeeId: 'EMP-001',
      wfhType: WfhType.FULL_DAY,
      startDate: '2025-07-10',
      endDate: '2025-07-10',
      totalDays: 1,
      reason: 'Extreme heat warning (40°C) - office AC broken',
      status: WfhStatus.APPROVED,
      appliedDate: '2025-07-09',
      approvedBy: 'MGR-001',
      approvedDate: '2025-07-09',
      approverType: ApproverType.SUPERVISOR,
      workPlan: 'Work on documentation and planning',
      contactNumber: '+43 660 1234567',
      createdAt: '2025-07-09T08:00:00Z',
      updatedAt: '2025-07-09T09:00:00Z',
    } as Wfh,
    {
      id: 'WFH-2025-003',
      employeeId: 'EMP-001',
      wfhType: WfhType.FULL_DAY,
      startDate: '2025-05-20',
      endDate: '2025-05-20',
      totalDays: 1,
      reason: 'Waiting for package delivery',
      status: WfhStatus.REJECTED,
      appliedDate: '2025-05-15',
      approvedBy: 'MGR-001',
      approvedDate: '2025-05-16',
      rejectionReason: 'Important team meeting scheduled - presence required',
      approverType: ApproverType.SUPERVISOR,
      createdAt: '2025-05-15T09:00:00Z',
      updatedAt: '2025-05-16T10:00:00Z',
    } as Wfh,
  ];

  // State for filtering
  const [statusFilter, setStatusFilter] = useState<'all' | WfhStatus>('all');
  const [yearFilter, setYearFilter] = useState<number>(2026);

  // Filtered requests
  const filteredRequests = useMemo(() => {
    return allWfhRequests.filter((wfh) => {
      const wfhYear = new Date(wfh.startDate).getFullYear();
      const matchesYear = wfhYear === yearFilter;
      const matchesStatus =
        statusFilter === 'all' || wfh.status === statusFilter;
      return matchesYear && matchesStatus;
    });
  }, [allWfhRequests, statusFilter, yearFilter]);

  // Pending requests (for 2026)
  const pendingRequests = useMemo(() => {
    return allWfhRequests.filter(
      (wfh) =>
        wfh.status === WfhStatus.PENDING &&
        new Date(wfh.startDate).getFullYear() === 2026
    );
  }, [allWfhRequests]);

  return {
    balance,
    wfhRequests: filteredRequests,
    pendingRequests,
    approvers,
    defaultApproverId,
    statusFilter,
    setStatusFilter,
    yearFilter,
    setYearFilter,
  };
}
