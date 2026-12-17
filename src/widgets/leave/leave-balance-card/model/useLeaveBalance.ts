/**
 * Widget: Leave Balance Card - Business Logic
 * Hook for fetching and managing leave balance data
 */

import { useQuery } from '@tanstack/react-query';
import { getLeaveBalance } from '@/entities/leave';
import type { LeaveBalance } from '@/entities/leave';

interface UseLeaveBalanceOptions {
  employeeId: string;
  refetchInterval?: number;
}

/**
 * Hook to fetch leave balance for an employee
 */
export const useLeaveBalance = ({ employeeId, refetchInterval }: UseLeaveBalanceOptions) => {
  const query = useQuery({
    queryKey: ['leaveBalance', employeeId],
    queryFn: () => getLeaveBalance(employeeId),
    enabled: !!employeeId,
    refetchInterval,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  return {
    balance: query.data,
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
  };
};

/**
 * Calculate total available leaves
 */
export const calculateTotalAvailable = (balance: LeaveBalance): number => {
  return (
    balance.annual +
    balance.sick +
    balance.casual +
    balance.maternity +
    balance.paternity +
    balance.unpaid +
    balance.compensatory
  );
};

/**
 * Calculate total used leaves
 */
export const calculateTotalUsed = (balance: LeaveBalance): number => {
  const totalAllowed = 
    balance.annualAllowed +
    balance.sickAllowed +
    balance.casualAllowed +
    balance.maternityAllowed +
    balance.paternityAllowed;
  
  const totalAvailable = calculateTotalAvailable(balance);
  
  return totalAllowed - totalAvailable;
};

/**
 * Get leave type with lowest balance (warning indicator)
 */
export const getLowestBalanceType = (balance: LeaveBalance): { type: string; days: number } | null => {
  const balances = [
    { type: 'Annual', days: balance.annual },
    { type: 'Sick', days: balance.sick },
    { type: 'Casual', days: balance.casual },
  ].filter(b => b.days >= 0);

  if (balances.length === 0) return null;

  return balances.reduce((min, current) => 
    current.days < min.days ? current : min
  );
};
