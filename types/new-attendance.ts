// types/attendance.ts
export type AttendanceStatus =
  | "present"
  | "absent"
  | "leave"
  | "wfh"
  | "holiday"
  | "weekend";

export interface AttendanceRecord {
  employeeId: string;
  companyId: string;
  departmentId: string;
  date: string;
  status: AttendanceStatus;
  checkIn?: string;
  checkOut?: string;
  totalHours?: number;
}

export interface EmployeeAttendanceView {
  employeeId: string;
  employeeName: string;
  companyId: string;
  departmentId: string;
  departmentName: string;
  attendance: Record<string, AttendanceStatus>; // date -> status
}
