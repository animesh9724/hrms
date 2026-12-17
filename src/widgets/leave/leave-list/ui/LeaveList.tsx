// /**
//  * Widget: Leave List - Main Component
//  * Displays a list of leave requests with filtering and actions
//  */

// 'use client';

// import { useState } from 'react';
// import { useLeaveList } from '../model/useLeaveList';
// import { LeaveListItem } from './LeaveListItem';
// import { LeaveListEmpty } from './LeaveListEmpty';
// import { LeaveListSkeleton } from './LeaveListSkeleton';
// import { Card } from '@/shared/ui/card';
// import { Button } from '@/shared/ui/button';
// import type { LeaveFilters } from '@/features/leave/filter-leaves';

// interface LeaveListProps {
//   // Context props
//   employeeId?: string;
//   supervisorId?: string;
//   projectId?: string;
//   organizationWide?: boolean;

//   // Configuration
//   title?: string;
//   filters?: Partial<LeaveFilters>;
//   limit?: number;
//   showActions?: boolean;
//   showApprovalActions?: boolean;
//   enableFilters?: boolean;
//   enableExport?: boolean;
//   compact?: boolean;
//   groupBy?: 'employee' | 'orgUnit' | 'leaveType' | 'status';
//   className?: string;
// }

// export const LeaveList = ({
//   employeeId,
//   supervisorId,
//   projectId,
//   organizationWide,
//   title = 'Leave Requests',
//   filters,
//   limit,
//   showActions = false,
//   showApprovalActions = false,
//   enableFilters = false,
//   enableExport = false,
//   compact = false,
//   groupBy,
//   className = '',
// }: LeaveListProps) => {
//   const [sortBy, setSortBy] = useState<'startDate' | 'endDate' | 'status' | 'leaveType'>('startDate');
//   const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

//   const { leaves, totalCount, isLoading, error, refetch } = useLeaveList({
//     employeeId,
//     supervisorId,
//     projectId,
//     organizationWide,
//     filters,
//     limit,
//     sortBy,
//     sortOrder,
//   });

//   const handleSort = (field: typeof sortBy) => {
//     if (sortBy === field) {
//       setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
//     } else {
//       setSortBy(field);
//       setSortOrder('desc');
//     }
//   };

//   if (isLoading) {
//     return (
//       <div className={className}>
//         {title && (
//           <div className="mb-4">
//             <h2 className="text-xl font-semibold">{title}</h2>
//           </div>
//         )}
//         <LeaveListSkeleton count={limit || 5} />
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <Card className={`p-6 ${className}`}>
//         <div className="text-center text-red-600">
//           <p className="font-medium">Failed to load leaves</p>
//           <p className="text-sm text-gray-500 mt-1">
//             {error instanceof Error ? error.message : 'Please try again later'}
//           </p>
//           <Button onClick={() => refetch()} variant="outline" className="mt-4">
//             Retry
//           </Button>
//         </div>
//       </Card>
//     );
//   }

//   return (
//     <div className={`space-y-4 ${className}`}>
//       {/* Header */}
//       {(title || enableFilters || enableExport) && (
//         <div className="flex items-center justify-between">
//           <div>
//             {title && (
//               <div className="flex items-center gap-3">
//                 <h2 className="text-xl font-semibold">{title}</h2>
//                 <span className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded">
//                   {totalCount} {totalCount === 1 ? 'leave' : 'leaves'}
//                 </span>
//               </div>
//             )}
//           </div>
//           <div className="flex items-center gap-2">
//             {/* Sort dropdown */}
//             <select
//               value={sortBy}
//               onChange={(e) => handleSort(e.target.value as typeof sortBy)}
//               className="px-3 py-2 text-sm border rounded-md"
//             >
//               <option value="startDate">Start Date</option>
//               <option value="endDate">End Date</option>
//               <option value="status">Status</option>
//               <option value="leaveType">Leave Type</option>
//             </select>

//             {/* Sort order toggle */}
//             <Button
//               variant="outline"
//               size="sm"
//               onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
//             >
//               {sortOrder === 'asc' ? '↑' : '↓'}
//             </Button>

//             {enableExport && (
//               <Button variant="outline" size="sm">
//                 Export
//               </Button>
//             )}
//           </div>
//         </div>
//       )}

//       {/* List */}
//       {leaves.length === 0 ? (
//         <LeaveListEmpty />
//       ) : compact ? (
//         <Card>
//           {leaves.map((leave) => (
//             <LeaveListItem
//               key={leave.id}
//               leave={leave}
//               showActions={showActions}
//               showApprovalActions={showApprovalActions}
//               compact
//             />
//           ))}
//         </Card>
//       ) : (
//         <div className="space-y-4">
//           {leaves.map((leave) => (
//             <LeaveListItem
//               key={leave.id}
//               leave={leave}
//               showActions={showActions}
//               showApprovalActions={showApprovalActions}
//             />
//           ))}
//         </div>
//       )}

//       {/* Show more button if limited */}
//       {limit && totalCount > limit && (
//         <div className="text-center pt-4">
//           <Button variant="outline" onClick={() => refetch()}>
//             Show All ({totalCount} total)
//           </Button>
//         </div>
//       )}
//     </div>
//   );
// };
