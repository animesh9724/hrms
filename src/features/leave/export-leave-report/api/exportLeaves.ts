/**
 * Feature: Export Leave Report - Export API
 * API functions for exporting leave data
 */

import { formatLeaveDate } from '@/entities/leave';
import type { Leave } from '@/entities/leave';
import { LEAVE_TYPE_LABELS, LEAVE_STATUS_LABELS } from '@/entities/leave';

export type ExportFormat = 'csv' | 'pdf' | 'excel';

interface ExportOptions {
  format: ExportFormat;
  startDate?: string;
  endDate?: string;
  employeeIds?: string[];
}

/**
 * Convert leaves to CSV format
 */
const convertToCSV = (leaves: Leave[]): string => {
  const headers = [
    'Employee ID',
    'Leave Type',
    'Status',
    'Start Date',
    'End Date',
    'Days',
    'Reason',
    'Applied Date',
    'Approver',
    'Approval Date',
  ];

  const rows = leaves.map((leave) => [
    leave.employeeId,
    LEAVE_TYPE_LABELS[leave.leaveType],
    LEAVE_STATUS_LABELS[leave.status],
    formatLeaveDate(leave.startDate),
    formatLeaveDate(leave.endDate),
    leave.numberOfDays.toString(),
    `"${leave.reason.replace(/"/g, '""')}"`, // Escape quotes in CSV
    formatLeaveDate(leave.appliedDate),
    leave.approverId || '',
    leave.approvalDate ? formatLeaveDate(leave.approvalDate) : '',
  ]);

  const csvContent = [
    headers.join(','),
    ...rows.map((row) => row.join(',')),
  ].join('\n');

  return csvContent;
};

/**
 * Download file to browser
 */
const downloadFile = (content: string | Blob, filename: string, mimeType: string) => {
  const blob = content instanceof Blob ? content : new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

/**
 * Export leave report
 */
export const exportLeaveReport = async (
  leaves: Leave[],
  options: ExportOptions
): Promise<void> => {
  const { format, startDate, endDate } = options;

  // Filter leaves by date range if provided
  let filteredLeaves = [...leaves];
  if (startDate) {
    filteredLeaves = filteredLeaves.filter(
      (leave) => new Date(leave.startDate) >= new Date(startDate)
    );
  }
  if (endDate) {
    filteredLeaves = filteredLeaves.filter(
      (leave) => new Date(leave.endDate) <= new Date(endDate)
    );
  }

  // Generate filename
  const timestamp = new Date().toISOString().split('T')[0];
  const dateRange = startDate && endDate ? `_${startDate}_to_${endDate}` : '';
  const filename = `leave_report${dateRange}_${timestamp}`;

  switch (format) {
    case 'csv': {
      const csvContent = convertToCSV(filteredLeaves);
      downloadFile(csvContent, `${filename}.csv`, 'text/csv;charset=utf-8;');
      break;
    }

    case 'excel': {
      // For Excel, use CSV format with .xls extension (simple approach)
      // In production, you'd use a library like xlsx or exceljs
      const csvContent = convertToCSV(filteredLeaves);
      downloadFile(csvContent, `${filename}.xls`, 'application/vnd.ms-excel');
      break;
    }

    case 'pdf': {
      // PDF generation would require a library like jsPDF or pdfmake
      // For now, throw an error indicating it's not implemented
      throw new Error('PDF export is not yet implemented. Please use CSV or Excel format.');
    }

    default:
      throw new Error(`Unsupported export format: ${format}`);
  }
};
