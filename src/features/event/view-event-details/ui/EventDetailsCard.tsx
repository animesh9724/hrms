/**
 * Feature: View Event Details - Event Details Card Component
 */

'use client';

import {
  formatEventDateTime,
  formatRelativeTime,
  EVENT_TYPE_LABELS,
  EVENT_TYPE_ICONS,
  EVENT_SCOPE_LABELS,
  EVENT_STATUS_LABELS,
  calculateEventDuration,
} from '@/entities/event';
import type { Event } from '@/entities/event';
import { Badge } from '@/shared/ui/badge';
import { Calendar, Clock, MapPin, Video, Users, User } from 'lucide-react';

export interface EventDetailsCardProps {
  event: Event;
}

export function EventDetailsCard({ event }: EventDetailsCardProps) {
  const Icon = EVENT_TYPE_ICONS[event.type];
  const duration = calculateEventDuration(event.startDate, event.endDate);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-start gap-3 mb-2">
          <Icon className="h-6 w-6 text-primary mt-1" />
          <div className="flex-1">
            <h3 className="text-2xl font-semibold">{event.title}</h3>
            <p className="text-sm text-muted-foreground mt-1">
              {formatRelativeTime(event.startDate)}
            </p>
          </div>
        </div>

        {/* Badges */}
        <div className="flex flex-wrap gap-2 mt-3">
          <Badge variant="outline">{EVENT_TYPE_LABELS[event.type]}</Badge>
          <Badge variant="outline">{EVENT_SCOPE_LABELS[event.scope]}</Badge>
          <Badge
            variant={
              event.status === 'SCHEDULED'
                ? 'default'
                : event.status === 'CANCELLED'
                ? 'destructive'
                : 'secondary'
            }
          >
            {EVENT_STATUS_LABELS[event.status]}
          </Badge>
        </div>
      </div>

      {/* Description */}
      {event.description && (
        <div>
          <p className="text-sm text-muted-foreground whitespace-pre-wrap">
            {event.description}
          </p>
        </div>
      )}

      {/* Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Start Date */}
        <div className="flex items-start gap-3">
          <Calendar className="h-4 w-4 text-muted-foreground mt-0.5" />
          <div>
            <p className="text-sm font-medium">Start</p>
            <p className="text-sm text-muted-foreground">
              {formatEventDateTime(event.startDate, event.startTime, event.isAllDay)}
            </p>
          </div>
        </div>

        {/* End Date */}
        <div className="flex items-start gap-3">
          <Calendar className="h-4 w-4 text-muted-foreground mt-0.5" />
          <div>
            <p className="text-sm font-medium">End</p>
            <p className="text-sm text-muted-foreground">
              {formatEventDateTime(event.endDate, event.endTime, event.isAllDay)}
            </p>
          </div>
        </div>

        {/* Duration */}
        {duration && (
          <div className="flex items-start gap-3">
            <Clock className="h-4 w-4 text-muted-foreground mt-0.5" />
            <div>
              <p className="text-sm font-medium">Duration</p>
              <p className="text-sm text-muted-foreground">{duration}</p>
            </div>
          </div>
        )}

        {/* Location or Meeting Link */}
        {event.isVirtual ? (
          <div className="flex items-start gap-3">
            <Video className="h-4 w-4 text-muted-foreground mt-0.5" />
            <div>
              <p className="text-sm font-medium">Meeting Link</p>
              <a
                href={event.meetingLink || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-primary hover:underline"
              >
                Join Virtual Meeting
              </a>
            </div>
          </div>
        ) : event.location ? (
          <div className="flex items-start gap-3">
            <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
            <div>
              <p className="text-sm font-medium">Location</p>
              <p className="text-sm text-muted-foreground">{event.location}</p>
            </div>
          </div>
        ) : null}

        {/* Organizer */}
        <div className="flex items-start gap-3">
          <User className="h-4 w-4 text-muted-foreground mt-0.5" />
          <div>
            <p className="text-sm font-medium">Organizer</p>
            <p className="text-sm text-muted-foreground">
              {event.organizerName || 'Unknown'}
            </p>
          </div>
        </div>

        {/* Org Unit */}
        {event.orgUnitName && (
          <div className="flex items-start gap-3">
            <Users className="h-4 w-4 text-muted-foreground mt-0.5" />
            <div>
              <p className="text-sm font-medium">Organization Unit</p>
              <p className="text-sm text-muted-foreground">
                {event.orgUnitName}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Cancellation Info */}
      {event.status === 'CANCELLED' && event.cancellationReason && (
        <div className="rounded-lg bg-destructive/10 p-4 border border-destructive/20">
          <p className="text-sm font-semibold text-destructive mb-2">
            Cancellation Reason
          </p>
          <p className="text-sm text-muted-foreground whitespace-pre-wrap">
            {event.cancellationReason}
          </p>
          {event.cancelledAt && (
            <p className="text-xs text-muted-foreground mt-2">
              Cancelled on {new Date(event.cancelledAt).toLocaleDateString()}
            </p>
          )}
        </div>
      )}

      {/* Metadata */}
      <div className="pt-4 border-t text-xs text-muted-foreground space-y-1">
        <p>Created on {new Date(event.createdAt).toLocaleDateString()}</p>
        {event.updatedAt && event.updatedAt !== event.createdAt && (
          <p>Last updated on {new Date(event.updatedAt).toLocaleDateString()}</p>
        )}
      </div>
    </div>
  );
}
