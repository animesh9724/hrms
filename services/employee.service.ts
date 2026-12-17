import { employees, type Employee } from "@/data/employees";
import type { ServiceResponse, FilterParams } from "./types";

/**
 * Employee Service
 * Handles all employee-related data operations and business logic
 */
class EmployeeService {
  /**
   * Get all employees
   */
  async getAll(filters?: FilterParams): Promise<ServiceResponse<Employee[]>> {
    try {
      let result = [...employees];

      // Apply filters
      if (filters) {
        if (filters.companyId) {
          result = result.filter((emp) => emp.companyId === filters.companyId);
        }
        if (filters.departmentId) {
          result = result.filter((emp) => emp.departmentId === filters.departmentId);
        }
        if (filters.availability) {
          result = result.filter((emp) => emp.availability === filters.availability);
        }
        if (filters.search) {
          const searchLower = filters.search.toLowerCase();
          result = result.filter(
            (emp) =>
              emp.name.toLowerCase().includes(searchLower) ||
              emp.email.toLowerCase().includes(searchLower) ||
              emp.role.toLowerCase().includes(searchLower)
          );
        }
        if (filters.currentProject) {
          result = result.filter((emp) => emp.currentProject === filters.currentProject);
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
        error: error instanceof Error ? error.message : "Failed to fetch employees",
      };
    }
  }

  /**
   * Get employee by ID
   */
  async getById(id: string): Promise<ServiceResponse<Employee | null>> {
    try {
      const employee = employees.find((emp) => emp.id === id);
      return {
        data: employee || null,
        success: !!employee,
        message: employee ? undefined : "Employee not found",
      };
    } catch (error) {
      return {
        data: null,
        success: false,
        error: error instanceof Error ? error.message : "Failed to fetch employee",
      };
    }
  }

  /**
   * Get employees by company ID
   */
  async getByCompanyId(companyId: string): Promise<ServiceResponse<Employee[]>> {
    return this.getAll({ companyId });
  }

  /**
   * Get employees by department ID
   */
  async getByDepartmentId(departmentId: string): Promise<ServiceResponse<Employee[]>> {
    return this.getAll({ departmentId });
  }

  /**
   * Get employees by project ID
   */
  async getByProjectId(projectId: string): Promise<ServiceResponse<Employee[]>> {
    return this.getAll({ currentProject: projectId });
  }

  /**
   * Get employees by availability status
   */
  async getByAvailability(
    availability: Employee["availability"]
  ): Promise<ServiceResponse<Employee[]>> {
    return this.getAll({ availability });
  }

  /**
   * Search employees by name, email, or role
   */
  async search(query: string): Promise<ServiceResponse<Employee[]>> {
    return this.getAll({ search: query });
  }

  /**
   * Get team members for a supervisor (by project)
   */
  async getTeamMembers(projectId: string): Promise<ServiceResponse<Employee[]>> {
    if (projectId === "all") {
      return this.getAll();
    }
    return this.getByProjectId(projectId);
  }

  /**
   * Get employee statistics
   */
  async getStatistics(companyId?: string): Promise<ServiceResponse<{
    total: number;
    available: number;
    onLeave: number;
    wfh: number;
    unavailable: number;
  }>> {
    try {
      const response = companyId
        ? await this.getByCompanyId(companyId)
        : await this.getAll();

      if (!response.success) {
        throw new Error(response.error);
      }

      const employees = response.data;
      const stats = {
        total: employees.length,
        available: employees.filter((e) => e.availability === "available").length,
        onLeave: employees.filter((e) => e.availability === "on-leave").length,
        wfh: employees.filter((e) => e.availability === "wfh").length,
        unavailable: employees.filter((e) => e.availability === "unavailable").length,
      };

      return {
        data: stats,
        success: true,
      };
    } catch (error) {
      return {
        data: {
          total: 0,
          available: 0,
          onLeave: 0,
          wfh: 0,
          unavailable: 0,
        },
        success: false,
        error: error instanceof Error ? error.message : "Failed to get statistics",
      };
    }
  }
}

// Export singleton instance
export const employeeService = new EmployeeService();


