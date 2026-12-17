// /**
//  * Widget: Leave List - Leave List Item Component
//  * Individual leave request item with actions
//  */

// 'use client';

// import { formatLeaveDate } from '@/entities/leave';
// import { Badge } from '@/shared/ui/badge';
// import { Card } from '@/shared/ui/card';
// import { ApprovalActions } from '@/features/leave/approve-leave';
// import { CancelLeaveButton } from '@/features/leave/cancel-leave';
// import { LeaveStatus, LeaveType, LEAVE_TYPE_LABELS, LEAVE_STATUS_LABELS } from '@/entities/leave';
// import type { Leave } from '@/entities/leave';

// interface LeaveListItemProps {
//   leave: Leave;
//   showActions?: boolean;
//   showApprovalActions?: boolean;
//   compact?: boolean;
// }

// export const LeaveListItem = ({
//   leave,
//   showActions = false,
//   showApprovalActions = false,
//   compact = false,
// }: LeaveListItemProps) => {
//   const getStatusColor = (status: LeaveStatus): string => {
//     const colors: Record<LeaveStatus, string> = {
//       PENDING: 'bg-yellow-100 text-yellow-800 border-yellow-200',
//       APPROVED: 'bg-green-100 text-green-800 border-green-200',
//       REJECTED: 'bg-red-100 text-red-800 border-red-200',
//       CANCELLED: 'bg-gray-100 text-gray-800 border-gray-200',
//     };
//     return colors[status];
//   };

//   const getTypeColor = (type: LeaveType): string => {
//     const colors: Record<LeaveType, string> = {
//       ANNUAL: 'bg-blue-100 text-blue-800',
//       SICK: 'bg-green-100 text-green-800',
//       CASUAL: 'bg-purple-100 text-purple-800',
//       MATERNITY: 'bg-pink-100 text-pink-800',
//       PATERNITY: 'bg-indigo-100 text-indigo-800',
//       UNPAID: 'bg-gray-100 text-gray-800',
//       COMPENSATORY: 'bg-orange-100 text-orange-800',
//     };
//     return colors[type];
//   };

//   if (compact) {
//     return (
//       <div className="flex items-center justify-between py-3 px-4 border-b last:border-b-0 hover:bg-gray-50">
//         <div className="flex-1">
//           <div className="flex items-center gap-2 mb-1">
//             <Badge className={getTypeColor(leave.leaveType)}>
//               {LEAVE_TYPE_LABELS[leave.leaveType]}
//             </Badge>
//             <Badge className={getStatusColor(leave.status)}>
//               {LEAVE_STATUS_LABELS[leave.status]}
//             </Badge>
//           </div>
//           <p className="text-sm text-gray-700">
//             {formatLeaveDate(leave.startDate)} - {formatLeaveDate(leave.endDate)}
//           </p>
//           <p className="text-sm text-gray-600">{leave.days} day(s)</p>
//         </div>
//         {showActions && (
//           <div className="flex gap-2">
//             <CancelLeaveButton leave={leave} size="sm" />
//           </div>
//         )}
//         {showApprovalActions && (
//           <ApprovalActions leaveId={leave.id} />
//         )}
//       </div>
//     );
//   }

//   return (
//     <Card className="p-4 hover:shadow-md transition-shadow">
//       <div className="space-y-3">
//         {/* Header with status and type */}
//         <div className="flex items-start justify-between">
//           <div className="flex items-center gap-2">
//             <Badge className={getTypeColor(leave.leaveType)}>
//               {LEAVE_TYPE_LABELS[leave.leaveType]}
//             </Badge>
//             <Badge className={getStatusColor(leave.status)}>
//               {LEAVE_STATUS_LABELS[leave.status]}
//             </Badge>
//           </div>
//           <span className="text-sm font-medium text-gray-700">{leave.days} day(s)</span>
//         </div>

//         {/* Date range */}
//         <div>
//           <p className="text-sm font-medium text-gray-900">
//             {formatLeaveDate(leave.startDate)} - {formatLeaveDate(leave.endDate)}
//           </p>
//         </div>

//         {/* Reason */}
//         {leave.reason && (
//           <div>
//             <p className="text-xs text-gray-500 mb-1">Reason</p>
//             <p className="text-sm text-gray-700">{leave.reason}</p>
//           </div>
//         )}

//         {/* Comments */}
//         {leave.comments && (
//           <div>
//             <p className="text-xs text-gray-500 mb-1">Comments</p>
//             <p className="text-sm text-gray-700">{leave.comments}</p>
//           </div>
//         )}

//         {/* Approval info */}
//         {leave.status === LeaveStatus.APPROVED && leave.approvedBy && (
//           <div className="pt-2 border-t">
//             <p className="text-xs text-green-600">
//               ✓ Approved by {leave.approvedBy}
//               {leave.approvalComments && ` - "${leave.approvalComments}"`}
//             </p>
//           </div>
//         )}

//         {/* Rejection info */}
//         {leave.status === LeaveStatus.REJECTED && leave.rejectionReason && (
//           <div className="pt-2 border-t">
//             <p className="text-xs text-red-600">✗ Rejected</p>
//             <p className="text-sm text-red-700 mt-1">{leave.rejectionReason}</p>
//           </div>
//         )}

//         {/* Actions */}
//         {(showActions || showApprovalActions) && (
//           <div className="pt-2 border-t flex items-center justify-end gap-2">
//             {showActions && <CancelLeaveButton leave={leave} size="sm" />}
//             {showApprovalActions && <ApprovalActions leaveId={leave.id} />}
//           </div>
//         )}
//       </div>
//     </Card>
//   );
// };
