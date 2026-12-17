/**
 * Calculate cumulative CTO (Compensatory Time Off) balance
 * Running total of flex balance across days
 */

import type { AttendanceRecord } from '../model/types';

/**
 * Calculate CTO balance for each day (running total)
 */
export function calculateCumulativeCTO(
  records: AttendanceRecord[],
  openingBalance: number = 0
): AttendanceRecord[] {
  let runningBalance = openingBalance;

  return records.map((record) => {
    // Add daily debit/credit to running balance
    if (record.dailyDebitCredit !== null) {
      runningBalance += record.dailyDebitCredit;
    }

    return {
      ...record,
      ctoBalance: runningBalance,
    };
  });
}

/**
 * Get closing CTO balance from records
 */
export function getClosingCTOBalance(
  records: AttendanceRecord[]
): number {
  if (records.length === 0) {
    return 0;
  }

  const lastRecord = records[records.length - 1];
  return lastRecord?.ctoBalance ?? 0;
}

/**
 * Calculate monthly debit/credit sum
 */
export function calculateMonthlyDebitCredit(
  records: AttendanceRecord[]
): number {
  return records.reduce((sum, record) => {
    if (record.dailyDebitCredit !== null) {
      return sum + record.dailyDebitCredit;
    }
    return sum;
  }, 0);
}
