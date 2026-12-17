import { leaveTypes } from "@/data/leave-types";
import type { LeaveType } from "@/types/leaveType";
import type { ServiceResponse, FilterParams } from "./types";

/**
 * Leave Type Service
 * Handles all leave type-related data operations and business logic
 */
class LeaveTypeService {
  /**
   * Get all leave types
   */
  async getAll(filters?: FilterParams): Promise<ServiceResponse<LeaveType[]>> {
    try {
      let result = [...leaveTypes];

      if (filters) {
        if (filters.companyId) {
          result = result.filter((lt) => lt.companyId === filters.companyId);
        }
        if (filters.isActive !== undefined) {
          result = result.filter((lt) => lt.isActive === filters.isActive);
        }
        if (filters.search) {
          const searchLower = filters.search.toLowerCase();
          result = result.filter(
            (lt) =>
              lt.name.toLowerCase().includes(searchLower) ||
              lt.description?.toLowerCase().includes(searchLower)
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
        error: error instanceof Error ? error.message : "Failed to fetch leave types",
      };
    }
  }

  /**
   * Get leave type by ID
   */
  async getById(id: string): Promise<ServiceResponse<LeaveType | null>> {
    try {
      const leaveType = leaveTypes.find((lt) => lt.id === id);
      return {
        data: leaveType || null,
        success: !!leaveType,
        message: leaveType ? undefined : "Leave type not found",
      };
    } catch (error) {
      return {
        data: null,
        success: false,
        error: error instanceof Error ? error.message : "Failed to fetch leave type",
      };
    }
  }

  /**
   * Get leave types by company ID
   */
  async getByCompanyId(companyId: string): Promise<ServiceResponse<LeaveType[]>> {
    return this.getAll({ companyId, isActive: true });
  }

  /**
   * Get active leave types
   */
  async getActive(filters?: FilterParams): Promise<ServiceResponse<LeaveType[]>> {
    return this.getAll({ ...filters, isActive: true });
  }
}

// Export singleton instance
export const leaveTypeService = new LeaveTypeService();


