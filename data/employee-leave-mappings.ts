/**
 * Data: Employee Leave Mappings
 * Configuration mapping leave types & quotas to specific employees or employment types
 */

export interface EmployeeLeaveTypeMapping {
  leaveTypeId: string;
  leaveTypeName: string;
  isEnabled: boolean;
  maxDaysQuota: number;
}

export interface EmployeeLeavePolicy {
  employeeId: string;
  employeeName: string;
  employmentType: "Full-Time" | "Part-Time" | "Consultant" | "Intern";
  departmentId: string;
  mappings: EmployeeLeaveTypeMapping[];
}

export const initialEmployeeLeavePolicies: EmployeeLeavePolicy[] = [
  {
    employeeId: "E-201",
    employeeName: "Priya Sharma",
    employmentType: "Full-Time",
    departmentId: "D-01",
    mappings: [
      { leaveTypeId: "LT-001", leaveTypeName: "Casual Leave", isEnabled: true, maxDaysQuota: 12 },
      { leaveTypeId: "LT-002", leaveTypeName: "Sick Leave", isEnabled: true, maxDaysQuota: 12 },
      { leaveTypeId: "LT-003", leaveTypeName: "Earned Leave", isEnabled: true, maxDaysQuota: 25 },
      { leaveTypeId: "LT-004", leaveTypeName: "Maternity Leave", isEnabled: true, maxDaysQuota: 180 },
      { leaveTypeId: "LT-005", leaveTypeName: "Paternity Leave", isEnabled: false, maxDaysQuota: 0 },
      { leaveTypeId: "LT-006", leaveTypeName: "Marriage Leave", isEnabled: true, maxDaysQuota: 7 },
    ],
  },
  {
    employeeId: "E-202",
    employeeName: "Rohit Mehta",
    employmentType: "Full-Time",
    departmentId: "D-01",
    mappings: [
      { leaveTypeId: "LT-001", leaveTypeName: "Casual Leave", isEnabled: true, maxDaysQuota: 12 },
      { leaveTypeId: "LT-002", leaveTypeName: "Sick Leave", isEnabled: true, maxDaysQuota: 12 },
      { leaveTypeId: "LT-003", leaveTypeName: "Earned Leave", isEnabled: true, maxDaysQuota: 25 },
      { leaveTypeId: "LT-004", leaveTypeName: "Maternity Leave", isEnabled: false, maxDaysQuota: 0 },
      { leaveTypeId: "LT-005", leaveTypeName: "Paternity Leave", isEnabled: true, maxDaysQuota: 15 },
      { leaveTypeId: "LT-006", leaveTypeName: "Marriage Leave", isEnabled: true, maxDaysQuota: 7 },
    ],
  },
  {
    employeeId: "E-203",
    employeeName: "Simran Kaur",
    employmentType: "Consultant",
    departmentId: "D-03",
    mappings: [
      { leaveTypeId: "LT-001", leaveTypeName: "Casual Leave", isEnabled: true, maxDaysQuota: 10 },
      { leaveTypeId: "LT-002", leaveTypeName: "Sick Leave", isEnabled: false, maxDaysQuota: 0 }, // Consultants not eligible for sick leave
      { leaveTypeId: "LT-003", leaveTypeName: "Earned Leave", isEnabled: false, maxDaysQuota: 0 },
      { leaveTypeId: "LT-004", leaveTypeName: "Maternity Leave", isEnabled: false, maxDaysQuota: 0 },
      { leaveTypeId: "LT-005", leaveTypeName: "Paternity Leave", isEnabled: false, maxDaysQuota: 0 },
      { leaveTypeId: "LT-006", leaveTypeName: "Marriage Leave", isEnabled: false, maxDaysQuota: 0 },
    ],
  },
  {
    employeeId: "E-204",
    employeeName: "Amit Tiwari",
    employmentType: "Full-Time",
    departmentId: "D-01",
    mappings: [
      { leaveTypeId: "LT-001", leaveTypeName: "Casual Leave", isEnabled: true, maxDaysQuota: 12 },
      { leaveTypeId: "LT-002", leaveTypeName: "Sick Leave", isEnabled: true, maxDaysQuota: 12 },
      { leaveTypeId: "LT-003", leaveTypeName: "Earned Leave", isEnabled: true, maxDaysQuota: 25 },
      { leaveTypeId: "LT-004", leaveTypeName: "Maternity Leave", isEnabled: false, maxDaysQuota: 0 },
      { leaveTypeId: "LT-005", leaveTypeName: "Paternity Leave", isEnabled: true, maxDaysQuota: 15 },
      { leaveTypeId: "LT-006", leaveTypeName: "Marriage Leave", isEnabled: true, maxDaysQuota: 7 },
    ],
  },
  {
    employeeId: "E-207",
    employeeName: "Sneha Gupta",
    employmentType: "Consultant",
    departmentId: "D-03",
    mappings: [
      { leaveTypeId: "LT-001", leaveTypeName: "Casual Leave", isEnabled: true, maxDaysQuota: 10 },
      { leaveTypeId: "LT-002", leaveTypeName: "Sick Leave", isEnabled: false, maxDaysQuota: 0 },
      { leaveTypeId: "LT-003", leaveTypeName: "Earned Leave", isEnabled: false, maxDaysQuota: 0 },
      { leaveTypeId: "LT-004", leaveTypeName: "Maternity Leave", isEnabled: false, maxDaysQuota: 0 },
      { leaveTypeId: "LT-005", leaveTypeName: "Paternity Leave", isEnabled: false, maxDaysQuota: 0 },
      { leaveTypeId: "LT-006", leaveTypeName: "Marriage Leave", isEnabled: false, maxDaysQuota: 0 },
    ],
  },
];
