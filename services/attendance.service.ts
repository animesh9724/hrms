import { attendanceRecords } from "@/data/new-employee-attendance";
import { employeeService } from "./employee.service";
import { departmentService } from "./department.service";
import { companyService } from "./company.service";
import type { AttendanceRecord, AttendanceStatus } from "@/types/new-attendance";
import type { EmployeeAttendanceView } from "@/types/new-attendance";
import type { ServiceResponse, FilterParams } from "./types";

// Extended type for UI display with joined data
export interface AttendanceRecordWithDetails extends AttendanceRecord {
  employeeName?: string;
  departmentName?: string;
  companyName?: string;
}

export interface DailyAttendanceEntry {
  date: string;
  status: AttendanceStatus;
  checkIn?: string;
  checkOut?: string;
  totalHours?: number;
}

/**
 * Attendance Service
 * Handles all attendance-related data operations and business logic
 */
class AttendanceService {
  /**
   * Get all attendance records with joined employee/department/company data
   */
  async getAll(filters?: FilterParams): Promise<ServiceResponse<AttendanceRecordWithDetails[]>> {
    try {
      let result = [...attendanceRecords];

      if (filters) {
        if (filters.employeeId) {
          result = result.filter((record) => record.employeeId === filters.employeeId);
        }
        if (filters.status) {
          result = result.filter((record) => record.status === filters.status);
        }
        if (filters.date) {
          result = result.filter((record) => record.date === filters.date);
        }
        if (filters.startDate && filters.endDate) {
          result = result.filter(
            (record) => record.date >= filters.startDate && record.date <= filters.endDate
          );
        }
        if (filters.departmentId) {
          result = result.filter((record) => record.departmentId === filters.departmentId);
        }
        if (filters.companyId) {
          result = result.filter((record) => record.companyId === filters.companyId);
        }
      }

      // Join with employee, department, and company data
      const [employeesResponse, departmentsResponse, companiesResponse] = await Promise.all([
        employeeService.getAll(),
        departmentService.getAll(),
        companyService.getAll(),
      ]);

      const employees = employeesResponse.success ? employeesResponse.data : [];
      const departments = departmentsResponse.success ? departmentsResponse.data : [];
      const companies = companiesResponse.success ? companiesResponse.data : [];

      const resultWithDetails: AttendanceRecordWithDetails[] = result.map((record) => {
        const employee = employees.find((e) => e.id === record.employeeId);
        const department = departments.find((d) => d.id === record.departmentId);
        const company = companies.find((c) => c.id === record.companyId);

        return {
          ...record,
          employeeName: employee?.name,
          departmentName: department?.name,
          companyName: company?.name,
        };
      });

      return {
        data: resultWithDetails,
        success: true,
      };
    } catch (error) {
      return {
        data: [],
        success: false,
        error: error instanceof Error ? error.message : "Failed to fetch attendance",
      };
    }
  }

  /**
   * Get attendance records for a specific employee
   */
  async getByEmployeeId(
    employeeId: string,
    filters?: FilterParams
  ): Promise<ServiceResponse<AttendanceRecordWithDetails[]>> {
    return this.getAll({ ...filters, employeeId });
  }

  /**
   * Get today's attendance entry for an employee
   */
  async getTodayEntry(employeeId: string): Promise<ServiceResponse<DailyAttendanceEntry | null>> {
    try {
      const today = new Date().toISOString().split("T")[0];
      const response = await this.getByEmployeeId(employeeId, { date: today });

      if (!response.success || response.data.length === 0) {
        return {
          data: null,
          success: true,
        };
      }

      const record = response.data[0];
      return {
        data: {
          date: record.date,
          status: record.status,
          checkIn: record.checkIn,
          checkOut: record.checkOut,
          totalHours: record.totalHours,
        },
        success: true,
      };
    } catch (error) {
      return {
        data: null,
        success: false,
        error: error instanceof Error ? error.message : "Failed to fetch today's entry",
      };
    }
  }

  /**
   * Get attendance records filtered by status
   */
  async getByStatus(
    employeeId: string,
    status: AttendanceStatus | "all"
  ): Promise<ServiceResponse<AttendanceRecordWithDetails[]>> {
    if (status === "all") {
      return this.getByEmployeeId(employeeId);
    }
    return this.getByEmployeeId(employeeId, { status });
  }

