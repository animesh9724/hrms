// /**
//  * Widget: Today's Events Banner - UI Component
//  */

// 'use client';

// import { Alert, AlertDescription, AlertTitle } from '@/shared/ui/alert';
// import {
//   formatEventTime,
//   EVENT_TYPE_LABELS,
//   EVENT_TYPE_ICONS,
// } from '@/entities/event';
// import type { Event } from '@/entities/event';
// import { useTodaysEventsBanner } from '../model/useTodaysEventsBanner';
// import { Calendar, MapPin, Video, ChevronRight } from 'lucide-react';
// import { Button } from '@/shared/ui/button';
// import { Badge } from '@/shared/ui/badge';

// export interface TodaysEventsBannerProps {
//   employeeId: string;
//   onEventClick?: (event: Event) => void;
//   onViewAll?: () => void;
// }

// export function TodaysEventsBanner({
//   employeeId,
//   onEventClick,
//   onViewAll,
// }: TodaysEventsBannerProps) {
//   const { todaysEvents, hasEvents, eventCount, isLoading } =
//     useTodaysEventsBanner({ employeeId });

//   // Don't render if no events or still loading
//   if (isLoading || !hasEvents) {
//     return null;
//   }

//   // Single event view
//   if (eventCount === 1) {
//     const event = todaysEvents[0];
//     const Icon = EVENT_TYPE_ICONS[event.type];

//     return (
//       <Alert className="border-primary bg-primary/5">
//         <Calendar className="h-4 w-4" />
//         <AlertTitle>Event Today</AlertTitle>
//         <AlertDescription>
//           <div className="mt-2 space-y-2">
//             <div className="flex items-start gap-3">
//               <Icon className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
//               <div className="flex-1 min-w-0">
//                 <div className="flex items-center gap-2 mb-1">
//                   <h4 className="font-semibold truncate">{event.title}</h4>
//                   <Badge variant="outline" className="ml-auto flex-shrink-0">
//                     {EVENT_TYPE_LABELS[event.type]}
//                   </Badge>
//                 </div>

//                 <div className="flex items-center gap-4 text-sm text-muted-foreground">
//                   {!event.isAllDay && (
//                     <span className="font-medium">
//                       {formatEventTime(event.startDate)}
//                       {event.endTime && ` - ${formatEventTime(event.endDate)}`}
//                     </span>
//                   )}
//                   {event.isAllDay && (
//                     <span className="font-medium">All Day</span>
//                   )}

//                   {event.isVirtual ? (
//                     <span className="flex items-center gap-1">
//                       <Video className="h-3 w-3" />
//                       Virtual
//                     </span>
//                   ) : event.location ? (
//                     <span className="flex items-center gap-1 truncate">
//                       <MapPin className="h-3 w-3 flex-shrink-0" />
//                       {event.location}
//                     </span>
//                   ) : null}
//                 </div>

//                 {onEventClick && (
//                   <Button
//                     variant="link"
//                     size="sm"
//                     className="p-0 h-auto mt-2"
//                     onClick={() => onEventClick(event)}
//                   >
//                     View Details
//                     <ChevronRight className="h-4 w-4 ml-1" />
//                   </Button>
//                 )}
//               </div>
//             </div>
//           </div>
//         </AlertDescription>
//       </Alert>
//     );
//   }

//   // Multiple events view
//   return (
//     <Alert className="border-primary bg-primary/5">
//       <Calendar className="h-4 w-4" />
//       <AlertTitle>
//         {eventCount} Events Today
//       </AlertTitle>
//       <AlertDescription>
//         <div className="mt-2 space-y-2">
//           {todaysEvents.slice(0, 3).map((event) => {
//             const Icon = EVENT_TYPE_ICONS[event.type];

//             return (
//               <div
//                 key={event.id}
//                 className="flex items-center gap-3 p-2 rounded-md hover:bg-accent/50 transition-colors cursor-pointer"
//                 onClick={() => onEventClick?.(event)}
//               >
//                 <Icon className="h-4 w-4 text-primary flex-shrink-0" />
//                 <div className="flex-1 min-w-0">
//                   <p className="font-medium text-sm truncate">{event.title}</p>
//                   <p className="text-xs text-muted-foreground">
//                     {event.isAllDay
//                       ? 'All Day'
//                       : formatEventTime(event.startDate)}
//                     {event.isVirtual && ' • Virtual'}
//                     {!event.isVirtual && event.location && ` • ${event.location}`}
//                   </p>
//                 </div>
//                 {onEventClick && (
//                   <ChevronRight className="h-4 w-4 text-muted-foreground flex-shrink-0" />
//                 )}
//               </div>
//             );
//           })}

//           {eventCount > 3 && (
//             <p className="text-xs text-muted-foreground text-center pt-1">
//               +{eventCount - 3} more events today
//             </p>
//           )}

//           {onViewAll && (
//             <Button
//               variant="link"
//               size="sm"
//               className="w-full mt-2"
//               onClick={onViewAll}
//             >
//               View All Events
//               <ChevronRight className="h-4 w-4 ml-1" />
//             </Button>
//           )}
//         </div>
//       </AlertDescription>
//     </Alert>
//   );
// }
