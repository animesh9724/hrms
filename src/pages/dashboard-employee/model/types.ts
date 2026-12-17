// Employee Dashboard Types

export interface EmployeeData {
  name: string;
  designation: string;
  employeeId: string;
  department: string;
  joinDate: string;
}

export interface Notice {
  id: number;
  title: string;
  date: string;
  type: string;
  priority: "high" | "medium" | "low";
}

export interface Project {
  id: number;
  name: string;
  progress: number;
  deadline: string;
  status: "completed" | "in-progress";
}

export interface Holiday {
  date: string;
  name: string;
}

export interface AttendanceStats {
  present: number;
  absent: number;
  late: number;
  totalWorkingDays: number;
}

export interface LeaveBalance {
  sick: number;
  casual: number;
  earned: number;
  taken: number;
}

export interface MissingPunchRecord {
  date: string;
  missing: "Time Out" | "Time In";
  timeIn?: string;
  timeOut?: string;
}

export interface MissingPunch {
  count: number;
  records: MissingPunchRecord[];
  needsAction: boolean;
}

export interface OvertimeRecord {
  date: string;
  hours: number;
  status: "approved" | "pending";
}

export interface Overtime {
  totalHours: number;
  records: OvertimeRecord[];
}

export interface QuickAction {
  id: number;
  label: string;
  action: string;
  iconBg: string;
  icon: string;
}

export interface TodayShift {
  shiftName: string;
  startTime: string;
  endTime: string;
  workLocation: string;
  isMarked: boolean;
  markedAt: string;
}

export interface PendingApproval {
  id: number;
  type: "Leave" | "WFH" | string;
  description: string;
  date: string;
  status: "pending" | "approved" | "rejected";
  daysAgo: number;
}

export interface TeamMember {
  id: number;
  name: string;
  status: "present" | "wfh" | "leave";
  avatar: string;
  location?: string;
  leaveType?: string;
}

export interface DashboardData {
  employeeData: EmployeeData;
  noticeBoard: Notice[];
  projects: Project[];
  holidays: Holiday[];
  attendance: AttendanceStats;
  leaveBalance: LeaveBalance;
  missingPunch: MissingPunch;
  overtime: Overtime;
  quickActions: QuickAction[];
  todayShift: TodayShift;
  pendingApprovals: PendingApproval[];
  teamAvailability: TeamMember[];
}
