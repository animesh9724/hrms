/**
 * Leave Entity - Business Logic
 * Validate if employee has sufficient leave balance
 */

import type { LeaveBalance, LeaveType } from '../model/types';
import { MAX_LEAVE_DAYS } from '../model/constants';

export interface ValidateLeaveBalanceParams {
  leaveType: LeaveType;
  requestedDays: number;
  leaveBalance: LeaveBalance;
}

export interface ValidateLeaveBalanceResult {
  isValid: boolean;
  availableBalance: number;
  requiredBalance: number;
  message?: string;
}

/**
 * Validate if employee has enough leave balance for the request
 */
export const validateLeaveBalance = ({
  leaveType,
  requestedDays,
  leaveBalance,
}: ValidateLeaveBalanceParams): ValidateLeaveBalanceResult => {
  let availableBalance = 0;

  switch (leaveType) {
    case 'SICK':
      availableBalance = leaveBalance.sick;
      break;
    case 'CASUAL':
      availableBalance = leaveBalance.casual;
      break;
    case 'ANNUAL':
      availableBalance = leaveBalance.annual;
      break;
    case 'MATERNITY':
      availableBalance = leaveBalance.maternity;
      break;
    case 'PATERNITY':
      availableBalance = leaveBalance.paternity;
      break;
    case 'COMPENSATORY':
      availableBalance = leaveBalance.compensatory;
      break;
    case 'UNPAID':
      // Unpaid leave doesn't require balance
      return {
        isValid: true,
        availableBalance: Infinity,
        requiredBalance: requestedDays,
      };
    default:
      return {
        isValid: false,
        availableBalance: 0,
        requiredBalance: requestedDays,
        message: 'Invalid leave type',
      };
  }

  const isValid = availableBalance >= requestedDays;

  return {
    isValid,
    availableBalance,
    requiredBalance: requestedDays,
    message: isValid
      ? undefined
      : `Insufficient leave balance. Available: ${availableBalance} days, Requested: ${requestedDays} days`,
  };
};

/**
 * Check if requested days exceed maximum allowed for leave type
 */
export const isWithinMaxDays = (leaveType: LeaveType, requestedDays: number): boolean => {
  const maxDays = MAX_LEAVE_DAYS[leaveType];
  return requestedDays <= maxDays;
};

/**
 * Calculate remaining balance after leave request
 */
export const calculateRemainingBalance = (
  leaveType: LeaveType,
  currentBalance: LeaveBalance,
  requestedDays: number
): LeaveBalance => {
  const updated = { ...currentBalance };

  switch (leaveType) {
    case 'SICK':
      updated.sick = Math.max(0, updated.sick - requestedDays);
      break;
    case 'CASUAL':
      updated.casual = Math.max(0, updated.casual - requestedDays);
      break;
    case 'ANNUAL':
      updated.annual = Math.max(0, updated.annual - requestedDays);
      break;
    case 'MATERNITY':
      updated.maternity = Math.max(0, updated.maternity - requestedDays);
      break;
    case 'PATERNITY':
      updated.paternity = Math.max(0, updated.paternity - requestedDays);
      break;
    case 'COMPENSATORY':
      updated.compensatory = Math.max(0, updated.compensatory - requestedDays);
      break;
  }

  updated.totalUsed += requestedDays;
  updated.totalAvailable = Math.max(0, updated.totalAvailable - requestedDays);

  return updated;
};
