// /**
//  * Feature: View Upcoming Events - Event Card Component
//  */

// 'use client';

// import { Card, CardContent, CardHeader } from '@/shared/ui/card';
// import { Badge } from '@/shared/ui/badge';
// import type { EventListItem } from '@/entities/event';
// import {
//   formatEventDateTime,
//   formatRelativeTime,
//   EVENT_TYPE_LABELS,
//   EVENT_TYPE_COLORS,
//   EVENT_SCOPE_LABELS,
// } from '@/entities/event';
// import { Calendar, MapPin, Video } from 'lucide-react';
// import { cn } from '@/shared/lib/utils';

// export interface UpcomingEventCardProps {
//   event: EventListItem;
//   onClick?: () => void;
// }

// export function UpcomingEventCard({ event, onClick }: UpcomingEventCardProps) {
//   return (
//     <Card
//       className={cn(
//         'cursor-pointer transition-all hover:shadow-md',
//         onClick && 'hover:border-primary'
//       )}
//       onClick={onClick}
//     >
//       <CardHeader className="pb-3">
//         <div className="flex items-start justify-between gap-4">
//           <div className="flex-1">
//             <h3 className="font-semibold text-lg">{event.title}</h3>
//             <p className="text-sm text-muted-foreground mt-1">
//               {formatRelativeTime(event.startDate)}
//             </p>
//           </div>
//           <Badge
//             variant="outline"
//             className={cn(
//               `border-${EVENT_TYPE_COLORS[event.type]}-500 text-${EVENT_TYPE_COLORS[event.type]}-700`
//             )}
//           >
//             {EVENT_TYPE_LABELS[event.type]}
//           </Badge>
//         </div>
//       </CardHeader>

//       <CardContent className="space-y-2">
//         <div className="flex items-center gap-2 text-sm">
//           <Calendar className="h-4 w-4 text-muted-foreground" />
//           <span>{formatEventDateTime(event)}</span>
//         </div>

//         {event.isVirtual ? (
//           <div className="flex items-center gap-2 text-sm">
//             <Video className="h-4 w-4 text-muted-foreground" />
//             <span>Virtual Event</span>
//           </div>
//         ) : event.location ? (
//           <div className="flex items-center gap-2 text-sm">
//             <MapPin className="h-4 w-4 text-muted-foreground" />
//             <span>{event.location}</span>
//           </div>
//         ) : null}

//         <div className="flex items-center justify-between pt-2">
//           <span className="text-xs text-muted-foreground">
//             Organized by {event.createdByName}
//           </span>
//           {event.scope === 'ORG_UNIT' && event.orgUnitName && (
//             <Badge variant="secondary" className="text-xs">
//               {event.orgUnitName}
//             </Badge>
//           )}
//         </div>
//       </CardContent>
//     </Card>
//   );
// }
