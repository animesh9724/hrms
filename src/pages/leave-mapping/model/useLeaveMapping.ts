/**
 * Page: Employee Leave Mapping & Allocation
 * Model segment - Custom hook for managing employee leave policy assignments and quotas
 */

'use client';

import { useState, useMemo } from 'react';
import { initialEmployeeLeavePolicies, EmployeeLeavePolicy, EmployeeLeaveTypeMapping } from '@/data/employee-leave-mappings';
import { leaveTypes } from '@/data/leave-types';
import { employees } from '@/data/employees';

export function useLeaveMapping() {
  const [policies, setPolicies] = useState<EmployeeLeavePolicy[]>(initialEmployeeLeavePolicies);
  const [searchQuery, setSearchQuery] = useState('');
  const [employmentTypeFilter, setEmploymentTypeFilter] = useState<string>('all');
  const [departmentFilter, setDepartmentFilter] = useState<string>('all');

  // Modal / Editing State
  const [selectedPolicy, setSelectedPolicy] = useState<EmployeeLeavePolicy | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Synchronize employees that might not be in policies list yet
  const fullPolicyList = useMemo(() => {
    return employees.map((emp) => {
      const existing = policies.find((p) => p.employeeId === emp.id);
      if (existing) {
        return existing;
      }
      // Generate default policy mappings based on employment type
      const isConsultant = emp.employmentType === 'Consultant';
      const isIntern = emp.employmentType === 'Intern';

      const defaultMappings: EmployeeLeaveTypeMapping[] = leaveTypes.map((lt) => {
        let isEnabled = true;
        let maxDaysQuota = lt.maxDays;

        if (isConsultant) {
          isEnabled = lt.name === 'Casual Leave';
          maxDaysQuota = isEnabled ? 10 : 0;
        } else if (isIntern) {
          isEnabled = lt.name === 'Casual Leave' || lt.name === 'Sick Leave';
          maxDaysQuota = isEnabled ? 6 : 0;
        }

        return {
          leaveTypeId: lt.id,
          leaveTypeName: lt.name,
          isEnabled,
          maxDaysQuota,
        };
      });

      return {
        employeeId: emp.id,
        employeeName: emp.name,
        employmentType: emp.employmentType || 'Full-Time',
        departmentId: emp.departmentId,
        mappings: defaultMappings,
      };
    });
  }, [policies]);

  const filteredPolicies = useMemo(() => {
    return fullPolicyList.filter((p) => {
      // Employment type filter
      if (employmentTypeFilter !== 'all' && p.employmentType !== employmentTypeFilter) {
        return false;
      }

      // Department filter
      if (departmentFilter !== 'all' && p.departmentId !== departmentFilter) {
        return false;
      }

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchName = p.employeeName.toLowerCase().includes(q);
        const matchId = p.employeeId.toLowerCase().includes(q);
        return matchName || matchId;
      }

      return true;
    });
  }, [fullPolicyList, employmentTypeFilter, departmentFilter, searchQuery]);

  const stats = useMemo(() => {
    return {
      totalEmployees: fullPolicyList.length,
      fullTimeCount: fullPolicyList.filter((p) => p.employmentType === 'Full-Time').length,
      consultantCount: fullPolicyList.filter((p) => p.employmentType === 'Consultant').length,
      internCount: fullPolicyList.filter((p) => p.employmentType === 'Intern').length,
    };
  }, [fullPolicyList]);

  const handleOpenConfigure = (policy: EmployeeLeavePolicy) => {
    setSelectedPolicy(JSON.parse(JSON.stringify(policy))); // deep copy
    setIsModalOpen(true);
  };

  const handleSavePolicy = (updated: EmployeeLeavePolicy) => {
    setPolicies((prev) => {
      const exists = prev.some((p) => p.employeeId === updated.employeeId);
      if (exists) {
        return prev.map((p) => (p.employeeId === updated.employeeId ? updated : p));
      }
      return [...prev, updated];
    });
    setIsModalOpen(false);
    setSelectedPolicy(null);
  };

  const handleBulkAssignPackage = (employmentType: 'Full-Time' | 'Consultant' | 'Intern') => {
    setPolicies((prev) => {
      return prev.map((p) => {
        if (p.employmentType !== employmentType) return p;

        const updatedMappings = p.mappings.map((m) => {
          if (employmentType === 'Consultant') {
            const isCasual = m.leaveTypeName === 'Casual Leave';
            return { ...m, isEnabled: isCasual, maxDaysQuota: isCasual ? 10 : 0 };
          }
          if (employmentType === 'Intern') {
            const isAllowed = m.leaveTypeName === 'Casual Leave' || m.leaveTypeName === 'Sick Leave';
            return { ...m, isEnabled: isAllowed, maxDaysQuota: isAllowed ? 6 : 0 };
          }
          // Full-time default package
          return { ...m, isEnabled: true };
        });

        return { ...p, mappings: updatedMappings };
      });
    });
  };

  return {
    fullPolicyList,
    filteredPolicies,
    stats,
    searchQuery,
    setSearchQuery,
    employmentTypeFilter,
    setEmploymentTypeFilter,
    departmentFilter,
    setDepartmentFilter,
    selectedPolicy,
    setSelectedPolicy,
    isModalOpen,
    setIsModalOpen,
    handleOpenConfigure,
    handleSavePolicy,
    handleBulkAssignPackage,
  };
}
