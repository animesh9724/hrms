// /**
//  * Widget: Upcoming Events Widget - UI Component
//  * Compact widget for dashboard
//  */

// 'use client';

// import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';
// import { Badge } from '@/shared/ui/badge';
// import { Skeleton } from '@/shared/ui/skeleton';
// import { Button } from '@/shared/ui/button';
// import { Calendar, ArrowRight } from 'lucide-react';
// import { useUpcomingEventsWidget } from '../model/useUpcomingEventsWidget';
// import {
//   formatEventDate,
//   formatEventTime,
//   EVENT_TYPE_COLORS,
// } from '@/entities/event';
// import { cn } from '@/shared/lib/utils';

// export interface UpcomingEventsWidgetProps {
//   employeeId: string;
//   limit?: number;
//   onViewAll?: () => void;
// }

// export function UpcomingEventsWidget({
//   employeeId,
//   limit = 5,
//   onViewAll,
// }: UpcomingEventsWidgetProps) {
//   const { events, isLoading } = useUpcomingEventsWidget({ employeeId, limit });

//   return (
//     <Card>
//       <CardHeader>
//         <div className="flex items-center justify-between">
//           <CardTitle className="flex items-center gap-2">
//             <Calendar className="h-5 w-5" />
//             Upcoming Events
//           </CardTitle>
//           {onViewAll && (
//             <Button variant="ghost" size="sm" onClick={onViewAll}>
//               View All
//               <ArrowRight className="ml-1 h-4 w-4" />
//             </Button>
//           )}
//         </div>
//       </CardHeader>

//       <CardContent>
//         {isLoading ? (
//           <div className="space-y-3">
//             {[...Array(3)].map((_, i) => (
//               <Skeleton key={i} className="h-16 w-full" />
//             ))}
//           </div>
//         ) : events.length === 0 ? (
//           <div className="py-6 text-center text-sm text-muted-foreground">
//             No upcoming events
//           </div>
//         ) : (
//           <div className="space-y-3">
//             {events.map((event) => (
//               <div
//                 key={event.id}
//                 className="flex items-start gap-3 rounded-lg border p-3 hover:bg-accent transition-colors cursor-pointer"
//               >
//                 <div
//                   className={cn(
//                     'h-2 w-2 rounded-full mt-2',
//                     `bg-${EVENT_TYPE_COLORS[event.type]}-500`
//                   )}
//                 />
//                 <div className="flex-1 min-w-0">
//                   <p className="font-medium text-sm truncate">{event.title}</p>
//                   <p className="text-xs text-muted-foreground mt-1">
//                     {formatEventDate(event.startDate)}
//                     {event.startTime && ` • ${formatEventTime(event.startTime)}`}
//                   </p>
//                   {event.location && (
//                     <p className="text-xs text-muted-foreground truncate mt-0.5">
//                       📍 {event.location}
//                     </p>
//                   )}
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </CardContent>
//     </Card>
//   );
// }
