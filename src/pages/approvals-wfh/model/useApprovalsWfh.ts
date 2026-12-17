/**
 * Page: Approvals WFH
 * Model segment - Hook for handling WFH approvals state, filters, and actions
 */

'use client';

import { useState, useEffect, useMemo } from 'react';
import { wfhService, WFHRequest } from '@/services';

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

export function useApprovalsWfh() {
  const [requests, setRequests] = useState<WFHRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'pending' | 'approved' | 'rejected' | 'all'>('pending');
  const [searchQuery, setSearchQuery] = useState('');
  const [monthFilter, setMonthFilter] = useState<string>('all');
  const [yearFilter, setYearFilter] = useState<string>('all');

  // Action modals state
  const [selectedRequest, setSelectedRequest] = useState<WFHRequest | null>(null);
  const [actionType, setActionType] = useState<'approve' | 'reject' | null>(null);
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    setLoading(true);
    const res = await wfhService.getAll();
    if (res.success) {
      setRequests(res.data);
    }
    setLoading(false);
  };

  const handleActionClick = (req: WFHRequest, type: 'approve' | 'reject') => {
    setSelectedRequest(req);
    setActionType(type);
    setComment('');
  };

  const handleConfirmAction = async () => {
    if (!selectedRequest || !actionType) return;
    setIsSubmitting(true);

    setRequests((prev) =>
      prev.map((item) =>
        item.id === selectedRequest.id
          ? { ...item, status: actionType === 'approve' ? 'approved' : 'rejected' }
          : item
      )
    );

    setIsSubmitting(false);
    setSelectedRequest(null);
    setActionType(null);
    setComment('');
  };

  const isDateSelected = monthFilter !== 'all' && yearFilter !== 'all';

  const filteredRequests = useMemo(() => {
    return requests.filter((req) => {
      // Status filter chip
      if (activeTab !== 'all' && req.status !== activeTab) {
        return false;
      }

      // PENDING REQUESTS: Always show all pending WFH requests by default
      if (req.status === 'pending') {
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase().trim();
          const matchName = req.employeeName.toLowerCase().includes(q);
          const matchId = req.employeeId.toLowerCase().includes(q);
          const matchReason = req.reason.toLowerCase().includes(q);
          return matchName || matchId || matchReason;
        }
        return true;
      }

      // APPROVED / REJECTED REQUESTS: Only show when BOTH month and year are selected
      if (!isDateSelected) {
        return false;
      }

      if (yearFilter !== 'all') {
        const reqYear = req.date.substring(0, 4);
        if (reqYear !== yearFilter) {
          return false;
        }
      }
      if (monthFilter !== 'all') {
        const reqMonth = req.date.substring(5, 7);
        if (reqMonth !== monthFilter) {
          return false;
        }
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchName = req.employeeName.toLowerCase().includes(q);
        const matchId = req.employeeId.toLowerCase().includes(q);
        const matchReason = req.reason.toLowerCase().includes(q);
        return matchName || matchId || matchReason;
      }
      return true;
    });
  }, [requests, activeTab, searchQuery, isDateSelected, monthFilter, yearFilter]);

  const counts = useMemo(() => {
    return {
      pending: requests.filter((r) => r.status === 'pending').length,
      approved: requests.filter((r) => r.status === 'approved').length,
      rejected: requests.filter((r) => r.status === 'rejected').length,
      total: requests.length,
    };
  }, [requests]);

  const resetFilters = () => {
    setSearchQuery('');
    setMonthFilter('all');
    setYearFilter('all');
  };

  return {
    requests,
    loading,
    activeTab,
    setActiveTab,
    searchQuery,
    setSearchQuery,
    monthFilter,
    setMonthFilter,
    yearFilter,
    setYearFilter,
    selectedRequest,
    setSelectedRequest,
    actionType,
    comment,
    setComment,
    isSubmitting,
    isDateSelected,
    filteredRequests,
    counts,
    handleActionClick,
    handleConfirmAction,
    resetFilters,
  };
}
