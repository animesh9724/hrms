export type AttendanceStatus =
  | "present"
  | "absent"
  | "leave"
  | "weekend"
  | "holiday"
  | "wfh";

export interface DailyAttendanceEntry {
  date: string;
  status: AttendanceStatus;
  checkIn?: string;
  checkOut?: string;
  totalHours?: number;
}

export interface AttendanceRecord extends DailyAttendanceEntry {
  employeeId: string;
  department?: string;
  company?: string;
}

export type AttendanceMap = Record<string, AttendanceStatus>;

