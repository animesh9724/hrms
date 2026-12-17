# Service Layer Documentation

## Overview

The service layer provides a clean abstraction for data access and business logic throughout the HRMS application. It separates concerns between UI components and data operations, making the codebase more maintainable and testable.

## Architecture

### Service Pattern
- **Singleton Pattern**: Each service is exported as a singleton instance
- **Async/Await Ready**: All methods return Promises, ready for API integration
- **Consistent Response Format**: All methods return `ServiceResponse<T>` with success/error handling
- **Type-Safe**: Full TypeScript support with proper typing

### Service Response Format

```typescript
interface ServiceResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  error?: string;
}
```

## Available Services

### 1. Employee Service (`employeeService`)
- `getAll(filters?)` - Get all employees with optional filtering
- `getById(id)` - Get employee by ID
- `getByCompanyId(companyId)` - Get employees by company
- `getByDepartmentId(departmentId)` - Get employees by department
- `getByProjectId(projectId)` - Get employees by project
- `getByAvailability(availability)` - Get employees by availability status
- `search(query)` - Search employees by name, email, or role
- `getTeamMembers(projectId)` - Get team members for a project
- `getStatistics(companyId?)` - Get employee statistics

### 2. Attendance Service (`attendanceService`)
- `getAll(filters?)` - Get all attendance records
- `getByEmployeeId(employeeId, filters?)` - Get attendance for an employee
- `getTodayEntry(employeeId)` - Get today's attendance entry
- `getByStatus(employeeId, status)` - Get attendance filtered by status
- `getCalendarView(filters)` - Get calendar view for admin
- `getEmployeeStatistics(employeeId, startDate?, endDate?)` - Get attendance statistics

### 3. Leave Service (`leaveService`)
- `getAll(filters?)` - Get all leave applications
- `getById(id)` - Get leave application by ID
- `getByEmployeeId(employeeId)` - Get leaves for an employee
- `getPending(filters?)` - Get pending leave requests
- `getByProject(projectId, employeeIds)` - Get leaves for a project team
- `getStatistics(employeeId?)` - Get leave statistics

### 4. Project Service (`projectService`)
- `getAll(filters?)` - Get all projects
- `getById(id)` - Get project by ID
- `getByEmployeeId(employeeId)` - Get projects for an employee
- `getBySupervisorId(supervisorId)` - Get projects for a supervisor
- `getByStatus(status)` - Get projects by status
- `getStatistics(companyId?)` - Get project statistics

### 5. Task Service (`taskService`)
- `getAll(filters?)` - Get all tasks
- `getById(id)` - Get task by ID
- `getByStatus(status)` - Get tasks by status
- `getByProject(project)` - Get tasks for a project
- `getStatistics()` - Get task statistics

### 6. WFH Service (`wfhService`)
- `getAll(filters?)` - Get all WFH requests
- `getById(id)` - Get WFH request by ID
- `getByEmployeeId(employeeId)` - Get WFH requests for an employee
- `getPending(filters?)` - Get pending WFH requests
- `getByProject(projectId, employeeIds)` - Get WFH requests for a project team
- `getStatistics(employeeId?)` - Get WFH statistics

### 7. Department Service (`departmentService`)
- `getAll(filters?)` - Get all departments
- `getById(id)` - Get department by ID
- `getByCompanyId(companyId)` - Get departments by company
- `getStatistics(companyId?)` - Get department statistics

### 8. Company Service (`companyService`)
- `getAll(filters?)` - Get all companies
- `getById(id)` - Get company by ID
- `getByStatus(status)` - Get companies by status
- `getStatistics()` - Get company statistics

### 9. Leave Type Service (`leaveTypeService`)
- `getAll(filters?)` - Get all leave types
- `getById(id)` - Get leave type by ID
- `getByCompanyId(companyId)` - Get leave types by company
- `getActive(filters?)` - Get active leave types

### 10. Holiday Service (`holidayService`)
- `getAll(filters?)` - Get all holidays
- `getById(id)` - Get holiday by ID
- `getByCompanyId(companyId)` - Get holidays by company
- `getUpcoming(companyId?, limit?)` - Get upcoming holidays

### 11. Timesheet Service (`timesheetService`)
- `getAll(filters?)` - Get all timesheets
- `getById(id)` - Get timesheet by ID
- `getByEmployeeId(employeeId)` - Get timesheets for an employee
- `getByProjectId(projectId)` - Get timesheets for a project
- `getStatistics(employeeId?)` - Get timesheet statistics

### 12. Contact Query Service (`contactQueryService`)
- `getAll(filters?)` - Get all contact queries
- `getById(id)` - Get contact query by ID
- `getByStatus(status)` - Get queries by status
- `getStatistics()` - Get query statistics

## Usage Examples

### Basic Usage

```typescript
import { employeeService } from "@/services";

// Get all employees
const response = await employeeService.getAll();
if (response.success) {
  console.log(response.data);
}

// Get employee by ID
const employeeResponse = await employeeService.getById("E-201");
if (employeeResponse.success && employeeResponse.data) {
  console.log(employeeResponse.data);
}
```

### With Filters

```typescript
// Get employees by department
const deptEmployees = await employeeService.getAll({
  departmentId: "D-01",
  availability: "available"
});

// Get pending leaves
const pendingLeaves = await leaveService.getPending({
  companyId: "C-101"
});
```

### In React Components

```typescript
"use client";

import { useEffect, useState } from "react";
import { projectService } from "@/services";

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    projectService.getAll().then((response) => {
      if (response.success) {
        setProjects(response.data);
      }
    });
  }, []);

  return <div>{/* Render projects */}</div>;
}
```

## Benefits

1. **Separation of Concerns**: UI components don't need to know about data structure
2. **Easy API Migration**: When ready to connect to APIs, only services need to change
3. **Consistent Error Handling**: All services follow the same error handling pattern
4. **Type Safety**: Full TypeScript support prevents runtime errors
5. **Testability**: Services can be easily mocked for testing
6. **Reusability**: Business logic is centralized and reusable

## Future Enhancements

When integrating with APIs:
1. Replace direct data imports with API calls
2. Add caching layer if needed
3. Add request/response interceptors
4. Add retry logic for failed requests
5. Add loading states management


