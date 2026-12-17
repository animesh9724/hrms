import { contactQueries } from "@/data/contactQueries";
import type { ContactQuery } from "@/types/company";
import type { ServiceResponse, FilterParams } from "./types";

/**
 * Contact Query Service
 * Handles all contact query-related data operations and business logic
 */
class ContactQueryService {
  /**
   * Get all contact queries
   */
  async getAll(filters?: FilterParams): Promise<ServiceResponse<ContactQuery[]>> {
    try {
      let result = [...contactQueries];

      if (filters) {
        if (filters.status) {
          result = result.filter((query) => query.status === filters.status);
        }
        if (filters.search) {
          const searchLower = filters.search.toLowerCase();
          result = result.filter(
            (query) =>
              query.companyName.toLowerCase().includes(searchLower) ||
              query.contactPerson.toLowerCase().includes(searchLower) ||
              query.email.toLowerCase().includes(searchLower)
          );
        }
      }

      // Sort by submission date (newest first)
      result.sort(
        (a, b) =>
          new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
      );

      return {
        data: result,
        success: true,
      };
    } catch (error) {
      return {
        data: [],
        success: false,
        error: error instanceof Error ? error.message : "Failed to fetch contact queries",
      };
    }
  }

  /**
   * Get contact query by ID
   */
  async getById(id: string): Promise<ServiceResponse<ContactQuery | null>> {
    try {
      const query = contactQueries.find((q) => q.id === id);
      return {
        data: query || null,
        success: !!query,
        message: query ? undefined : "Contact query not found",
      };
    } catch (error) {
      return {
        data: null,
        success: false,
        error: error instanceof Error ? error.message : "Failed to fetch contact query",
      };
    }
  }

  /**
   * Get contact queries by status
   */
  async getByStatus(status: ContactQuery["status"]): Promise<ServiceResponse<ContactQuery[]>> {
    return this.getAll({ status });
  }

  /**
   * Get contact query statistics
   */
  async getStatistics(): Promise<ServiceResponse<{
    total: number;
    new: number;
    inProgress: number;
    resolved: number;
  }>> {
    try {
      const response = await this.getAll();
      if (!response.success) {
        throw new Error(response.error);
      }

      const queries = response.data;
      const stats = {
        total: queries.length,
        new: queries.filter((q) => q.status === "new").length,
        inProgress: queries.filter((q) => q.status === "in-progress").length,
        resolved: queries.filter((q) => q.status === "resolved").length,
      };

      return {
        data: stats,
        success: true,
      };
    } catch (error) {
      return {
        data: {
          total: 0,
          new: 0,
          inProgress: 0,
          resolved: 0,
        },
        success: false,
        error: error instanceof Error ? error.message : "Failed to get statistics",
      };
    }
  }
}

// Export singleton instance
export const contactQueryService = new ContactQueryService();


