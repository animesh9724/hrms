// Mock data and constants for Employee Dashboard

import type {
  EmployeeData,
  Notice,
  Project,
  Holiday,
  AttendanceStats,
  LeaveBalance,
  MissingPunch,
  Overtime,
  QuickAction,
  TodayShift,
  PendingApproval,
  TeamMember,
  DashboardData,
} from "./types";

export const MOCK_EMPLOYEE_DATA: EmployeeData = {
  name: "Sarah Johnson",
  designation: "Senior Software Engineer",
  employeeId: "EMP-2024-789",
  department: "Engineering",
  joinDate: "2022-03-15",
};

export const MOCK_NOTICE_BOARD: Notice[] = [
  {
    id: 1,
    title: "Annual Company Meet 2024",
    date: "2024-12-20",
    type: "event",
    priority: "high",
  },
  {
    id: 2,
    title: "New HR Policies Effective Jan 1st",
    date: "2024-12-28",
    type: "policy",
    priority: "medium",
  },
  {
    id: 3,
    title: "Server Maintenance - Dec 25th",
    date: "2024-12-25",
    type: "maintenance",
    priority: "medium",
  },
];

export const MOCK_PROJECTS: Project[] = [
  {
    id: 1,
    name: "Project Phoenix",
    progress: 75,
    deadline: "2024-12-30",
    status: "in-progress",
  },
  {
    id: 2,
    name: "Mobile App Redesign",
    progress: 30,
    deadline: "2024-12-25",
    status: "in-progress",
  },
  {
    id: 3,
    name: "API Integration",
    progress: 100,
    deadline: "2024-12-15",
    status: "completed",
  },
];

export const MOCK_HOLIDAYS: Holiday[] = [
  { date: "2024-12-25", name: "Christmas Day" },
  { date: "2025-01-01", name: "New Year's Day" },
  { date: "2025-01-15", name: "Pongal" },
  { date: "2025-03-08", name: "Holi" },
];

export const MOCK_ATTENDANCE: AttendanceStats = {
  present: 22,
  absent: 1,
  late: 2,
  totalWorkingDays: 23,
};

export const MOCK_LEAVE_BALANCE: LeaveBalance = {
  sick: 12,
  casual: 8,
  earned: 18,
  taken: 5,
};

export const MOCK_MISSING_PUNCH: MissingPunch = {
  count: 3,
  records: [
    { date: "2026-01-02", missing: "Time Out", timeIn: "09:15 AM" },
    { date: "2026-01-03", missing: "Time In", timeOut: "06:30 PM" },
    { date: "2026-01-06", missing: "Time Out", timeIn: "09:00 AM" },
  ],
  needsAction: true,
};

export const MOCK_OVERTIME: Overtime = {
  totalHours: 12.5,
  records: [
    { date: "2026-01-02", hours: 2.5, status: "approved" },
    { date: "2026-01-03", hours: 3, status: "approved" },
    { date: "2026-01-06", hours: 4, status: "pending" },
    { date: "2026-01-07", hours: 3, status: "pending" },
  ],
};

export const QUICK_ACTIONS: QuickAction[] = [
  {
    id: 1,
    label: "Apply Leave",
    action: "apply-leave",
    iconBg: "bg-primary/10 text-primary",
    icon: "📅",
  },
  {
    id: 2,
    label: "WFH Request",
    action: "wfh-request",
    iconBg: "bg-accent text-accent-foreground",
    icon: "🏠",
  },
  {
    id: 3,
    label: "Mark Attendance",
    action: "mark-attendance",
    iconBg: "bg-primary text-primary-foreground",
    icon: "✓",
  },
  {
    id: 4,
    label: "Regularize",
    action: "regularize",
    iconBg: "bg-destructive/10 text-destructive",
    icon: "⚠️",
  },
  {
    id: 5,
    label: "Timesheet",
    action: "timesheet",
    iconBg: "bg-muted text-muted-foreground",
    icon: "⏱️",
  },
  {
    id: 6,
    label: "Payslips",
    action: "payslips",
    iconBg: "bg-primary text-primary-foreground",
    icon: "💰",
  },
  {
    id: 7,
    label: "My Profile",
    action: "profile",
    iconBg: "bg-secondary text-secondary-foreground",
    icon: "👤",
  },
  {
    id: 8,
    label: "Documents",
    action: "documents",
    iconBg: "bg-accent text-accent-foreground",
    icon: "📄",
  },
];

