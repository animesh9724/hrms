/**
 * Page: Leave List (My Leave)
 * Model layer - Custom hook for leave data
 */

'use client';

import { Leave, LeaveBalanceByType, LeaveStatus, LeaveType, DayType, ApproverType } from '@/entities/leave/model/types';
import { useState, useMemo } from 'react';

export interface Approver {
  id: string;
  name: string;
  role: string;
  isDefault: boolean;
  isAvailable: boolean;
}

export interface LeaveFilters {
  status: LeaveStatus | 'all';
  type: LeaveType | 'all';
  year: number;
}

export function useMyLeave() {
  const [filters, setFilters] = useState<LeaveFilters>({
    status: 'all',
    type: 'all',
    year: new Date().getFullYear(),
  });

  // Mock leave balances (Austrian system)
  const balances: LeaveBalanceByType[] = [
    {
      leaveType: LeaveType.ANNUAL,
      total: 25,
      newAllocation: 20,
      carryForward: 5,
      used: 12,
      pending: 3,
      lapsed: 0,
      encashed: 0,
      available: 10,
      expiryDate: 'March 31, 2026',
      maxCarryForward: 5,
    },
    {
      leaveType: LeaveType.SICK,
      total: 999, // Unlimited represented as high number
      newAllocation: 999,
      carryForward: 0,
      used: 2,
      pending: 0,
      lapsed: 0,
      encashed: 0,
      available: 997,
    },
    {
      leaveType: LeaveType.CASUAL,
      total: 5,
      newAllocation: 5,
      carryForward: 0,
      used: 2,
      pending: 1,
      lapsed: 0,
      encashed: 0,
      available: 2,
    },
    {
      leaveType: LeaveType.MATERNITY,
      total: 112, // 16 weeks
      newAllocation: 112,
      carryForward: 0,
      used: 0,
      pending: 0,
      lapsed: 0,
      encashed: 0,
      available: 112,
    },
    {
      leaveType: LeaveType.PATERNITY,
      total: 31,
      newAllocation: 31,
      carryForward: 0,
      used: 0,
      pending: 0,
      lapsed: 0,
      encashed: 0,
      available: 31,
    },
    {
      leaveType: LeaveType.COMPENSATORY,
      total: 8,
      newAllocation: 6,
      carryForward: 2,
      used: 3,
      pending: 0,
      lapsed: 0,
      encashed: 0,
      available: 5,
      expiryDate: 'June 30, 2026',
    },
  ];

  // Mock approvers list
  const approvers: Approver[] = [
    {
      id: 'MGR-001',
      name: 'Sarah Schmidt',
      role: 'Direct Supervisor',
      isDefault: true,
      isAvailable: true,
    },
    {
      id: 'MGR-002',
      name: 'Michael Wagner',
      role: 'Department Head',
      isDefault: false,
      isAvailable: true,
    },
    {
      id: 'MGR-003',
      name: 'Anna Mueller',
      role: 'HR Manager',
      isDefault: false,
      isAvailable: true,
    },
    {
      id: 'MGR-004',
      name: 'Thomas Fischer',
      role: 'Project Manager',
      isDefault: false,
      isAvailable: false, // On vacation
    },
  ];

  const defaultApproverId = approvers.find((a) => a.isDefault)?.id || approvers[0]?.id || 'MGR-001';

  // Mock leave requests (Austrian examples)
  const allLeaves: Leave[] = [
    {
      id: 'L-2024-001',
      employeeId: 'EMP-001',
      leaveType: LeaveType.ANNUAL,
      startDate: '2024-01-15',
      endDate: '2024-01-19',
      totalDays: 5,
      dayType: DayType.FULL_DAY,
      reason: 'Skiing vacation in Tirol',
      status: LeaveStatus.APPROVED,
      appliedDate: '2023-12-20',
      approvedBy: 'MGR-001',
      approvedDate: '2023-12-21',
      approverType: ApproverType.SUPERVISOR,
      createdAt: '2023-12-20T10:00:00Z',
      updatedAt: '2023-12-21T14:00:00Z',
    } as Leave,
    {
      id: 'L-2024-002',
      employeeId: 'EMP-001',
      leaveType: LeaveType.SICK,
      startDate: '2024-02-05',
      endDate: '2024-02-06',
      totalDays: 2,
      dayType: DayType.FULL_DAY,
      reason: 'Flu - Medical certificate attached',
      status: LeaveStatus.APPROVED,
      appliedDate: '2024-02-05',
      approvedBy: 'MGR-001',
      approvedDate: '2024-02-05',
      documents: ['medical-cert-feb-2024.pdf'],
      approverType: ApproverType.SUPERVISOR,
      createdAt: '2024-02-05T08:00:00Z',
      updatedAt: '2024-02-05T09:00:00Z',
    } as Leave,
    {
      id: 'L-2024-003',
      employeeId: 'EMP-001',
      leaveType: LeaveType.ANNUAL,
      startDate: '2024-03-25',
      endDate: '2024-03-29',
      totalDays: 5,
      dayType: DayType.FULL_DAY,
      reason: 'Easter holidays',
      status: LeaveStatus.APPROVED,
      appliedDate: '2024-02-15',
      approvedBy: 'MGR-001',
      approvedDate: '2024-02-16',
      approverType: ApproverType.SUPERVISOR,
      createdAt: '2024-02-15T10:00:00Z',
      updatedAt: '2024-02-16T11:00:00Z',
    } as Leave,
    {
      id: 'L-2024-004',
      employeeId: 'EMP-001',
      leaveType: LeaveType.COMPENSATORY,
      startDate: '2024-04-08',
      endDate: '2024-04-10',
      totalDays: 3,
      dayType: DayType.FULL_DAY,
      reason: 'Compensatory leave for weekend work in March',
      status: LeaveStatus.APPROVED,
      appliedDate: '2024-03-28',
      approvedBy: 'MGR-001',
      approvedDate: '2024-03-29',
      approverType: ApproverType.SUPERVISOR,
      createdAt: '2024-03-28T09:00:00Z',
      updatedAt: '2024-03-29T10:00:00Z',
    } as Leave,
    {
      id: 'L-2024-005',
      employeeId: 'EMP-001',
      leaveType: LeaveType.CASUAL,
      startDate: '2024-05-02',
      endDate: '2024-05-02',
      totalDays: 1,
      dayType: DayType.FULL_DAY,
      reason: 'Personal appointment in Vienna',
      status: LeaveStatus.APPROVED,
      appliedDate: '2024-04-25',
      approvedBy: 'MGR-001',
      approvedDate: '2024-04-26',
      approverType: ApproverType.SUPERVISOR,
      createdAt: '2024-04-25T10:00:00Z',
      updatedAt: '2024-04-26T11:00:00Z',
    } as Leave,
    {
      id: 'L-2024-006',
      employeeId: 'EMP-001',
      leaveType: LeaveType.ANNUAL,
      startDate: '2026-02-15',
      endDate: '2026-02-21',
      totalDays: 7,
      dayType: DayType.FULL_DAY,
      reason: 'Winter vacation in Swiss Alps',
      status: LeaveStatus.PENDING,
      appliedDate: '2026-01-08',
      approverId: 'MGR-001',
      approverType: ApproverType.SUPERVISOR,
      createdAt: '2026-01-08T09:00:00Z',
      updatedAt: '2026-01-08T09:00:00Z',
    } as Leave,
    {
      id: 'L-2024-007',
      employeeId: 'EMP-001',
      leaveType: LeaveType.CASUAL,
      startDate: '2026-01-20',
      endDate: '2026-01-20',
      totalDays: 0.5,
      dayType: DayType.HALF_DAY,
      reason: 'Doctor appointment in afternoon',
      status: LeaveStatus.PENDING,
      appliedDate: '2026-01-09',
      approverId: 'MGR-001',
      approverType: ApproverType.SUPERVISOR,
      createdAt: '2026-01-09T10:00:00Z',
      updatedAt: '2026-01-09T10:00:00Z',
    } as Leave,
    {
      id: 'L-2024-008',
      employeeId: 'EMP-001',
      leaveType: LeaveType.ANNUAL,
      startDate: '2026-03-10',
      endDate: '2026-03-14',
      totalDays: 5,
      dayType: DayType.FULL_DAY,
      reason: 'Family trip to Prague',
      status: LeaveStatus.PENDING,
      appliedDate: '2026-01-05',
      approverId: 'MGR-002',
      approverModified: true,
      approverType: ApproverType.PROJECT_SUPERVISOR,
      createdAt: '2026-01-05T11:00:00Z',
      updatedAt: '2026-01-05T11:30:00Z',
    } as Leave,
    {
      id: 'L-2024-009',
      employeeId: 'EMP-001',
      leaveType: LeaveType.COMPENSATORY,
      startDate: '2026-01-24',
      endDate: '2026-01-24',
      totalDays: 1,
      dayType: DayType.FULL_DAY,
      reason: 'Compensation for weekend deployment',
      status: LeaveStatus.PENDING,
      appliedDate: '2026-01-08',
      approverId: 'MGR-001',
      approverType: ApproverType.SUPERVISOR,
      createdAt: '2026-01-08T14:00:00Z',
      updatedAt: '2026-01-08T14:00:00Z',
    } as Leave,
    {
      id: 'L-2024-010',
      employeeId: 'EMP-001',
      leaveType: LeaveType.ANNUAL,
      startDate: '2026-04-01',
      endDate: '2026-04-03',
      totalDays: 3,
      dayType: DayType.FULL_DAY,
      reason: 'Easter break',
      status: LeaveStatus.PENDING,
      appliedDate: '2026-01-06',
      approverId: 'MGR-001',
      approverType: ApproverType.SUPERVISOR,
      createdAt: '2026-01-06T09:30:00Z',
      updatedAt: '2026-01-06T09:30:00Z',
    } as Leave,
    {
      id: 'L-2024-011',
      employeeId: 'EMP-001',
      leaveType: LeaveType.ANNUAL,
      startDate: '2024-07-01',
      endDate: '2024-07-12',
      totalDays: 10,
      dayType: DayType.FULL_DAY,
      reason: 'Summer vacation in Greece',
      status: LeaveStatus.APPROVED,
      appliedDate: '2024-05-20',
      approverId: 'MGR-001',
      approvedBy: 'MGR-001',
      approvedDate: '2024-05-22',
      approverType: ApproverType.SUPERVISOR,
      createdAt: '2024-05-20T10:00:00Z',
      updatedAt: '2024-05-22T14:00:00Z',
    } as Leave,
    {
      id: 'L-2024-012',
      employeeId: 'EMP-001',
      leaveType: LeaveType.CASUAL,
      startDate: '2024-06-14',
      endDate: '2024-06-14',
      totalDays: 1,
      dayType: DayType.HALF_DAY,
      reason: 'Wedding anniversary',
      status: LeaveStatus.APPROVED,
      appliedDate: '2024-05-28',
      approverId: 'MGR-001',
      approvedBy: 'MGR-001',
      approvedDate: '2024-05-29',
      approverType: ApproverType.SUPERVISOR,
      createdAt: '2024-05-28T09:00:00Z',
      updatedAt: '2024-05-29T10:00:00Z',
    } as Leave,
    {
      id: 'L-2024-013',
      employeeId: 'EMP-001',
      leaveType: LeaveType.ANNUAL,
      startDate: '2024-08-19',
      endDate: '2024-08-23',
      totalDays: 5,
      dayType: DayType.FULL_DAY,
      reason: 'Visiting family in Salzburg',
      status: LeaveStatus.APPROVED,
      appliedDate: '2024-05-30',
      approverId: 'MGR-001',
      approvedBy: 'MGR-001',
      approvedDate: '2024-06-01',
      approverType: ApproverType.SUPERVISOR,
      createdAt: '2024-05-30T09:00:00Z',
      updatedAt: '2024-06-01T14:30:00Z',
    } as Leave,
    {
      id: 'L-2023-015',
      employeeId: 'EMP-001',
      leaveType: LeaveType.ANNUAL,
      startDate: '2023-12-27',
      endDate: '2023-12-29',
      totalDays: 3,
      dayType: DayType.FULL_DAY,
      reason: 'Christmas holidays',
      status: LeaveStatus.APPROVED,
      appliedDate: '2023-11-15',
      approvedBy: 'MGR-001',
      approvedDate: '2023-11-16',
      approverType: ApproverType.SUPERVISOR,
      createdAt: '2023-11-15T10:00:00Z',
      updatedAt: '2023-11-16T11:00:00Z',
    } as Leave,
    {
      id: 'L-2023-012',
      employeeId: 'EMP-001',
      leaveType: LeaveType.SICK,
      startDate: '2023-10-10',
      endDate: '2023-10-11',
      totalDays: 2,
      dayType: DayType.FULL_DAY,
      reason: 'Cold and fever',
      status: LeaveStatus.APPROVED,
      appliedDate: '2023-10-10',
      approvedBy: 'MGR-001',
      approvedDate: '2023-10-10',
      approverType: ApproverType.SUPERVISOR,
      createdAt: '2023-10-10T08:00:00Z',
      updatedAt: '2023-10-10T08:30:00Z',
    } as Leave,
    {
      id: 'L-2023-008',
      employeeId: 'EMP-001',
      leaveType: LeaveType.ANNUAL,
      startDate: '2023-08-14',
      endDate: '2023-08-25',
      totalDays: 10,
      dayType: DayType.FULL_DAY,
      reason: 'Summer vacation in Italy',
      status: LeaveStatus.APPROVED,
      appliedDate: '2023-06-20',
      approvedBy: 'MGR-001',
      approvedDate: '2023-06-21',
      approverType: ApproverType.SUPERVISOR,
      createdAt: '2023-06-20T09:00:00Z',
      updatedAt: '2023-06-21T10:00:00Z',
    } as Leave,
    {
      id: 'L-2023-005',
      employeeId: 'EMP-001',
      leaveType: LeaveType.CASUAL,
      startDate: '2023-05-15',
      endDate: '2023-05-15',
      totalDays: 1,
      dayType: DayType.FULL_DAY,
      reason: 'Moving to new apartment',
      status: LeaveStatus.REJECTED,
      appliedDate: '2023-05-10',
      approvedBy: 'MGR-001',
      approvedDate: '2023-05-11',
      rejectionReason: 'Peak project deadline period',
      approverType: ApproverType.SUPERVISOR,
      createdAt: '2023-05-10T09:00:00Z',
      updatedAt: '2023-05-11T10:00:00Z',
    } as Leave,
  ];

  // Filter leaves
  const filteredLeaves = useMemo(() => {
    return allLeaves.filter((leave) => {
      // Filter by status
      if (filters.status !== 'all' && leave.status !== filters.status) {
        return false;
      }

      // Filter by type
      if (filters.type !== 'all' && leave.leaveType !== filters.type) {
        return false;
      }

      // Filter by year
      const leaveYear = new Date(leave.startDate).getFullYear();
      if (leaveYear !== filters.year) {
        return false;
      }

      return true;
    });
  }, [allLeaves, filters]);

  // Calculate stats
  const stats = useMemo(() => {
    const currentYearLeaves = allLeaves.filter(
      (leave) => new Date(leave.startDate).getFullYear() === new Date().getFullYear()
    );

    return {
      total: currentYearLeaves.length,
      pending: currentYearLeaves.filter((l) => l.status === 'PENDING').length,
      approved: currentYearLeaves.filter((l) => l.status === 'APPROVED').length,
      rejected: currentYearLeaves.filter((l) => l.status === 'REJECTED').length,
    };
  }, [allLeaves]);

  return {
    leaves: filteredLeaves,
    balances,
    stats,
    filters,
    setFilters,
    approvers,
    defaultApproverId,
    isLoading: false,
  };
}
