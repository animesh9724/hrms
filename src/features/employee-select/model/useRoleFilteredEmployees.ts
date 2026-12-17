/**
 * Feature: Employee Select
 * Model segment - Custom hook for retrieving and filtering employees based on viewer role & rights
 */

'use client';

import { useMemo } from 'react';
import { employees, Employee } from '@/data/employees';

export interface UseRoleFilteredEmployeesParams {
  viewerRole?: string;             // Active role e.g. "HR", "Admin", "Supervisor", "Employee"
  supervisorId?: string;           // Defaults to "MGR-001"
  adminDepartmentId?: string;      // Defaults to "D-01"
  supervisorProjectId?: string;    // Defaults to "p001"
  currentUserId?: string;          // Defaults to "E-201"
}

export interface UseRoleFilteredEmployeesResult {
  visibleEmployees: Employee[];
  roleScopeLabel: string;
  roleScopeDescription: string;
  totalCount: number;
}

export function useRoleFilteredEmployees({
  viewerRole = 'HR',
  supervisorId = 'MGR-001',
  adminDepartmentId = 'D-01',
  supervisorProjectId = 'p001',
  currentUserId = 'E-201',
}: UseRoleFilteredEmployeesParams = {}): UseRoleFilteredEmployeesResult {
  return useMemo(() => {
    const normalizedRole = viewerRole.toLowerCase();

    // 1. HR Role: Full Organization visibility (All employees)
    if (normalizedRole === 'hr' || normalizedRole === 'human_resources' || normalizedRole === 'superadmin') {
      return {
        visibleEmployees: employees,
        roleScopeLabel: 'HR Scope',
        roleScopeDescription: 'All organization employees',
        totalCount: employees.length,
      };
    }

    // 2. Admin Role: Department level visibility (Department members)
    if (normalizedRole === 'admin' || normalizedRole === 'administrator') {
      const deptEmployees = employees.filter((e) => e.departmentId === adminDepartmentId);
      const list = deptEmployees.length > 0 ? deptEmployees : employees;
      return {
        visibleEmployees: list,
        roleScopeLabel: 'Admin Scope',
        roleScopeDescription: `Department ${adminDepartmentId} employees`,
        totalCount: list.length,
      };
    }

    // 3. Supervisor Role: Direct reports / project team members
    if (normalizedRole === 'supervisor' || normalizedRole === 'manager' || normalizedRole === 'team_lead') {
      const teamEmployees = employees.filter(
        (e) =>
          e.supervisorId === supervisorId ||
          e.currentProject === supervisorProjectId
      );
      const list = teamEmployees.length > 0 ? teamEmployees : employees.slice(0, 4);
      return {
        visibleEmployees: list,
        roleScopeLabel: 'Supervisor Scope',
        roleScopeDescription: `Assigned team members & direct reports`,
        totalCount: list.length,
      };
    }

    // 4. Employee Role: Self workspace
    const selfEmployees = employees.filter((e) => e.id === currentUserId);
    const list = selfEmployees.length > 0 ? selfEmployees : [employees[0]!];
    return {
      visibleEmployees: list,
      roleScopeLabel: 'Employee Scope',
      roleScopeDescription: 'Self workspace',
      totalCount: list.length,
    };
  }, [viewerRole, supervisorId, adminDepartmentId, supervisorProjectId, currentUserId]);
}
