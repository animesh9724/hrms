import { departments } from "@/data/departments";
import type { Department } from "@/types/department";
import type { ServiceResponse, FilterParams } from "./types";

/**
 * Department Service
 * Handles all department-related data operations and business logic
 */
class DepartmentService {
  /**
   * Get all departments
   */
  async getAll(filters?: FilterParams): Promise<ServiceResponse<Department[]>> {
    try {
      let result = [...departments];

      if (filters) {
        if (filters.companyId) {
          result = result.filter((dept) => dept.companyId === filters.companyId);
        }
        if (filters.search) {
          const searchLower = filters.search.toLowerCase();
          result = result.filter((dept) =>
            dept.name.toLowerCase().includes(searchLower)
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
        error: error instanceof Error ? error.message : "Failed to fetch departments",
      };
    }
  }

  /**
   * Get department by ID
   */
  async getById(id: string): Promise<ServiceResponse<Department | null>> {
    try {
      const department = departments.find((d) => d.id === id);
      return {
        data: department || null,
        success: !!department,
        message: department ? undefined : "Department not found",
      };
    } catch (error) {
      return {
        data: null,
        success: false,
        error: error instanceof Error ? error.message : "Failed to fetch department",
      };
    }
  }

  /**
   * Get departments by company ID
   */
  async getByCompanyId(companyId: string): Promise<ServiceResponse<Department[]>> {
    return this.getAll({ companyId });
  }

  /**
   * Get department statistics
   */
  async getStatistics(companyId?: string): Promise<ServiceResponse<{
    total: number;
    totalDesignations: number;
  }>> {
    try {
      const response = companyId
        ? await this.getByCompanyId(companyId)
        : await this.getAll();

      if (!response.success) {
        throw new Error(response.error);
      }

      const departments = response.data;
      const totalDesignations = departments.reduce(
        (sum, dept) => sum + (dept.designations?.length || 0),
        0
      );

      return {
        data: {
          total: departments.length,
          totalDesignations,
        },
        success: true,
      };
    } catch (error) {
      return {
        data: {
          total: 0,
          totalDesignations: 0,
        },
        success: false,
        error: error instanceof Error ? error.message : "Failed to get statistics",
      };
    }
  }
}

// Export singleton instance
export const departmentService = new DepartmentService();


