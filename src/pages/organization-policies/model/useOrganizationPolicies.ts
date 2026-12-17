/**
 * Page: Organization Policies (Leave Types & Policy Config)
 * Model segment - Hook for managing Leave Types & HR Policies state
 */

'use client';

import { useState, useMemo, useEffect } from 'react';
import { leaveTypes as initialTypes } from '@/data/leave-types';
import { LeaveType } from '@/types/leaveType';

export function useOrganizationPolicies() {
  const [typesList, setTypesList] = useState<LeaveType[]>(initialTypes);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');
  const [accrualFilter, setAccrualFilter] = useState<string>('all');

  // Dialog State
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingType, setEditingType] = useState<LeaveType | null>(null);

  const filteredLeaveTypes = useMemo(() => {
    return typesList.filter((lt) => {
      // Status filter
      if (statusFilter === 'active' && !lt.isActive) return false;
      if (statusFilter === 'inactive' && lt.isActive) return false;

      // Accrual filter
      if (accrualFilter !== 'all' && lt.accrualType !== accrualFilter) return false;

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchName = lt.name.toLowerCase().includes(q);
        const matchDesc = lt.description?.toLowerCase().includes(q) || false;
        return matchName || matchDesc;
      }

      return true;
    });
  }, [typesList, statusFilter, accrualFilter, searchQuery]);

  const stats = useMemo(() => {
    return {
      total: typesList.length,
      active: typesList.filter((lt) => lt.isActive).length,
      paid: typesList.filter((lt) => lt.isPaid && lt.isActive).length,
      carryOver: typesList.filter((lt) => lt.carryOverAllowed && lt.isActive).length,
    };
  }, [typesList]);

  const handleOpenAdd = () => {
    setEditingType(null);
    setIsDialogOpen(true);
  };

  const handleOpenEdit = (lt: LeaveType) => {
    setEditingType(lt);
    setIsDialogOpen(true);
  };

  const handleToggleActive = (id: string) => {
    setTypesList((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isActive: !item.isActive } : item
      )
    );
  };

  const handleSaveLeaveType = (data: LeaveType) => {
    if (editingType) {
      // Update existing
      setTypesList((prev) =>
        prev.map((item) => (item.id === editingType.id ? data : item))
      );
    } else {
      // Create new
      const newId = `LT-00${typesList.length + 1}`;
      setTypesList((prev) => [{ ...data, id: newId, companyId: 'C-101' }, ...prev]);
    }
    setIsDialogOpen(false);
    setEditingType(null);
  };

  return {
    typesList,
    filteredLeaveTypes,
    stats,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    accrualFilter,
    setAccrualFilter,
    isDialogOpen,
    setIsDialogOpen,
    editingType,
    handleOpenAdd,
    handleOpenEdit,
    handleToggleActive,
    handleSaveLeaveType,
  };
}
