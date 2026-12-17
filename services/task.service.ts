import { sampleTasks } from "@/data/tasksData";
import type { Task } from "@/types/tasks";
import type { ServiceResponse, FilterParams } from "./types";

/**
 * Task Service
 * Handles all task-related data operations and business logic
 */
class TaskService {
  /**
   * Get all tasks
   */
  async getAll(filters?: FilterParams): Promise<ServiceResponse<Task[]>> {
    try {
      let result = [...sampleTasks];

      if (filters) {
        if (filters.employeeId) {
          // Would filter by assigned employee if that field exists
        }
        if (filters.project) {
          result = result.filter((task) => task.project === filters.project);
        }
        if (filters.status) {
          result = result.filter((task) => task.status === filters.status);
        }
        if (filters.priority) {
          result = result.filter((task) => task.priority === filters.priority);
        }
        if (filters.search) {
          const searchLower = filters.search.toLowerCase();
          result = result.filter((task) =>
            task.title.toLowerCase().includes(searchLower)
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
        error: error instanceof Error ? error.message : "Failed to fetch tasks",
      };
    }
  }

  /**
   * Get task by ID
   */
  async getById(id: string): Promise<ServiceResponse<Task | null>> {
    try {
      const task = sampleTasks.find((t) => t.id === id);
      return {
        data: task || null,
        success: !!task,
        message: task ? undefined : "Task not found",
      };
    } catch (error) {
      return {
        data: null,
        success: false,
        error: error instanceof Error ? error.message : "Failed to fetch task",
      };
    }
  }

  /**
   * Get tasks by status
   */
  async getByStatus(status: Task["status"]): Promise<ServiceResponse<Task[]>> {
    return this.getAll({ status });
  }

  /**
   * Get tasks by project
   */
  async getByProject(project: string): Promise<ServiceResponse<Task[]>> {
    return this.getAll({ project });
  }

  /**
   * Get task statistics
   */
  async getStatistics(): Promise<ServiceResponse<{
    total: number;
    completed: number;
    inProgress: number;
    pending: number;
    onHold: number;
  }>> {
    try {
      const response = await this.getAll();
      if (!response.success) {
        throw new Error(response.error);
      }

      const tasks = response.data;
      const stats = {
        total: tasks.length,
        completed: tasks.filter((t) => t.status === "completed").length,
        inProgress: tasks.filter((t) => t.status === "in-progress").length,
        pending: tasks.filter((t) => t.status === "pending").length,
        onHold: tasks.filter((t) => t.status === "on-hold").length,
      };

      return {
        data: stats,
        success: true,
      };
    } catch (error) {
      return {
        data: {
          total: 0,
          completed: 0,
          inProgress: 0,
          pending: 0,
          onHold: 0,
        },
        success: false,
        error: error instanceof Error ? error.message : "Failed to get statistics",
      };
    }
  }
}

// Export singleton instance
export const taskService = new TaskService();


