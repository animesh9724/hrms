import { timesheets } from "@/data/employee-timesheet";
import type { ServiceResponse, FilterParams } from "./types";

export interface Timesheet {
  id: string;
  companyId: string;
  employeeId: string;
  employeeName: string;
  projectId: string;
  projectName: string;
  date: string;
  hours: number;
  taskDescription: string;
  status: "submitted" | "approved" | "rejected";
}

/**
 * Timesheet Service
 * Handles all timesheet-related data operations and business logic
 */
class TimesheetService {
  /**
   * Get all timesheets
   */
  async getAll(filters?: FilterParams): Promise<ServiceResponse<Timesheet[]>> {
    try {
      let result = [...timesheets] as Timesheet[];

      if (filters) {
        if (filters.employeeId) {
          result = result.filter((ts) => ts.employeeId === filters.employeeId);
        }
        if (filters.companyId) {
          result = result.filter((ts) => ts.companyId === filters.companyId);
        }
        if (filters.projectId) {
          result = result.filter((ts) => ts.projectId === filters.projectId);
        }
        if (filters.status) {
          result = result.filter((ts) => ts.status === filters.status);
        }
        if (filters.date) {
          result = result.filter((ts) => ts.date === filters.date);
        }
        if (filters.startDate && filters.endDate) {
          result = result.filter(
            (ts) => ts.date >= filters.startDate && ts.date <= filters.endDate
          );
        }
      }

      // Sort by date (newest first)
      result.sort((a, b) => b.date.localeCompare(a.date));

      return {
        data: result,
        success: true,
      };
    } catch (error) {
      return {
        data: [],
        success: false,
        error: error instanceof Error ? error.message : "Failed to fetch timesheets",
      };
    }
  }

  /**
   * Get timesheet by ID
   */
  async getById(id: string): Promise<ServiceResponse<Timesheet | null>> {
    try {
      const timesheet = timesheets.find((ts) => ts.id === id) as Timesheet | undefined;
      return {
        data: timesheet || null,
        success: !!timesheet,
        message: timesheet ? undefined : "Timesheet not found",
      };
    } catch (error) {
      return {
        data: null,
        success: false,
        error: error instanceof Error ? error.message : "Failed to fetch timesheet",
      };
    }
  }

  /**
   * Get timesheets by employee ID
   */
  async getByEmployeeId(employeeId: string): Promise<ServiceResponse<Timesheet[]>> {
    return this.getAll({ employeeId });
  }

  /**
   * Get timesheets by project ID
   */
  async getByProjectId(projectId: string): Promise<ServiceResponse<Timesheet[]>> {
    return this.getAll({ projectId });
  }

  /**
   * Get timesheet statistics
   */
  async getStatistics(employeeId?: string): Promise<ServiceResponse<{
    total: number;
    totalHours: number;
    submitted: number;
    approved: number;
    rejected: number;
  }>> {
    try {
      const response = employeeId
        ? await this.getByEmployeeId(employeeId)
        : await this.getAll();

      if (!response.success) {
        throw new Error(response.error);
      }

      const timesheets = response.data;
      const stats = {
        total: timesheets.length,
        totalHours: timesheets.reduce((sum, ts) => sum + ts.hours, 0),
        submitted: timesheets.filter((ts) => ts.status === "submitted").length,
        approved: timesheets.filter((ts) => ts.status === "approved").length,
        rejected: timesheets.filter((ts) => ts.status === "rejected").length,
      };

      return {
        data: stats,
        success: true,
      };
    } catch (error) {
      return {
        data: {
          total: 0,
          totalHours: 0,
          submitted: 0,
          approved: 0,
          rejected: 0,
        },
        success: false,
        error: error instanceof Error ? error.message : "Failed to get statistics",
      };
    }
  }
}

// Export singleton instance
export const timesheetService = new TimesheetService();