  /**
   * Get attendance calendar view for admin
   */
  async getCalendarView(
    filters: {
      employeeName?: string;
      departmentId?: string;
      month: string;
      year: string;
    }
  ): Promise<ServiceResponse<EmployeeAttendanceView[]>> {
    try {
      const { month, year, employeeName, departmentId } = filters;
      const selectedMonth = `${year}-${month.padStart(2, "0")}`;

      // Get all employees and departments
      const [employeesResponse, departmentsResponse] = await Promise.all([
        employeeService.getAll(),
        departmentService.getAll(),
      ]);

      if (!employeesResponse.success || !departmentsResponse.success) {
        throw new Error("Failed to fetch employees or departments");
      }

      const employees = employeesResponse.data;
      const departments = departmentsResponse.data;

      // Filter employees based on filters
      let filteredEmployees = employees;
      if (employeeName) {
        filteredEmployees = filteredEmployees.filter((emp) =>
          emp.name.toLowerCase().includes(employeeName.toLowerCase())
        );
      }
      if (departmentId) {
        filteredEmployees = filteredEmployees.filter(
          (emp) => emp.departmentId === departmentId
        );
      }

      // Get attendance records for the selected month
      const monthRecords = attendanceRecords.filter((record) =>
        record.date.startsWith(selectedMonth)
      );

      // Create attendance view for each filtered employee
      const viewData: EmployeeAttendanceView[] = filteredEmployees.map((employee) => {
        const department = departments.find((d) => d.id === employee.departmentId);
        const employeeAttendance: Record<string, AttendanceStatus> = {};

        // Get all attendance records for this employee for the selected month
        const employeeRecords = monthRecords.filter(
          (record) => record.employeeId === employee.id
        );

        // Create attendance map
        employeeRecords.forEach((record) => {
          employeeAttendance[record.date] = record.status;
        });

        return {
          employeeId: employee.id,
          employeeName: employee.name,
          companyId: employee.companyId,
          departmentId: employee.departmentId,
          departmentName: department?.name || "Unknown",
          attendance: employeeAttendance,
        };
      });

      return {
        data: viewData,
        success: true,
      };
    } catch (error) {
      return {
        data: [],
        success: false,
        error: error instanceof Error ? error.message : "Failed to fetch calendar view",
      };
    }
  }

  /**
   * Get attendance statistics for an employee
   */
  async getEmployeeStatistics(
    employeeId: string,
    startDate?: string,
    endDate?: string
  ): Promise<ServiceResponse<{
    present: number;
    absent: number;
    late: number;
    wfh: number;
    leave: number;
    totalWorkingDays: number;
    attendancePercentage: number;
  }>> {
    try {
      const filters: FilterParams = { employeeId };
      if (startDate && endDate) {
        filters.startDate = startDate;
        filters.endDate = endDate;
      }

      const response = await this.getAll(filters);
      if (!response.success) {
        throw new Error(response.error);
      }

      const records = response.data;
      const stats = {
        present: records.filter((r) => r.status === "present").length,
        absent: records.filter((r) => r.status === "absent").length,
        late: 0, // Would need additional logic to determine late arrivals
        wfh: records.filter((r) => r.status === "wfh").length,
        leave: records.filter((r) => r.status === "leave").length,
        totalWorkingDays: records.filter(
          (r) => r.status !== "weekend" && r.status !== "holiday"
        ).length,
        attendancePercentage: 0,
      };

      stats.attendancePercentage =
        stats.totalWorkingDays > 0
          ? Math.round((stats.present / stats.totalWorkingDays) * 100 * 100) / 100
          : 0;

      return {
        data: stats,
        success: true,
      };
    } catch (error) {
      return {
        data: {
          present: 0,
          absent: 0,
          late: 0,
          wfh: 0,
          leave: 0,
          totalWorkingDays: 0,
          attendancePercentage: 0,
        },
        success: false,
        error: error instanceof Error ? error.message : "Failed to get statistics",
      };
    }
  }
}

// Export singleton instance
export const attendanceService = new AttendanceService();

