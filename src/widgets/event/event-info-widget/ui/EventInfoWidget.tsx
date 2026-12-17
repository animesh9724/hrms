/**
 * Widget: Event Info
 * Displays comprehensive event information
 */

'use client';

import { Event, EventScope, EventStatus, EventType } from '@/entities/event/model/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';
import { Badge } from '@/shared/ui/badge';
import { Button } from '@/shared/ui/button';
import { Separator } from '@/shared/ui/separator';
import { 
  CalendarIcon, 
  Clock, 
  MapPin, 
  Users, 
  Video, 
  Edit,
  Globe,
  Building2,
  FileText,
} from 'lucide-react';
import { format } from 'date-fns';

interface EventInfoWidgetProps {
  event: Event;
  canEdit: boolean;
  onEdit: () => void;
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

export function EventInfoWidget({ event, canEdit, onEdit }: EventInfoWidgetProps) {
  const eventDate = format(new Date(event.startDate), 'MMMM dd, yyyy');
  const timeRange = event.isAllDay
    ? 'All Day'
    : `${event.startTime} - ${event.endTime}`;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <CardTitle className="text-2xl">Event Details</CardTitle>
            <p className="text-sm text-muted-foreground">
              Comprehensive information about this event
            </p>
          </div>
          {canEdit && (
            <Button onClick={onEdit} size="sm">
              <Edit className="h-4 w-4 mr-2" />
              Edit Event
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Status & Type */}
        <div className="flex flex-wrap gap-2">
          <Badge variant={getStatusVariant(event.status)}>
            {event.status}
          </Badge>
          <Badge variant="secondary">
            {event.type.replace('_', ' ')}
          </Badge>
          {event.scope === EventScope.ORGANIZATION ? (
            <Badge variant="outline" className="text-primary border-primary">
              <Globe className="h-3 w-3 mr-1" />
              Organization-wide
            </Badge>
          ) : (
            <Badge variant="outline" className="text-muted-foreground">
              <Building2 className="h-3 w-3 mr-1" />
              {event.orgUnitName}
            </Badge>
          )}
        </div>

        <Separator />

        {/* Description */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm font-medium">
            <FileText className="h-4 w-4 text-muted-foreground" />
            <span>Description</span>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed pl-6">
            {event.description}
          </p>
        </div>

        <Separator />

        {/* Date & Time */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm font-medium">
              <CalendarIcon className="h-4 w-4 text-muted-foreground" />
              <span>Date</span>
            </div>
            <p className="text-sm text-muted-foreground pl-6">{eventDate}</p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm font-medium">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span>Time</span>
            </div>
            <p className="text-sm text-muted-foreground pl-6">{timeRange}</p>
          </div>
        </div>

        <Separator />

        {/* Location */}
        <div className="space-y-2">
          {event.isVirtual ? (
            <>
              <div className="flex items-center gap-2 text-sm font-medium">
                <Video className="h-4 w-4 text-muted-foreground" />
                <span>Virtual Event</span>
              </div>
              {event.meetingLink && (
                <a
                  href={event.meetingLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-primary hover:underline pl-6 block"
                >
                  Join Meeting
                </a>
              )}
            </>
          ) : event.location ? (
            <>
              <div className="flex items-center gap-2 text-sm font-medium">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span>Location</span>
              </div>
              <p className="text-sm text-muted-foreground pl-6">{event.location}</p>
            </>
          ) : null}
        </div>

        {/* Attendee Count */}
        {event.attendeeCount !== null && (
          <>
            <Separator />
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Users className="h-4 w-4 text-muted-foreground" />
                <span>Expected Attendees</span>
              </div>
              <p className="text-sm text-muted-foreground pl-6">
                {event.attendeeCount} {event.attendeeCount === 1 ? 'person' : 'people'}
              </p>
            </div>
          </>
        )}

        <Separator />

        {/* Metadata */}
        <div className="grid gap-4 sm:grid-cols-2 text-xs text-muted-foreground">
          <div>
            <span className="font-medium">Created by:</span>{' '}
            {event.createdByName} ({event.createdByRole})
          </div>
          <div>
            <span className="font-medium">Created:</span>{' '}
            {format(new Date(event.createdAt), 'MMM dd, yyyy')}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
