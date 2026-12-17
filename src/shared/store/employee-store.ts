/**
 * Employee store
 * Zustand store extracted from entities layer.
 */

import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { type Employee, type EmployeeWithRelations, type DirectReport, type PendingApproval, EmployeeRole } from '@/entities/employee/model/types';

interface EmployeeStore {
  employees: Employee[];
  currentEmployee: EmployeeWithRelations | null;
  selectedEmployee: Employee | null;
  directReports: DirectReport[];
  pendingApprovals: PendingApproval[];
  isLoading: boolean;
  error: string | null;
  setEmployees: (employees: Employee[]) => void;
  setCurrentEmployee: (employee: EmployeeWithRelations | null) => void;
  setSelectedEmployee: (employee: Employee | null) => void;
  setDirectReports: (reports: DirectReport[]) => void;
  setPendingApprovals: (approvals: PendingApproval[]) => void;
  addEmployee: (employee: Employee) => void;
  updateEmployee: (id: string, updates: Partial<Employee>) => void;
  removeEmployee: (id: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

const initialState = {
  employees: [],
  currentEmployee: null,
  selectedEmployee: null,
  directReports: [],
  pendingApprovals: [],
  isLoading: false,
  error: null,
};

export const useEmployeeStore = create<EmployeeStore>()(
  devtools(
    persist(
      (set) => ({
        ...initialState,
        setEmployees: (employees) => set({ employees }),
        setCurrentEmployee: (employee) => set({ currentEmployee: employee }),
        setSelectedEmployee: (employee) => set({ selectedEmployee: employee }),
        setDirectReports: (reports) => set({ directReports: reports }),
        setPendingApprovals: (approvals) => set({ pendingApprovals: approvals }),
        addEmployee: (employee) =>
          set((state) => ({
            employees: [employee, ...state.employees],
          })),
        updateEmployee: (id, updates) =>
          set((state) => ({
            employees: state.employees.map((emp) =>
              emp.id === id ? { ...emp, ...updates } : emp
            ),
            currentEmployee:
              state.currentEmployee?.id === id
                ? { ...state.currentEmployee, ...updates }
                : state.currentEmployee,
          })),
        removeEmployee: (id) =>
          set((state) => ({
            employees: state.employees.filter((emp) => emp.id !== id),
          })),
        setLoading: (loading) => set({ isLoading: loading }),
        setError: (error) => set({ error }),
        reset: () => set(initialState),
      }),
      {
        name: 'employee-store',
        partialize: (state) => ({
          currentEmployee: state.currentEmployee,
        }),
      }
    ),
    { name: 'EmployeeStore' }
  )
);

export const selectEmployees = (state: EmployeeStore) => state.employees;
export const selectCurrentEmployee = (state: EmployeeStore) => state.currentEmployee;
export const selectSelectedEmployee = (state: EmployeeStore) => state.selectedEmployee;
export const selectDirectReports = (state: EmployeeStore) => state.directReports;
export const selectPendingApprovals = (state: EmployeeStore) => state.pendingApprovals;
export const selectIsLoading = (state: EmployeeStore) => state.isLoading;
export const selectError = (state: EmployeeStore) => state.error;
export const selectActiveEmployees = (state: EmployeeStore) =>
  state.employees.filter((emp) => emp.status === 'ACTIVE');
export const selectSupervisors = (state: EmployeeStore) =>
  state.employees.filter((emp) => emp.roles.includes(EmployeeRole.SUPERVISOR));
export const selectEmployeesByDepartment = (department: string) => (state: EmployeeStore) =>
  state.employees.filter((emp) => emp.department === department);
export const selectPendingApprovalsCount = (state: EmployeeStore) =>
  state.pendingApprovals.filter((approval) => approval.status === 'PENDING').length;
