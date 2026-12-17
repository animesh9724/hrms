/**
 * Widget: Event Card
 * Displays individual event information in a card layout
 */

'use client';

import { useRouter } from 'next/navigation';
import { Event, EventScope, EventStatus } from '@/entities/event/model/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';
import { Badge } from '@/shared/ui/badge';
import { Button } from '@/shared/ui/button';
import { CalendarIcon, Clock, MapPin, Users, Video, Edit } from 'lucide-react';
import { format } from 'date-fns';

interface EventCardProps {
  event: Event;
  onEdit?: (event: Event) => void;
  canEdit?: boolean;
}

function getStatusVariant(status: EventStatus): 'default' | 'secondary' | 'destructive' | 'outline' {
  switch (status) {
    case EventStatus.SCHEDULED:
      return 'default';
    case EventStatus.ONGOING:
      return 'default';
    case EventStatus.COMPLETED:
      return 'secondary';
    case EventStatus.CANCELLED:
      return 'destructive';
    case EventStatus.POSTPONED:
      return 'outline';
    default:
      return 'secondary';
  }
}

export function EventCard({ event, onEdit, canEdit = false }: EventCardProps) {
  const router = useRouter();
  const eventDate = format(new Date(event.startDate), 'MMM dd, yyyy');
  const timeRange = event.isAllDay
    ? 'All Day'
    : `${event.startTime} - ${event.endTime}`;

  const handleCardClick = () => {
    router.push(`/events/${event.id}`);
  };

  const handleEditClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent card click
    onEdit?.(event);
  };

  return (
    <Card 
      className="hover:shadow-md transition-shadow cursor-pointer"
      onClick={handleCardClick}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-lg font-semibold text-primary">
            {event.title}
          </CardTitle>
          <div className="flex items-center gap-2">
            <Badge variant={getStatusVariant(event.status)}>
              {event.status}
            </Badge>
            {canEdit && onEdit && (
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={handleEditClick}
              >
                <Edit className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
        <div className="flex flex-wrap gap-2 mt-2">
          <Badge variant="secondary">
            {event.type.replace('_', ' ')}
          </Badge>
          {event.scope === EventScope.ORGANIZATION ? (
            <Badge variant="outline" className="text-primary border-primary">
              Organization-wide
            </Badge>
          ) : (
            <Badge variant="outline" className="text-muted-foreground">
              {event.orgUnitName}
            </Badge>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground line-clamp-2">
          {event.description}
        </p>

        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <CalendarIcon className="h-4 w-4 flex-shrink-0" />
            <span>{eventDate}</span>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4 flex-shrink-0" />
            <span>{timeRange}</span>
          </div>

          {event.isVirtual ? (
            <div className="flex items-center gap-2 text-sm text-primary">
              <Video className="h-4 w-4 flex-shrink-0" />
              <span>Virtual Event</span>
            </div>
          ) : event.location ? (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4 flex-shrink-0" />
              <span className="truncate">{event.location}</span>
            </div>
          ) : null}

          {event.attendeeCount !== null && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Users className="h-4 w-4 flex-shrink-0" />
              <span>{event.attendeeCount} attendees</span>
            </div>
          )}
        </div>

        <div className="pt-2 border-t text-xs text-muted-foreground">
          Created by <span className="font-medium">{event.createdByName}</span> (
          {event.createdByRole})
        </div>
      </CardContent>
    </Card>
  );
}
