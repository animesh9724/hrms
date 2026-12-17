import { leaves } from "@/data/leaves";
import type { ServiceResponse, FilterParams } from "./types";

export interface LeaveApplication {
  id: string;
  companyId: string;
  employeeId: string;
  employeeName: string;
  leaveType: string;
  fromDate: string;
  toDate: string;
  status: "pending" | "approved" | "rejected";
  reason: string;
  appliedOn: string;
}

/**
 * Leave Service
 * Handles all leave-related data operations and business logic
 */
class LeaveService {
  /**
   * Get all leave applications
   */
  async getAll(filters?: FilterParams): Promise<ServiceResponse<LeaveApplication[]>> {
    try {
      let result = [...leaves] as LeaveApplication[];

      if (filters) {
        if (filters.employeeId) {
          result = result.filter((leave) => leave.employeeId === filters.employeeId);
        }
        if (filters.companyId) {
          result = result.filter((leave) => leave.companyId === filters.companyId);
        }
        if (filters.status) {
          result = result.filter((leave) => leave.status === filters.status);
        }
        if (filters.leaveType) {
          result = result.filter((leave) => leave.leaveType === filters.leaveType);
        }
        if (filters.startDate && filters.endDate) {
          result = result.filter(
            (leave) =>
              (leave.fromDate >= filters.startDate && leave.fromDate <= filters.endDate) ||
              (leave.toDate >= filters.startDate && leave.toDate <= filters.endDate)
          );
        }
      }

      return {
        data: result,
        success: true,
      };
    } catch (error) {
      return {
        data: [],
        success: false,
        error: error instanceof Error ? error.message : "Failed to fetch leaves",
      };
    }
  }

  /**
   * Get leave application by ID
   */
  async getById(id: string): Promise<ServiceResponse<LeaveApplication | null>> {
    try {
      const leave = leaves.find((l) => l.id === id) as LeaveApplication | undefined;
      return {
        data: leave || null,
        success: !!leave,
        message: leave ? undefined : "Leave application not found",
      };
    } catch (error) {
      return {
        data: null,
        success: false,
        error: error instanceof Error ? error.message : "Failed to fetch leave",
      };
    }
  }

  /**
   * Get leaves by employee ID
   */
  async getByEmployeeId(employeeId: string): Promise<ServiceResponse<LeaveApplication[]>> {
    return this.getAll({ employeeId });
  }

  /**
   * Get pending leaves
   */
  async getPending(filters?: FilterParams): Promise<ServiceResponse<LeaveApplication[]>> {
    return this.getAll({ ...filters, status: "pending" });
  }

  /**
   * Get leaves by project (for supervisor)
   */
  async getByProject(
    projectId: string,
    employeeIds: string[]
  ): Promise<ServiceResponse<LeaveApplication[]>> {
    try {
      const response = await this.getPending();
      if (!response.success) {
        return response;
      }

      const projectLeaves = response.data.filter((leave) =>
        employeeIds.includes(leave.employeeId)
      );

      return {
        data: projectLeaves,
        success: true,
      };
    } catch (error) {
      return {
        data: [],
        success: false,
        error: error instanceof Error ? error.message : "Failed to fetch project leaves",
      };
    }
  }

  /**
   * Get leave statistics
   */
  async getStatistics(employeeId?: string): Promise<ServiceResponse<{
    total: number;
    pending: number;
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

      const leaves = response.data;
      const stats = {
        total: leaves.length,
        pending: leaves.filter((l) => l.status === "pending").length,
        approved: leaves.filter((l) => l.status === "approved").length,
        rejected: leaves.filter((l) => l.status === "rejected").length,
      };

      return {
        data: stats,
        success: true,
      };
    } catch (error) {
      return {
        data: {
          total: 0,
          pending: 0,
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
export const leaveService = new LeaveService();


