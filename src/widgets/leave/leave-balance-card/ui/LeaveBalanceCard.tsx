// /**
//  * Widget: Leave Balance Card - UI Component
//  * Displays employee's leave balance with visual indicators
//  */

// 'use client';

// import { useLeaveBalance, calculateTotalAvailable, getLowestBalanceType } from '../model/useLeaveBalance';
// import { Card } from '@/shared/ui/card';
// import { Badge } from '@/shared/ui/badge';
// import { LeaveType, LEAVE_TYPE_LABELS, LEAVE_TYPE_COLORS } from '@/entities/leave';
// import type { LeaveBalance } from '@/entities/leave';

// interface LeaveBalanceCardProps {
//   employeeId: string;
//   compact?: boolean;
//   className?: string;
//   showTotalOnly?: boolean;
// }

// export const LeaveBalanceCard = ({
//   employeeId,
//   compact = false,
//   className = '',
//   showTotalOnly = false,
// }: LeaveBalanceCardProps) => {
//   const { balance, isLoading, error } = useLeaveBalance({ employeeId });

//   if (isLoading) {
//     return (
//       <Card className={`p-6 ${className}`}>
//         <div className="animate-pulse space-y-4">
//           <div className="h-4 bg-gray-200 rounded w-1/3"></div>
//           <div className="h-8 bg-gray-200 rounded w-1/2"></div>
//           <div className="space-y-2">
//             <div className="h-3 bg-gray-200 rounded"></div>
//             <div className="h-3 bg-gray-200 rounded"></div>
//             <div className="h-3 bg-gray-200 rounded"></div>
//           </div>
//         </div>
//       </Card>
//     );
//   }

//   if (error || !balance) {
//     return (
//       <Card className={`p-6 ${className}`}>
//         <div className="text-center text-red-600">
//           <p className="font-medium">Failed to load leave balance</p>
//           <p className="text-sm text-gray-500 mt-1">Please try again later</p>
//         </div>
//       </Card>
//     );
//   }

//   const totalAvailable = calculateTotalAvailable(balance);
//   const lowestBalance = getLowestBalanceType(balance);

//   if (showTotalOnly) {
//     return (
//       <Card className={`p-6 ${className}`}>
//         <div className="flex items-center justify-between">
//           <div>
//             <p className="text-sm text-gray-600">Available Leaves</p>
//             <p className="text-3xl font-bold text-gray-900">{totalAvailable}</p>
//           </div>
//           {lowestBalance && lowestBalance.days < 3 && (
//             <Badge variant="warning">
//               {lowestBalance.type}: {lowestBalance.days} left
//             </Badge>
//           )}
//         </div>
//       </Card>
//     );
//   }

//   if (compact) {
//     return (
//       <Card className={`p-4 ${className}`}>
//         <div className="space-y-3">
//           <div className="flex items-center justify-between">
//             <h3 className="text-sm font-semibold text-gray-900">Leave Balance</h3>
//             <Badge variant="secondary">{totalAvailable} days</Badge>
//           </div>
//           <div className="grid grid-cols-2 gap-2">
//             <LeaveBalanceItem label="Annual" days={balance.annual} color="blue" />
//             <LeaveBalanceItem label="Sick" days={balance.sick} color="green" />
//             <LeaveBalanceItem label="Casual" days={balance.casual} color="purple" />
//             <LeaveBalanceItem label="Comp." days={balance.compensatory} color="orange" />
//           </div>
//         </div>
//       </Card>
//     );
//   }

//   return (
//     <Card className={`p-6 ${className}`}>
//       <div className="space-y-6">
//         {/* Header */}
//         <div className="flex items-center justify-between">
//           <div>
//             <h3 className="text-lg font-semibold text-gray-900">Leave Balance</h3>
//             <p className="text-sm text-gray-500">Your available leave days</p>
//           </div>
//           <div className="text-right">
//             <p className="text-3xl font-bold text-blue-600">{totalAvailable}</p>
//             <p className="text-xs text-gray-500">Total Available</p>
//           </div>
//         </div>

