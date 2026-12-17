// /**
//  * Feature: View Events Calendar - Events Calendar Component
//  */

// 'use client';

// import { CalendarEventItem } from './CalendarEventItem';
// import { CalendarControls } from './CalendarControls';
// import type { Event } from '@/entities/event';
// import { cn } from '@/shared/lib/utils';

// const WEEKDAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

// export interface EventsCalendarProps {
//   month: number;
//   year: number;
//   eventsByDate: Record<string, Event[]>;
//   onPrevious: () => void;
//   onNext: () => void;
//   onToday: () => void;
//   onEventClick?: (event: Event) => void;
//   isLoading?: boolean;
// }

// export function EventsCalendar({
//   month,
//   year,
//   eventsByDate,
//   onPrevious,
//   onNext,
//   onToday,
//   onEventClick,
//   isLoading = false,
// }: EventsCalendarProps) {
//   // Get the first day of the month
//   const firstDay = new Date(year, month - 1, 1);
//   const firstDayOfWeek = firstDay.getDay();

//   // Get the last day of the month
//   const lastDay = new Date(year, month, 0);
//   const daysInMonth = lastDay.getDate();

//   // Calculate the number of days to show from the previous month
//   const previousMonthDays = firstDayOfWeek;

//   // Calculate the number of days to show from the next month
//   const totalCells = Math.ceil((daysInMonth + previousMonthDays) / 7) * 7;
//   const nextMonthDays = totalCells - daysInMonth - previousMonthDays;

//   // Build the calendar grid
//   const calendarDays: (Date | null)[] = [];

//   // Previous month days
//   const prevMonth = month === 1 ? 12 : month - 1;
//   const prevYear = month === 1 ? year - 1 : year;
//   const prevMonthLastDay = new Date(prevYear, prevMonth, 0).getDate();

//   for (let i = previousMonthDays - 1; i >= 0; i--) {
//     calendarDays.push(new Date(prevYear, prevMonth - 1, prevMonthLastDay - i));
//   }

//   // Current month days
//   for (let i = 1; i <= daysInMonth; i++) {
//     calendarDays.push(new Date(year, month - 1, i));
//   }

//   // Next month days
//   const nextMonth = month === 12 ? 1 : month + 1;
//   const nextYear = month === 12 ? year + 1 : year;

//   for (let i = 1; i <= nextMonthDays; i++) {
//     calendarDays.push(new Date(nextYear, nextMonth - 1, i));
//   }

//   const getDateKey = (date: Date) => {
//     return date.toISOString().split('T')[0];
//   };

//   const isToday = (date: Date) => {
//     const today = new Date();
//     return (
//       date.getDate() === today.getDate() &&
//       date.getMonth() === today.getMonth() &&
//       date.getFullYear() === today.getFullYear()
//     );
//   };

//   const isCurrentMonth = (date: Date) => {
//     return date.getMonth() === month - 1 && date.getFullYear() === year;
//   };

//   if (isLoading) {
//     return (
//       <div className="space-y-4">
//         <CalendarControls
//           month={month}
//           year={year}
//           onPrevious={onPrevious}
//           onNext={onNext}
//           onToday={onToday}
//         />
//         <div className="animate-pulse">
//           <div className="grid grid-cols-7 gap-2">
//             {Array.from({ length: 35 }).map((_, i) => (
//               <div key={i} className="h-24 bg-muted rounded" />
//             ))}
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-4">
//       <CalendarControls
//         month={month}
//         year={year}
//         onPrevious={onPrevious}
//         onNext={onNext}
//         onToday={onToday}
//       />

//       {/* Weekday headers */}
//       <div className="grid grid-cols-7 gap-2 mb-2">
//         {WEEKDAY_NAMES.map((day) => (
//           <div
//             key={day}
//             className="text-center text-sm font-semibold text-muted-foreground"
//           >
//             {day}
//           </div>
//         ))}
//       </div>

//       {/* Calendar grid */}
//       <div className="grid grid-cols-7 gap-2">
//         {calendarDays.map((date, index) => {
//           if (!date) return null;

//           const dateKey = getDateKey(date);
//           const events = eventsByDate[dateKey] || [];
//           const isTodayDate = isToday(date);
//           const isInCurrentMonth = isCurrentMonth(date);

//           return (
//             <div
//               key={index}
//               className={cn(
//                 'min-h-24 p-2 rounded-lg border',
//                 isTodayDate
//                   ? 'bg-primary/5 border-primary'
//                   : 'bg-card border-border',
//                 !isInCurrentMonth && 'opacity-50'
//               )}
//             >
//               <div
//                 className={cn(
//                   'text-sm font-medium mb-1',
//                   isTodayDate && 'text-primary'
//                 )}
//               >
//                 {date.getDate()}
//               </div>

//               <div className="space-y-1">
//                 {events.slice(0, 3).map((event) => (
//                   <CalendarEventItem
//                     key={event.id}
//                     event={event}
//                     onClick={onEventClick}
//                   />
//                 ))}
//                 {events.length > 3 && (
//                   <div className="text-xs text-muted-foreground text-center">
//                     +{events.length - 3} more
//                   </div>
//                 )}
//               </div>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// }
