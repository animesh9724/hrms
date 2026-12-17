/**
 * Page: Leave Balance & History
 * Model Segment - Custom hook for managing member selection, balances, and history filters
 */

'use client';

import { useState, useMemo, useEffect } from 'react';
import { employees, Employee } from '@/data/employees';
import { getPreferredRole } from '@/features/role-switcher';
import {
  Leave,
  LeaveBalanceByType,
  LeaveStatus,
  LeaveType,
  DayType,
  ApproverType,
} from '@/entities/leave/model/types';

// Mock leave histories keyed by employee and year
const MOCK_LEAVE_HISTORIES: Record<string, Record<number, Leave[]>> = {
  'E-201': {
    2026: [
      {
        id: 'L-2026-101',
        employeeId: 'E-201',
        employeeName: 'Priya Sharma',
        leaveType: LeaveType.ANNUAL,
        startDate: '2026-06-10',
        endDate: '2026-06-15',
        totalDays: 5,
        dayType: DayType.FULL_DAY,
        reason: 'Summer family trip',
        status: LeaveStatus.APPROVED,
        approverType: ApproverType.SUPERVISOR,
        createdAt: '2026-05-01T10:00:00Z',
        updatedAt: '2026-05-02T14:00:00Z',
      },
      {
        id: 'L-2026-102',
        employeeId: 'E-201',
        employeeName: 'Priya Sharma',
        leaveType: LeaveType.CASUAL,
        startDate: '2026-08-12',
        endDate: '2026-08-12',
        totalDays: 1,
        dayType: DayType.FULL_DAY,
        reason: 'Personal work',
        status: LeaveStatus.PENDING,
        approverType: ApproverType.SUPERVISOR,
        createdAt: '2026-08-01T09:00:00Z',
        updatedAt: '2026-08-01T09:00:00Z',
      },
    ],
    2025: [
      {
        id: 'L-2025-101',
        employeeId: 'E-201',
        employeeName: 'Priya Sharma',
        leaveType: LeaveType.ANNUAL,
        startDate: '2025-12-20',
        endDate: '2025-12-28',
        totalDays: 7,
        dayType: DayType.FULL_DAY,
        reason: 'Year end holidays',
        status: LeaveStatus.APPROVED,
        approverType: ApproverType.SUPERVISOR,
        createdAt: '2025-11-15T10:00:00Z',
        updatedAt: '2025-11-16T11:00:00Z',
      },
      {
        id: 'L-2025-102',
        employeeId: 'E-201',
        employeeName: 'Priya Sharma',
        leaveType: LeaveType.SICK,
        startDate: '2025-03-04',
        endDate: '2025-03-05',
        totalDays: 2,
        dayType: DayType.FULL_DAY,
        reason: 'Flu rest',
        status: LeaveStatus.APPROVED,
        approverType: ApproverType.SUPERVISOR,
        createdAt: '2025-03-04T08:00:00Z',
        updatedAt: '2025-03-04T10:00:00Z',
      },
    ],
  },
  'E-204': {
    2026: [
      {
        id: 'L-2026-201',
        employeeId: 'E-204',
        employeeName: 'Amit Tiwari',
        leaveType: LeaveType.SICK,
        startDate: '2026-08-10',
        endDate: '2026-08-12',
        totalDays: 3,
        dayType: DayType.FULL_DAY,
        reason: 'High fever and viral infection',
        status: LeaveStatus.PENDING,
        approverType: ApproverType.SUPERVISOR,
        createdAt: '2026-08-09T10:00:00Z',
        updatedAt: '2026-08-09T10:00:00Z',
      },
      {
        id: 'L-2026-202',
        employeeId: 'E-204',
        employeeName: 'Amit Tiwari',
        leaveType: LeaveType.CASUAL,
        startDate: '2026-04-05',
        endDate: '2026-04-06',
        totalDays: 2,
        dayType: DayType.FULL_DAY,
        reason: 'Family event',
        status: LeaveStatus.APPROVED,
        approverType: ApproverType.SUPERVISOR,
        createdAt: '2026-03-20T11:00:00Z',
        updatedAt: '2026-03-21T09:00:00Z',
      },
    ],
    2025: [
      {
        id: 'L-2025-201',
        employeeId: 'E-204',
        employeeName: 'Amit Tiwari',
        leaveType: LeaveType.ANNUAL,
        startDate: '2025-10-10',
        endDate: '2025-10-18',
        totalDays: 6,
        dayType: DayType.FULL_DAY,
        reason: 'Diwali vacation',
        status: LeaveStatus.APPROVED,
        approverType: ApproverType.SUPERVISOR,
        createdAt: '2025-09-15T12:00:00Z',
        updatedAt: '2025-09-16T15:00:00Z',
      },
    ],
  },
  'E-202': {
    2026: [
      {
        id: 'L-2026-301',
        employeeId: 'E-202',
        employeeName: 'Rohit Mehta',
        leaveType: LeaveType.ANNUAL,
        startDate: '2026-07-15',
        endDate: '2026-07-18',
        totalDays: 4,
        dayType: DayType.FULL_DAY,
        reason: 'Annual vacation',
        status: LeaveStatus.APPROVED,
        approverType: ApproverType.SUPERVISOR,
        createdAt: '2026-07-01T10:00:00Z',
        updatedAt: '2026-07-02T11:00:00Z',
      },
    ],
  },
};

