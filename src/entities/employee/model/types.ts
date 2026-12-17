/**
 * Employee Entity - Type Definitions
 * Core domain types for employee management
 */

export enum EmployeeRole {
  EMPLOYEE = 'EMPLOYEE',
  SUPERVISOR = 'SUPERVISOR',
  ADMIN = 'ADMIN',
  HR = 'HR'
}

export enum EmployeeStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  ON_LEAVE = 'ON_LEAVE',
  SUSPENDED = 'SUSPENDED'
}

export interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  
  // Role & Permissions
  role: EmployeeRole;
  roles: EmployeeRole[];                        // Can have multiple roles
  
  // Status
  status: EmployeeStatus;
  
  // Organizational hierarchy
  supervisorId?: string;                        // Direct supervisor in org hierarchy
  orgUnitId: string;                            // Department/Unit
  
  // Position details
  department: string;
  position: string;
  employeeCode: string;
  
  // Project assignments
  projectIds?: string[];                        // Assigned projects
  
  // Personal info
  dateOfBirth?: string;
  joinDate: string;
  avatar?: string;
  address?: string;
  
  // Metadata
  createdAt: string;
  updatedAt: string;
}

export interface EmployeeWithRelations extends Employee {
  supervisor?: Employee;
  directReports?: Employee[];
  orgUnit?: {
    id: string;
    name: string;
    code: string;
  };
  projects?: Array<{
    id: string;
    name: string;
    role: string;
  }>;
}

export interface DirectReport {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  position: string;
  department: string;
  avatar?: string;
  subordinateCount: number;                     // Number of people reporting to them
}

export interface PendingApproval {
  id: string;
  type: 'LEAVE' | 'WFH' | 'TIMESHEET';
  employeeId: string;
  employeeName: string;
  submittedAt: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
}

export interface EmployeeStats {
  totalEmployees: number;
  activeEmployees: number;
  onLeaveEmployees: number;
  byRole: Record<EmployeeRole, number>;
  byDepartment: Array<{
    department: string;
    count: number;
  }>;
}

export interface CreateEmployeeDTO {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  role: EmployeeRole;
  supervisorId?: string;
  orgUnitId: string;
  department: string;
  position: string;
  employeeCode: string;
  dateOfBirth?: string;
  joinDate: string;
}

export interface UpdateEmployeeDTO {
  firstName?: string;
  lastName?: string;
  phone?: string;
  role?: EmployeeRole;
  supervisorId?: string;
  department?: string;
  position?: string;
  status?: EmployeeStatus;
}
