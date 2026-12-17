// /**
//  * Feature: View Upcoming Events - List Component
//  */

// 'use client';

// import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';
// import { Skeleton } from '@/shared/ui/skeleton';
// import { UpcomingEventCard } from './UpcomingEventCard';
// import type { EventListItem } from '@/entities/event';
// import { Calendar } from 'lucide-react';

// export interface UpcomingEventsListProps {
//   events: EventListItem[];
//   isLoading: boolean;
//   onEventClick?: (event: EventListItem) => void;
// }

// export function UpcomingEventsList({
//   events,
//   isLoading,
//   onEventClick,
// }: UpcomingEventsListProps) {
//   if (isLoading) {
//     return (
//       <div className="space-y-4">
//         {[...Array(3)].map((_, i) => (
//           <Card key={i}>
//             <CardHeader>
//               <Skeleton className="h-6 w-3/4" />
//             </CardHeader>
//             <CardContent>
//               <Skeleton className="h-16 w-full" />
//             </CardContent>
//           </Card>
//         ))}
//       </div>
//     );
//   }

//   if (events.length === 0) {
//     return (
//       <Card>
//         <CardContent className="py-12 text-center">
//           <Calendar className="mx-auto h-12 w-12 text-muted-foreground opacity-50" />
//           <h3 className="mt-4 text-lg font-semibold">No upcoming events</h3>
//           <p className="mt-2 text-sm text-muted-foreground">
//             There are no events scheduled for the coming days.
//           </p>
//         </CardContent>
//       </Card>
//     );
//   }

//   return (
//     <div className="space-y-4">
//       {events.map((event) => (
//         <UpcomingEventCard
//           key={event.id}
//           event={event}
//           onClick={onEventClick ? () => onEventClick(event) : undefined}
//         />
//       ))}
//     </div>
//   );
// }
