// /**
//  * Feature: View Events Calendar - Calendar Event Item Component
//  */

// 'use client';

// import { formatEventTime, EVENT_TYPE_COLORS } from '@/entities/event';
// import type { Event } from '@/entities/event';
// import { cn } from '@/shared/lib/utils';

// export interface CalendarEventItemProps {
//   event: Event;
//   onClick?: (event: Event) => void;
// }

// export function CalendarEventItem({ event, onClick }: CalendarEventItemProps) {
//   const handleClick = () => {
//     onClick?.(event);
//   };

//   return (
//     <button
//       onClick={handleClick}
//       className={cn(
//         'w-full text-left px-2 py-1 rounded text-xs mb-1',
//         'hover:opacity-80 transition-opacity',
//         'truncate',
//         EVENT_TYPE_COLORS[event.type].bg,
//         EVENT_TYPE_COLORS[event.type].text
//       )}
//     >
//       {event.isAllDay ? (
//         <span className="font-medium">{event.title}</span>
//       ) : (
//         <>
//           <span className="font-medium">{formatEventTime(event.startDate)}</span>{' '}
//           {event.title}
//         </>
//       )}
//     </button>
//   );
// }
