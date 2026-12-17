// /**
//  * Feature: Apply Leave - Apply Leave Modal
//  * Modal form for submitting leave requests
//  */

// 'use client';

// import { useState, useEffect } from 'react';
// import { useApplyLeaveStore } from '../model/store';
// import { useApplyLeave, useCanApplyLeave } from '../model/hooks';
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
// } from '@/shared/ui/dialog';
// import { Button } from '@/shared/ui/button';
// import { Input } from '@/shared/ui/form';
// import { Select } from '@/shared/ui/form';
// import { Textarea } from '@/shared/ui/form';
// import { Badge } from '@/shared/ui/badge';
// import {
//   LeaveType,
//   LEAVE_TYPE_LABELS,
//   LEAVE_TYPE_COLORS,
//   type CreateLeaveDTO,
// } from '@/entities/leave';

// interface ApplyLeaveModalProps {
//   employeeId: string;
// }

// export const ApplyLeaveModal = ({ employeeId }: ApplyLeaveModalProps) => {
//   const { isModalOpen, closeModal, selectedLeaveType, setLeaveType } = useApplyLeaveStore();
//   const {
//     formData,
//     isSubmitting,
//     error,
//     leaveBalance,
//     setFormData,
//     handleApplyLeave,
//     calculateDays,
//   } = useApplyLeave(employeeId);

//   const [localFormData, setLocalFormData] = useState<Partial<CreateLeaveDTO>>({
//     leaveType: LeaveType.ANNUAL,
//     startDate: '',
//     endDate: '',
//     reason: '',
//     comments: '',
//   });

//   const [calculatedDays, setCalculatedDays] = useState(0);

//   // Calculate days when dates change
//   useEffect(() => {
//     if (localFormData.startDate && localFormData.endDate) {
//       const days = calculateDays(localFormData.startDate, localFormData.endDate);
//       setCalculatedDays(days);
//     }
//   }, [localFormData.startDate, localFormData.endDate, calculateDays]);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
    
//     if (!localFormData.leaveType || !localFormData.startDate || !localFormData.endDate || !localFormData.reason) {
//       return;
//     }

//     await handleApplyLeave(localFormData as CreateLeaveDTO);
//   };

//   const handleInputChange = (field: keyof CreateLeaveDTO, value: any) => {
//     setLocalFormData((prev) => ({ ...prev, [field]: value }));
//     setFormData({ [field]: value });
//   };

//   return (
//     <Dialog open={isModalOpen} onOpenChange={closeModal}>
//       <DialogContent className="sm:max-w-[600px]">
//         <DialogHeader>
//           <DialogTitle>Apply for Leave</DialogTitle>
//           <DialogDescription>
//             Fill in the details below to submit your leave request.
//           </DialogDescription>
//         </DialogHeader>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           {/* Leave Type Selection */}
//           <div className="space-y-2">
//             <label className="text-sm font-medium">Leave Type</label>
//             <select
//               value={localFormData.leaveType || ''}
//               onChange={(e) => handleInputChange('leaveType', e.target.value as LeaveType)}
//               className="w-full px-3 py-2 border rounded-md"
//               required
//             >
//               <option value="">Select leave type</option>
//               {Object.values(LeaveType).map((type) => (
//                 <option key={type} value={type}>
//                   {LEAVE_TYPE_LABELS[type]}
//                 </option>
//               ))}
//             </select>
//           </div>

//           {/* Leave Balance Display */}
//           {leaveBalance && localFormData.leaveType && (
//             <div className="p-3 bg-blue-50 rounded-md">
//               <p className="text-sm font-medium text-blue-900">
//                 Available Balance:{' '}
//                 <span className="font-bold">
//                   {leaveBalance[localFormData.leaveType.toLowerCase() as keyof typeof leaveBalance] || 0} days
//                 </span>
//               </p>
//             </div>
//           )}

//           {/* Date Range */}
//           <div className="grid grid-cols-2 gap-4">
//             <div className="space-y-2">
//               <label className="text-sm font-medium">Start Date</label>
//               <input
//                 type="date"
//                 value={localFormData.startDate || ''}
//                 onChange={(e) => handleInputChange('startDate', e.target.value)}
//                 className="w-full px-3 py-2 border rounded-md"
//                 required
//               />
//             </div>
//             <div className="space-y-2">
//               <label className="text-sm font-medium">End Date</label>
//               <input
//                 type="date"
//                 value={localFormData.endDate || ''}
//                 onChange={(e) => handleInputChange('endDate', e.target.value)}
//                 className="w-full px-3 py-2 border rounded-md"
//                 min={localFormData.startDate || ''}
//                 required
//               />
//             </div>
//           </div>

//           {/* Calculated Days */}
//           {calculatedDays > 0 && (
//             <div className="p-2 bg-gray-50 rounded-md">
//               <p className="text-sm text-gray-700">
//                 Total Leave Days: <span className="font-semibold">{calculatedDays}</span>
//               </p>
//             </div>
//           )}

//           {/* Reason */}
//           <div className="space-y-2">
//             <label className="text-sm font-medium">Reason</label>
//             <textarea
//               value={localFormData.reason || ''}
//               onChange={(e) => handleInputChange('reason', e.target.value)}
//               placeholder="Please provide a reason for your leave..."
//               className="w-full px-3 py-2 border rounded-md min-h-[100px]"
//               required
//               minLength={10}
//             />
//           </div>

//           {/* Comments (Optional) */}
//           <div className="space-y-2">
//             <label className="text-sm font-medium">Additional Comments (Optional)</label>
//             <textarea
//               value={localFormData.comments || ''}
//               onChange={(e) => handleInputChange('comments', e.target.value)}
//               placeholder="Any additional information..."
//               className="w-full px-3 py-2 border rounded-md min-h-[60px]"
//             />
//           </div>

//           {/* Error Message */}
//           {error && (
//             <div className="p-3 bg-red-50 border border-red-200 rounded-md">
//               <p className="text-sm text-red-800">{error}</p>
//             </div>
//           )}

//           <DialogFooter>
//             <Button
//               type="button"
//               variant="outline"
//               onClick={closeModal}
//               disabled={isSubmitting}
//             >
//               Cancel
//             </Button>
//             <Button type="submit" disabled={isSubmitting}>
//               {isSubmitting ? 'Submitting...' : 'Submit Request'}
//             </Button>
//           </DialogFooter>
//         </form>
//       </DialogContent>
//     </Dialog>
//   );
// };