export const MOCK_TODAY_SHIFT: TodayShift = {
  shiftName: "General Shift",
  startTime: "09:00 AM",
  endTime: "06:00 PM",
  workLocation: "Office",
  isMarked: true,
  markedAt: "09:12 AM",
};

export const MOCK_PENDING_APPROVALS: PendingApproval[] = [
  {
    id: 1,
    type: "Leave",
    description: "Annual Leave - 3 days",
    date: "Jan 15-17, 2026",
    status: "pending",
    daysAgo: 2,
  },
  {
    id: 2,
    type: "WFH",
    description: "Work From Home",
    date: "Jan 10, 2026",
    status: "pending",
    daysAgo: 1,
  },
];

export const MOCK_TEAM_AVAILABILITY: TeamMember[] = [
  { id: 1, name: "John Doe", status: "present", avatar: "JD", location: "Office" },
  { id: 2, name: "Alice Smith", status: "wfh", avatar: "AS", location: "Home" },
  { id: 3, name: "Mike Johnson", status: "leave", avatar: "MJ", leaveType: "Sick Leave" },
  { id: 4, name: "Emma Wilson", status: "present", avatar: "EW", location: "Office" },
  { id: 5, name: "David Brown", status: "present", avatar: "DB", location: "Office" },
  { id: 6, name: "Sarah Connor", status: "wfh", avatar: "SC", location: "Home" },
  { id: 7, name: "Tom Hardy", status: "present", avatar: "TH", location: "Office" },
  { id: 8, name: "Lisa Anderson", status: "leave", avatar: "LA", leaveType: "Annual Leave" },
  { id: 9, name: "Robert Chen", status: "present", avatar: "RC", location: "Office" },
  { id: 10, name: "Maria Garcia", status: "wfh", avatar: "MG", location: "Home" },
  { id: 11, name: "James Wilson", status: "present", avatar: "JW", location: "Office" },
  { id: 12, name: "Anna Taylor", status: "present", avatar: "AT", location: "Office" },
  { id: 13, name: "Chris Evans", status: "wfh", avatar: "CE", location: "Home" },
  { id: 14, name: "Nina Patel", status: "present", avatar: "NP", location: "Office" },
  { id: 15, name: "Kevin Lee", status: "leave", avatar: "KL", leaveType: "Casual Leave" },
  { id: 16, name: "Olivia Martinez", status: "present", avatar: "OM", location: "Office" },
  { id: 17, name: "Ryan Clark", status: "present", avatar: "RC", location: "Office" },
  { id: 18, name: "Sophie Turner", status: "wfh", avatar: "ST", location: "Home" },
  { id: 19, name: "Daniel Kim", status: "present", avatar: "DK", location: "Office" },
  { id: 20, name: "Jessica White", status: "present", avatar: "JW", location: "Office" },
];

// Aggregate mock data for convenience
export const MOCK_DASHBOARD_DATA: DashboardData = {
  employeeData: MOCK_EMPLOYEE_DATA,
  noticeBoard: MOCK_NOTICE_BOARD,
  projects: MOCK_PROJECTS,
  holidays: MOCK_HOLIDAYS,
  attendance: MOCK_ATTENDANCE,
  leaveBalance: MOCK_LEAVE_BALANCE,
  missingPunch: MOCK_MISSING_PUNCH,
  overtime: MOCK_OVERTIME,
  quickActions: QUICK_ACTIONS,
  todayShift: MOCK_TODAY_SHIFT,
  pendingApprovals: MOCK_PENDING_APPROVALS,
  teamAvailability: MOCK_TEAM_AVAILABILITY,
};
