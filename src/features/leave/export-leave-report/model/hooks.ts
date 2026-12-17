/**
 * Feature: Export Leave Report - Business Logic Hooks
 * Hooks for exporting leave reports
 */

import { useState } from 'react';
import { exportLeaveReport } from '../api/exportLeaves';
import type { Leave } from '@/entities/leave';

export type ExportFormat = 'csv' | 'pdf' | 'excel';

interface ExportOptions {
  format: ExportFormat;
  startDate?: string;
  endDate?: string;
  employeeIds?: string[];
}

/**
 * Hook for exporting leave reports
 */
export const useExportLeaves = () => {
  const [isExporting, setIsExporting] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);

  const handleExport = async (leaves: Leave[], options: ExportOptions) => {
    setIsExporting(true);
    setExportError(null);

    try {
      await exportLeaveReport(leaves, options);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to export report';
      setExportError(errorMessage);
      throw error;
    } finally {
      setIsExporting(false);
    }
  };

  return {
    handleExport,
    isExporting,
    exportError,
  };
};

/**
 * Hook to generate filename for export
 */
export const useGenerateExportFilename = () => {
  const generateFilename = (format: ExportFormat, startDate?: string, endDate?: string) => {
    const timestamp = new Date().toISOString().split('T')[0];
    const dateRange = startDate && endDate ? `_${startDate}_to_${endDate}` : '';
    return `leave_report${dateRange}_${timestamp}.${format}`;
  };

  return { generateFilename };
};
