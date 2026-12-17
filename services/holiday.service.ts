import { holidays } from "@/data/holidays";
import type { ServiceResponse, FilterParams } from "./types";

export interface Holiday {
  id: string;
  companyId: string;
  name: string;
  date: string;
}

/**
 * Holiday Service
 * Handles all holiday-related data operations and business logic
 */
class HolidayService {
  /**
   * Get all holidays
   */
  async getAll(filters?: FilterParams): Promise<ServiceResponse<Holiday[]>> {
    try {
      let result = [...holidays] as Holiday[];

      if (filters) {
        if (filters.companyId) {
          result = result.filter((holiday) => holiday.companyId === filters.companyId);
        }
        if (filters.year) {
          result = result.filter((holiday) => holiday.date.startsWith(filters.year));
        }
        if (filters.startDate && filters.endDate) {
          result = result.filter(
            (holiday) => holiday.date >= filters.startDate && holiday.date <= filters.endDate
          );
        }
      }

      // Sort by date
      result.sort((a, b) => a.date.localeCompare(b.date));

      return {
        data: result,
        success: true,
      };
    } catch (error) {
      return {
        data: [],
        success: false,
        error: error instanceof Error ? error.message : "Failed to fetch holidays",
      };
    }
  }

  /**
   * Get holiday by ID
   */
  async getById(id: string): Promise<ServiceResponse<Holiday | null>> {
    try {
      const holiday = holidays.find((h) => h.id === id) as Holiday | undefined;
      return {
        data: holiday || null,
        success: !!holiday,
        message: holiday ? undefined : "Holiday not found",
      };
    } catch (error) {
      return {
        data: null,
        success: false,
        error: error instanceof Error ? error.message : "Failed to fetch holiday",
      };
    }
  }

  /**
   * Get holidays by company ID
   */
  async getByCompanyId(companyId: string): Promise<ServiceResponse<Holiday[]>> {
    return this.getAll({ companyId });
  }

  /**
   * Get upcoming holidays
   */
  async getUpcoming(
    companyId?: string,
    limit: number = 10
  ): Promise<ServiceResponse<Holiday[]>> {
    try {
      const today = new Date().toISOString().split("T")[0];
      const filters: FilterParams = { startDate: today };
      if (companyId) {
        filters.companyId = companyId;
      }

      const response = await this.getAll(filters);
      if (!response.success) {
        return response;
      }

      const upcoming = response.data.slice(0, limit);
      return {
        data: upcoming,
        success: true,
      };
    } catch (error) {
      return {
        data: [],
        success: false,
        error: error instanceof Error ? error.message : "Failed to fetch upcoming holidays",
      };
    }
  }
}

// Export singleton instance
export const holidayService = new HolidayService();


