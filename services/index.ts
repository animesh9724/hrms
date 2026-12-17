/**
 * Service Layer Index
 * Centralized export for all services
 */

export * from "./types";
export { employeeService } from "./employee.service";
export { attendanceService, type AttendanceRecordWithDetails } from "./attendance.service";
export { leaveService } from "./leave.service";
export { projectService } from "./project.service";
export { taskService } from "./task.service";
export { wfhService } from "./wfh.service";
export { departmentService } from "./department.service";
export { companyService } from "./company.service";
export { leaveTypeService } from "./leaveType.service";
export { holidayService } from "./holiday.service";
export { timesheetService } from "./timesheet.service";
export { contactQueryService } from "./contactQuery.service";

// Re-export types from services
export type { LeaveApplication } from "./leave.service";
export type { WFHRequest } from "./wfh.service";
export type { Holiday } from "./holiday.service";
export type { Timesheet } from "./timesheet.service";

