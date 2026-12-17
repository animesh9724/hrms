import { companies } from "@/data/company";
import type { Company } from "@/types/company";
import type { ServiceResponse, FilterParams } from "./types";

/**
 * Company Service
 * Handles all company-related data operations and business logic
 */
class CompanyService {
  /**
   * Get all companies
   */
  async getAll(filters?: FilterParams): Promise<ServiceResponse<Company[]>> {
    try {
      let result = [...companies];

      if (filters) {
        if (filters.status) {
          result = result.filter((company) => company.status === filters.status);
        }
        if (filters.subscription) {
          result = result.filter((company) => company.subscription === filters.subscription);
        }
        if (filters.search) {
          const searchLower = filters.search.toLowerCase();
          result = result.filter(
            (company) =>
              company.name.toLowerCase().includes(searchLower) ||
              company.email.toLowerCase().includes(searchLower) ||
              company.contactPerson.toLowerCase().includes(searchLower)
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
        error: error instanceof Error ? error.message : "Failed to fetch companies",
      };
    }
  }

  /**
   * Get company by ID
   */
  async getById(id: string): Promise<ServiceResponse<Company | null>> {
    try {
      const company = companies.find((c) => c.id === id);
      return {
        data: company || null,
        success: !!company,
        message: company ? undefined : "Company not found",
      };
    } catch (error) {
      return {
        data: null,
        success: false,
        error: error instanceof Error ? error.message : "Failed to fetch company",
      };
    }
  }

  /**
   * Get companies by status
   */
  async getByStatus(status: Company["status"]): Promise<ServiceResponse<Company[]>> {
    return this.getAll({ status });
  }

  /**
   * Get company statistics
   */
  async getStatistics(): Promise<ServiceResponse<{
    total: number;
    active: number;
    inactive: number;
    premium: number;
    basic: number;
  }>> {
    try {
      const response = await this.getAll();
      if (!response.success) {
        throw new Error(response.error);
      }

      const companies = response.data;
      const stats = {
        total: companies.length,
        active: companies.filter((c) => c.status === "active").length,
        inactive: companies.filter((c) => c.status === "inactive").length,
        premium: companies.filter((c) => c.subscription === "premium").length,
        basic: companies.filter((c) => c.subscription === "basic").length,
      };

      return {
        data: stats,
        success: true,
      };
    } catch (error) {
      return {
        data: {
          total: 0,
          active: 0,
          inactive: 0,
          premium: 0,
          basic: 0,
        },
        success: false,
        error: error instanceof Error ? error.message : "Failed to get statistics",
      };
    }
  }
}

// Export singleton instance
export const companyService = new CompanyService();


