import { projects } from "data/projects";
import type { ServiceResponse, FilterParams } from "./types";

export interface Project {
  id: string;
  companyId: string;
  name: string;
  description: string;
  startDate: string;
  endDate: string;
  status: "ongoing" | "completed" | "delayed" | "on-hold";
  progress: number;
  supervisor: string;
  teamMembers: string[];
  priority: "low" | "medium" | "high" | "urgent";
  client: string;
}

/**
 * Project Service
 * Handles all project-related data operations and business logic
 */
class ProjectService {
  /**
   * Get all projects
   */
  async getAll(filters?: FilterParams): Promise<ServiceResponse<Project[]>> {
    try {
      let result = [...projects] as Project[];

      if (filters) {
        if (filters.companyId) {
          result = result.filter((project) => project.companyId === filters.companyId);
        }
        if (filters.status) {
          result = result.filter((project) => project.status === filters.status);
        }
        if (filters.supervisor) {
          result = result.filter((project) => project.supervisor === filters.supervisor);
        }
        if (filters.employeeId) {
          result = result.filter((project) =>
            project.teamMembers.includes(filters.employeeId)
          );
        }
        if (filters.priority) {
          result = result.filter((project) => project.priority === filters.priority);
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
        error: error instanceof Error ? error.message : "Failed to fetch projects",
      };
    }
  }

  /**
   * Get project by ID
   */
  async getById(id: string): Promise<ServiceResponse<Project | null>> {
    try {
      const project = projects.find((p) => p.id === id) as Project | undefined;
      return {
        data: project || null,
        success: !!project,
        message: project ? undefined : "Project not found",
      };
    } catch (error) {
      return {
        data: null,
        success: false,
        error: error instanceof Error ? error.message : "Failed to fetch project",
      };
    }
  }

  /**
   * Get projects by employee ID
   */
  async getByEmployeeId(employeeId: string): Promise<ServiceResponse<Project[]>> {
    return this.getAll({ employeeId });
  }

  /**
   * Get projects by supervisor ID
   */
  async getBySupervisorId(supervisorId: string): Promise<ServiceResponse<Project[]>> {
    return this.getAll({ supervisor: supervisorId });
  }

  /**
   * Get projects by status
   */
  async getByStatus(status: Project["status"]): Promise<ServiceResponse<Project[]>> {
    return this.getAll({ status });
  }

  /**
   * Get project statistics
   */
  async getStatistics(companyId?: string): Promise<ServiceResponse<{
    total: number;
    ongoing: number;
    completed: number;
    delayed: number;
    onHold: number;
  }>> {
    try {
      const response = companyId ? await this.getAll({ companyId }) : await this.getAll();

      if (!response.success) {
        throw new Error(response.error);
      }

      const projects = response.data;
      const stats = {
        total: projects.length,
        ongoing: projects.filter((p) => p.status === "ongoing").length,
        completed: projects.filter((p) => p.status === "completed").length,
        delayed: projects.filter((p) => p.status === "delayed").length,
        onHold: projects.filter((p) => p.status === "on-hold").length,
      };

      return {
        data: stats,
        success: true,
      };
    } catch (error) {
      return {
        data: {
          total: 0,
          ongoing: 0,
          completed: 0,
          delayed: 0,
          onHold: 0,
        },
        success: false,
        error: error instanceof Error ? error.message : "Failed to get statistics",
      };
    }
  }
}

// Export singleton instance
export const projectService = new ProjectService();