export function useLeaveBalancePage() {
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<string>('E-201');
  const [selectedYear, setSelectedYear] = useState<number>(2026);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');
  const [activeRole, setActiveRole] = useState<string>('Admin');

  useEffect(() => {
    const preferred = getPreferredRole('1');
    if (preferred) {
      setActiveRole(preferred);
    }
  }, []);

  const selectedEmployee: Employee = useMemo(() => {
    return employees.find((e) => e.id === selectedEmployeeId) || employees[0]!;
  }, [selectedEmployeeId]);

  const balances: LeaveBalanceByType[] = useMemo(() => {
    const employeeLeaves = MOCK_LEAVE_HISTORIES[selectedEmployeeId]?.[selectedYear] || [];

    const calculateUsed = (type: LeaveType) =>
      employeeLeaves
        .filter((l) => l.leaveType === type && l.status === LeaveStatus.APPROVED)
        .reduce((sum, l) => sum + l.totalDays, 0);

    const calculatePending = (type: LeaveType) =>
      employeeLeaves
        .filter((l) => l.leaveType === type && l.status === LeaveStatus.PENDING)
        .reduce((sum, l) => sum + l.totalDays, 0);

    const annualUsed = calculateUsed(LeaveType.ANNUAL);
    const annualPending = calculatePending(LeaveType.ANNUAL);

    const casualUsed = calculateUsed(LeaveType.CASUAL);
    const casualPending = calculatePending(LeaveType.CASUAL);

    const sickUsed = calculateUsed(LeaveType.SICK);
    const sickPending = calculatePending(LeaveType.SICK);

    const compUsed = calculateUsed(LeaveType.COMPENSATORY);
    const compPending = calculatePending(LeaveType.COMPENSATORY);

    const annualCarryForward = 5;
    const annualNewAllocation = 20;
    const annualLapsed = selectedYear < 2026 ? 1 : 0;

    return [
      {
        leaveType: LeaveType.ANNUAL,
        total: annualCarryForward + annualNewAllocation,
        newAllocation: annualNewAllocation,
        carryForward: annualCarryForward,
        used: annualUsed,
        pending: annualPending,
        lapsed: annualLapsed,
        encashed: 0,
        available: Math.max(0, annualCarryForward + annualNewAllocation - annualUsed - annualPending - annualLapsed),
        expiryDate: `March 31, ${selectedYear}`,
        maxCarryForward: 5,
      },
      {
        leaveType: LeaveType.SICK,
        total: 999,
        newAllocation: 999,
        carryForward: 0,
        used: sickUsed,
        pending: sickPending,
        lapsed: 0,
        encashed: 0,
        available: Math.max(0, 999 - sickUsed - sickPending),
      },
      {
        leaveType: LeaveType.CASUAL,
        total: 5,
        newAllocation: 5,
        carryForward: 0,
        used: casualUsed,
        pending: casualPending,
        lapsed: 0,
        encashed: 0,
        available: Math.max(0, 5 - casualUsed - casualPending),
      },
      {
        leaveType: LeaveType.COMPENSATORY,
        total: 8,
        newAllocation: 6,
        carryForward: 2,
        used: compUsed,
        pending: compPending,
        lapsed: 0,
        encashed: 0,
        available: Math.max(0, 8 - compUsed - compPending),
        expiryDate: `June 30, ${selectedYear}`,
      },
      {
        leaveType: LeaveType.MATERNITY,
        total: 112,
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
    ];
  }, [selectedEmployeeId, selectedYear]);

  const employeeLeaves = useMemo(() => {
    const records = MOCK_LEAVE_HISTORIES[selectedEmployeeId]?.[selectedYear] || [];
    return records.filter((leave) => {
      if (activeTab !== 'all') {
        if (activeTab === 'pending' && leave.status !== LeaveStatus.PENDING) return false;
        if (activeTab === 'approved' && leave.status !== LeaveStatus.APPROVED) return false;
        if (activeTab === 'rejected' && leave.status !== LeaveStatus.REJECTED && leave.status !== LeaveStatus.CANCELLED) return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        return leave.reason.toLowerCase().includes(q) || leave.leaveType.toLowerCase().includes(q);
      }
      return true;
    });
  }, [selectedEmployeeId, selectedYear, activeTab, searchQuery]);

  const stats = useMemo(() => {
    const records = MOCK_LEAVE_HISTORIES[selectedEmployeeId]?.[selectedYear] || [];
    return {
      total: records.length,
      pending: records.filter((r) => r.status === LeaveStatus.PENDING).length,
      approved: records.filter((r) => r.status === LeaveStatus.APPROVED).length,
      rejected: records.filter((r) => r.status === LeaveStatus.REJECTED || r.status === LeaveStatus.CANCELLED).length,
    };
  }, [selectedEmployeeId, selectedYear]);

  return {
    employees,
    selectedEmployeeId,
    setSelectedEmployeeId,
    selectedYear,
    setSelectedYear,
    searchQuery,
    setSearchQuery,
    activeTab,
    setActiveTab,
    activeRole,
    setActiveRole,
    selectedEmployee,
    balances,
    employeeLeaves,
    stats,
  };
}
