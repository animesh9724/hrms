// /**
//  * Feature: Filter Leaves - Date Range Picker Component
//  * Date range filter for leaves
//  */

// 'use client';

// import { useFilterLeavesStore } from '../model/store';

// export const LeaveDateRangePicker = () => {
//   const { filters, setDateRange } = useFilterLeavesStore();

//   return (
//     <div className="space-y-2">
//       <label className="text-sm font-medium">Date Range</label>
//       <div className="grid grid-cols-2 gap-4">
//         <div>
//           <label className="text-xs text-gray-600">From</label>
//           <input
//             type="date"
//             value={filters.startDate || ''}
//             onChange={(e) => setDateRange(e.target.value || null, filters.endDate)}
//             className="w-full px-3 py-2 border rounded-md"
//           />
//         </div>
//         <div>
//           <label className="text-xs text-gray-600">To</label>
//           <input
//             type="date"
//             value={filters.endDate || ''}
//             onChange={(e) => setDateRange(filters.startDate, e.target.value || null)}
//             min={filters.startDate || ''}
//             className="w-full px-3 py-2 border rounded-md"
//           />
//         </div>
//       </div>
//     </div>
//   );
// };
