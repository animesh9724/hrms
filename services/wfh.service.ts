import { workFromHomeRequests } from "@/data/wfh-requests";
import type { ServiceResponse, FilterParams } from "./types";

export interface WFHRequest {
  id: string;
  companyId: string;
  employeeId: string;
  employeeName: string;
  date: string;
  reason: string;
  status: "pending" | "approved" | "rejected";
  appliedOn: string;
}

/**
 * WFH Service
 * Handles all work-from-home request data operations and business logic
 */
class WFHService {
  /**
   * Get all WFH requests
   */
  async getAll(filters?: FilterParams): Promise<ServiceResponse<WFHRequest[]>> {
    try {
      let result = [...workFromHomeRequests] as WFHRequest[];

      if (filters) {
        if (filters.employeeId) {
          result = result.filter((wfh) => wfh.employeeId === filters.employeeId);
        }
        if (filters.companyId) {
          result = result.filter((wfh) => wfh.companyId === filters.companyId);
        }
        if (filters.status) {
          result = result.filter((wfh) => wfh.status === filters.status);
        }
        if (filters.date) {
          result = result.filter((wfh) => wfh.date === filters.date);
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
        error: error instanceof Error ? error.message : "Failed to fetch WFH requests",
      };
    }
  }

  /**
   * Get WFH request by ID
   */
  async getById(id: string): Promise<ServiceResponse<WFHRequest | null>> {
    try {
      const wfh = workFromHomeRequests.find((w) => w.id === id) as WFHRequest | undefined;
      return {
        data: wfh || null,
        success: !!wfh,
        message: wfh ? undefined : "WFH request not found",
      };
    } catch (error) {
      return {
        data: null,
        success: false,
        error: error instanceof Error ? error.message : "Failed to fetch WFH request",
      };
    }
  }

  /**
   * Get WFH requests by employee ID
   */
  async getByEmployeeId(employeeId: string): Promise<ServiceResponse<WFHRequest[]>> {
    return this.getAll({ employeeId });
  }

  /**
   * Get pending WFH requests
   */
  async getPending(filters?: FilterParams): Promise<ServiceResponse<WFHRequest[]>> {
    return this.getAll({ ...filters, status: "pending" });
  }

  /**
   * Get WFH requests by project (for supervisor)
   */
  async getByProject(
    projectId: string,
    employeeIds: string[]
  ): Promise<ServiceResponse<WFHRequest[]>> {
    try {
      const response = await this.getPending();
      if (!response.success) {
        return response;
      }

      const projectWFH = response.data.filter((wfh) => employeeIds.includes(wfh.employeeId));

      return {
        data: projectWFH,
        success: true,
      };
    } catch (error) {
      return {
        data: [],
        success: false,
        error: error instanceof Error ? error.message : "Failed to fetch project WFH requests",
      };
    }
  }

  /**
   * Get WFH statistics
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

      const wfhRequests = response.data;
      const stats = {
        total: wfhRequests.length,
        pending: wfhRequests.filter((w) => w.status === "pending").length,
        approved: wfhRequests.filter((w) => w.status === "approved").length,
        rejected: wfhRequests.filter((w) => w.status === "rejected").length,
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
export const wfhService = new WFHService();


