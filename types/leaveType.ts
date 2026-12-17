// types/leaveType.ts
export interface LeaveType {
  id: string;
  companyId: string;
  name: string;
  description: string;
  maxDays: number;
  requiresApproval: boolean;
  isPaid: boolean;
  accrualType: "annual" | "monthly" | "none";
  accrualRate?: number;
  carryOverAllowed: boolean;
  maxCarryOverDays?: number;
  genderSpecific: "all" | "male" | "female";
  probationPeriodDays?: number;
  colorCode: string;
  isActive: boolean;
}
