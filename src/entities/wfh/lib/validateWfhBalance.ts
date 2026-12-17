/**
 * WFH Entity - Validate WFH Balance
 * Check if employee has sufficient WFH balance
 */

import type { Wfh, WfhBalance } from '../model/types';

/**
 * Check if employee has sufficient WFH balance
 */
export function validateWfhBalance(
  balance: WfhBalance,
  requestedDays: number
): { isValid: boolean; message?: string } {
  const available = balance.available;

  if (requestedDays > available) {
    return {
      isValid: false,
      message: `Insufficient WFH balance. Available: ${available} days, Requested: ${requestedDays} days`,
    };
  }

  return { isValid: true };
}

/**
 * Calculate remaining WFH balance after request
 */
export function calculateRemainingBalance(
  balance: WfhBalance,
  requestedDays: number
): number {
  return balance.available - requestedDays;
}

/**
 * Get WFH balance utilization percentage
 */
export function getWfhBalanceUtilization(balance: WfhBalance): number {
  if (balance.totalAllowed === 0) return 0;
  return (balance.used / balance.totalAllowed) * 100;
}

/**
 * Check if balance is low (less than 20% remaining)
 */
export function isWfhBalanceLow(balance: WfhBalance): boolean {
  const utilization = getWfhBalanceUtilization(balance);
  return utilization > 80;
}

/**
 * Get WFH balance status
 */
export function getWfhBalanceStatus(
  balance: WfhBalance
): 'sufficient' | 'low' | 'depleted' {
  if (balance.available === 0) return 'depleted';
  if (isWfhBalanceLow(balance)) return 'low';
  return 'sufficient';
}

/**
 * Calculate projected balance after pending approvals
 */
export function calculateProjectedBalance(balance: WfhBalance): number {
  return balance.available - balance.pending;
}

/**
 * Check if employee can request WFH
 */
export function canRequestWfh(
  balance: WfhBalance,
  requestedDays: number
): { canRequest: boolean; reason?: string } {
  // Check if depleted
  if (balance.available === 0) {
    return {
      canRequest: false,
      reason: 'No WFH days available',
    };
  }

  // Check if sufficient balance
  const validation = validateWfhBalance(balance, requestedDays);
  if (!validation.isValid) {
    return {
      canRequest: false,
      reason: validation.message,
    };
  }

  // Check projected balance (including pending)
  const projected = calculateProjectedBalance(balance);
  if (projected < requestedDays) {
    return {
      canRequest: false,
      reason: `Insufficient balance including pending approvals. Projected available: ${projected} days`,
    };
  }

  return { canRequest: true };
}

/**
 * Get WFH balance summary text
 */
export function getWfhBalanceSummary(balance: WfhBalance): string {
  const utilization = getWfhBalanceUtilization(balance);
  return `${balance.used} used / ${balance.totalAllowed} total (${utilization.toFixed(0)}% utilized)`;
}

/**
 * Calculate WFH balance for year
 */
export function calculateYearlyWfhBalance(
  wfhs: Wfh[],
  employeeId: string,
  totalAllowed: number,
  year: number
): WfhBalance {
  const yearWfhs = wfhs.filter((wfh) => {
    if (wfh.employeeId !== employeeId) return false;
    const wfhYear = new Date(wfh.startDate).getFullYear();
    return wfhYear === year;
  });

  const used = yearWfhs
    .filter((wfh) => wfh.status === 'APPROVED')
    .reduce((sum, wfh) => sum + wfh.totalDays, 0);

  const pending = yearWfhs
    .filter((wfh) => wfh.status === 'PENDING')
    .reduce((sum, wfh) => sum + wfh.totalDays, 0);

  const available = totalAllowed - used - pending;

  return {
    employeeId,
    totalAllowed,
    used,
    pending,
    available: Math.max(0, available),
    year,
  };
}