//         {/* Leave Types Grid */}
//         <div className="grid grid-cols-2 gap-4">
//           <LeaveBalanceItem
//             label={LEAVE_TYPE_LABELS[LeaveType.ANNUAL]}
//             days={balance.annual}
//             total={balance.annualAllowed}
//             color={LEAVE_TYPE_COLORS[LeaveType.ANNUAL]}
//           />
//           <LeaveBalanceItem
//             label={LEAVE_TYPE_LABELS[LeaveType.SICK]}
//             days={balance.sick}
//             total={balance.sickAllowed}
//             color={LEAVE_TYPE_COLORS[LeaveType.SICK]}
//           />
//           <LeaveBalanceItem
//             label={LEAVE_TYPE_LABELS[LeaveType.CASUAL]}
//             days={balance.casual}
//             total={balance.casualAllowed}
//             color={LEAVE_TYPE_COLORS[LeaveType.CASUAL]}
//           />
//           <LeaveBalanceItem
//             label={LEAVE_TYPE_LABELS[LeaveType.COMPENSATORY]}
//             days={balance.compensatory}
//             total={balance.compensatoryAllowed}
//             color={LEAVE_TYPE_COLORS[LeaveType.COMPENSATORY]}
//           />
//         </div>

//         {/* Special Leave Types (if applicable) */}
//         {(balance.maternity > 0 || balance.paternity > 0) && (
//           <div className="pt-4 border-t">
//             <p className="text-xs text-gray-500 mb-2">Special Leaves</p>
//             <div className="grid grid-cols-2 gap-4">
//               {balance.maternity > 0 && (
//                 <LeaveBalanceItem
//                   label={LEAVE_TYPE_LABELS[LeaveType.MATERNITY]}
//                   days={balance.maternity}
//                   total={balance.maternityAllowed}
//                   color={LEAVE_TYPE_COLORS[LeaveType.MATERNITY]}
//                 />
//               )}
//               {balance.paternity > 0 && (
//                 <LeaveBalanceItem
//                   label={LEAVE_TYPE_LABELS[LeaveType.PATERNITY]}
//                   days={balance.paternity}
//                   total={balance.paternityAllowed}
//                   color={LEAVE_TYPE_COLORS[LeaveType.PATERNITY]}
//                 />
//               )}
//             </div>
//           </div>
//         )}

//         {/* Warning if low balance */}
//         {lowestBalance && lowestBalance.days < 3 && (
//           <div className="p-3 bg-amber-50 border border-amber-200 rounded-md">
//             <p className="text-sm text-amber-800">
//               ⚠️ Low {lowestBalance.type} leave balance: {lowestBalance.days} day(s) remaining
//             </p>
//           </div>
//         )}
//       </div>
//     </Card>
//   );
// };

// // Sub-component for individual leave type
// interface LeaveBalanceItemProps {
//   label: string;
//   days: number;
//   total?: number;
//   color?: string;
// }

// const LeaveBalanceItem = ({ label, days, total, color = 'gray' }: LeaveBalanceItemProps) => {
//   const percentage = total ? Math.round((days / total) * 100) : 0;
  
//   const colorClasses: Record<string, string> = {
//     blue: 'text-blue-600 bg-blue-50 border-blue-200',
//     green: 'text-green-600 bg-green-50 border-green-200',
//     purple: 'text-purple-600 bg-purple-50 border-purple-200',
//     orange: 'text-orange-600 bg-orange-50 border-orange-200',
//     pink: 'text-pink-600 bg-pink-50 border-pink-200',
//     indigo: 'text-indigo-600 bg-indigo-50 border-indigo-200',
//     gray: 'text-gray-600 bg-gray-50 border-gray-200',
//   };

//   return (
//     <div className={`p-3 rounded-lg border ${colorClasses[color] || colorClasses.gray}`}>
//       <div className="flex items-center justify-between mb-1">
//         <p className="text-xs font-medium">{label}</p>
//         {total && (
//           <span className="text-xs opacity-75">
//             {days}/{total}
//           </span>
//         )}
//       </div>
//       <p className="text-2xl font-bold">{days}</p>
//       {total && (
//         <div className="mt-2 h-1.5 bg-white rounded-full overflow-hidden">
//           <div
//             className="h-full bg-current transition-all"
//             style={{ width: `${percentage}%` }}
//           />
//         </div>
//       )}
//     </div>
//   );
// };
