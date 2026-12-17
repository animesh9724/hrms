/**
 * Page: Approvals Leave
 * Model segment - Hook for handling leave approvals state, filters, and actions
 */

'use client';

import { useState, useEffect, useMemo } from 'react';
import { leaveService, LeaveApplication } from '@/services';

export const MONTHS = [
  { value: 'all', label: 'All Months' },
  { value: '01', label: 'January' },
  { value: '02', label: 'February' },
  { value: '03', label: 'March' },
  { value: '04', label: 'April' },
  { value: '05', label: 'May' },
  { value: '06', label: 'June' },
  { value: '07', label: 'July' },
  { value: '08', label: 'August' },
  { value: '09', label: 'September' },
  { value: '10', label: 'October' },
  { value: '11', label: 'November' },
  { value: '12', label: 'December' },
];

export const YEARS = ['all', '2026', '2025', '2024'];

export function useApprovalsLeave() {
  const [leaves, setLeaves] = useState<LeaveApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'pending' | 'approved' | 'rejected' | 'all'>('pending');
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [monthFilter, setMonthFilter] = useState<string>('all');
  const [yearFilter, setYearFilter] = useState<string>('all');

  // Action modals state
  const [selectedLeave, setSelectedLeave] = useState<LeaveApplication | null>(null);
  const [actionType, setActionType] = useState<'approve' | 'reject' | null>(null);
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchLeaves();
  }, []);

  const fetchLeaves = async () => {
    setLoading(true);
    const res = await leaveService.getAll();
    if (res.success) {
      setLeaves(res.data);
    }
    setLoading(false);
  };

  const handleActionClick = (leave: LeaveApplication, type: 'approve' | 'reject') => {
    setSelectedLeave(leave);
    setActionType(type);
    setComment('');
  };

  const handleConfirmAction = async () => {
    if (!selectedLeave || !actionType) return;
    setIsSubmitting(true);

    setLeaves((prev) =>
      prev.map((item) =>
        item.id === selectedLeave.id
          ? { ...item, status: actionType === 'approve' ? 'approved' : 'rejected' }
          : item
      )
    );

    setIsSubmitting(false);
    setSelectedLeave(null);
    setActionType(null);
    setComment('');
  };

  const isDateSelected = monthFilter !== 'all' && yearFilter !== 'all';

  const filteredLeaves = useMemo(() => {
    return leaves.filter((leave) => {
      // Status filter chip
      if (activeTab !== 'all' && leave.status !== activeTab) {
        return false;
      }

      // PENDING LEAVES: Always show all pending leaves by default
      if (leave.status === 'pending') {
        if (typeFilter !== 'all' && leave.leaveType !== typeFilter) {
          return false;
        }
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase().trim();
          const matchName = leave.employeeName.toLowerCase().includes(q);
          const matchId = leave.employeeId.toLowerCase().includes(q);
          const matchType = leave.leaveType.toLowerCase().includes(q);
          return matchName || matchId || matchType;
        }
        return true;
      }

      // APPROVED / REJECTED LEAVES: Only show when BOTH month and year are selected
      if (!isDateSelected) {
        return false;
      }

      if (yearFilter !== 'all') {
        const leaveYear = leave.fromDate.substring(0, 4);
        if (leaveYear !== yearFilter) {
          return false;
        }
      }
      if (monthFilter !== 'all') {
        const leaveMonth = leave.fromDate.substring(5, 7);
        if (leaveMonth !== monthFilter) {
          return false;
        }
      }
      if (typeFilter !== 'all' && leave.leaveType !== typeFilter) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchName = leave.employeeName.toLowerCase().includes(q);
        const matchId = leave.employeeId.toLowerCase().includes(q);
        const matchType = leave.leaveType.toLowerCase().includes(q);
        return matchName || matchId || matchType;
      }
      return true;
    });
  }, [leaves, activeTab, typeFilter, searchQuery, isDateSelected, monthFilter, yearFilter]);

  const counts = useMemo(() => {
    return {
      pending: leaves.filter((l) => l.status === 'pending').length,
      approved: leaves.filter((l) => l.status === 'approved').length,
      rejected: leaves.filter((l) => l.status === 'rejected').length,
      total: leaves.length,
    };
  }, [leaves]);

  const resetFilters = () => {
    setSearchQuery('');
    setMonthFilter('all');
    setYearFilter('all');
    setTypeFilter('all');
  };

  return {
    leaves,
    loading,
    activeTab,
    setActiveTab,
    searchQuery,
    setSearchQuery,
    typeFilter,
    setTypeFilter,
    monthFilter,
    setMonthFilter,
    yearFilter,
    setYearFilter,
    selectedLeave,
    setSelectedLeave,
    actionType,
    comment,
    setComment,
    isSubmitting,
    isDateSelected,
    filteredLeaves,
    counts,
    handleActionClick,
    handleConfirmAction,
    resetFilters,
  };
}
