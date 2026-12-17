/**
 * Calculate flex balance (Daily Debit/Credit)
 * Tracks time worked vs required hours
 */

import { FlexBalanceType } from '../model/types';

/**
 * Calculate daily debit/credit
 * Positive = Credit (worked more than required)
 * Negative = Debit (worked less than required)
 */
export function calculateDailyDebitCredit(
  netWorkingHours: number | null,
  requiredHours: number
): number | null {
  if (netWorkingHours === null) {
    return null;
  }

  return netWorkingHours - requiredHours;
}

/**
 * Get balance type from debit/credit value
 */
export function getBalanceType(debitCredit: number | null): FlexBalanceType | null {
  if (debitCredit === null) {
    return null;
  }

  if (debitCredit > 0) {
    return FlexBalanceType.CREDIT;
  } else if (debitCredit < 0) {
    return FlexBalanceType.DEBIT;
  } else {
    return FlexBalanceType.NEUTRAL;
  }
}

/**
 * Calculate flex balance for a day
 */
export function calculateFlexBalance(
  netWorkingHours: number | null,
  requiredHours: number
): {
  dailyDebitCredit: number | null;
  balanceType: FlexBalanceType | null;
} {
  const dailyDebitCredit = calculateDailyDebitCredit(
    netWorkingHours,
    requiredHours
  );
  const balanceType = getBalanceType(dailyDebitCredit);

  return {
    dailyDebitCredit,
    balanceType,
  };
}
