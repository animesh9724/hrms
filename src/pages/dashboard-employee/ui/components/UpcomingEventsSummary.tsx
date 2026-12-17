import { useMemo } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import {
  ArrowRight,
  Clock,
  MapPin,
  Megaphone,
} from "lucide-react";
import {
  format,
  isAfter,
  isToday,
  isTomorrow,
  parseISO,
  startOfDay,
} from "date-fns";
import { EVENTS } from "data/events";
import type { Event } from "@/entities/event/model/types";
import UpcomingEventsIcon from "@/shared/assets/icons/upcoming-events.svg";

const CATEGORY_LABELS: Record<string, string> = {
  meeting: "Meeting",
  workshop: "Workshop",
  social: "Social",
  announcement: "Announcement",
  deadline: "Deadline",
  training: "Training",
};

function getDateLabel(dateString?: string) {
  if (!dateString) return "No date";

  const date = parseISO(dateString);

  if (isToday(date)) return "Today";
  if (isTomorrow(date)) return "Tomorrow";

  return format(date, "MMM d");
}

function getTimeLabel(event: Event) {
  if (event.time) return event.time;

  if (!event.startTime) return undefined;

  return `${event.startTime}${
    event.endTime ? ` - ${event.endTime}` : ""
  }`;
}

function getEventDate(event: Event) {
  return event.startDate ?? event.date;
}

export default function UpcomingEventsSummary() {
  const upcomingEvents = useMemo(() => {
    return EVENTS.filter((event) => {
      const eventDate = getEventDate(event);

      if (!eventDate) return false;

      const date = parseISO(eventDate);
      const today = startOfDay(new Date());

      return (
        (event.status === undefined ||
          event.status === "scheduled" ||
          event.status === "SCHEDULED") &&
        (isAfter(date, today) || isToday(date))
      );
    })
      .sort((a, b) => {
        if (a.is_pinned && !b.is_pinned) return -1;
        if (!a.is_pinned && b.is_pinned) return 1;

        return (
          parseISO(getEventDate(a) ?? "").getTime() -
          parseISO(getEventDate(b) ?? "").getTime()
        );
      })
      .slice(0, 6);
  }, []);

  return (
    <Card className="overflow-hidden rounded-2xl">

      {/* Header */}
      <CardHeader className="border-b bg-muted/40 p-5">
        <div className="flex items-center justify-between">

          <div className="flex items-center gap-4">
            <div className="flex h-20 w-20 items-center justify-center rounded-xl">
              <UpcomingEventsIcon/>
            </div>

            <div>
              <CardTitle className="text-lg">
                Notice Board
              </CardTitle>

              <p className="text-sm text-muted-foreground">
                Company announcements & upcoming events.
              </p>
            </div>
          </div>

          <Badge variant="secondary">
            {upcomingEvents.length} Events
          </Badge>
        </div>
      </CardHeader>

      {/* Body */}
      <CardContent className="p-0">
  {upcomingEvents.length === 0 ? (
    <div className="flex h-52 flex-col items-center justify-center gap-3">
      <Megaphone className="h-10 w-10 text-muted-foreground" />
      <p className="text-sm text-muted-foreground">
        No upcoming events
      </p>
    </div>
  ) : (
    <div className="space-y-3 p-4">
      {upcomingEvents.map((event) => {
        const categoryKey =
          event.category?.toLowerCase() ??
          event.type?.toLowerCase() ??
          "meeting";

        const category =
          CATEGORY_LABELS[categoryKey] ?? "Event";

        const eventDate = getEventDate(event);

        const time = getTimeLabel(event);

        const urgent =
          eventDate &&
          (isToday(parseISO(eventDate)) ||
            isTomorrow(parseISO(eventDate)));

        const date = eventDate ? parseISO(eventDate) : null;

        return (
          <div
            key={event.id}
            className="group rounded-xl border bg-card p-4 transition-all hover:border-primary/30 hover:bg-accent/30 hover:shadow-sm"
          >
            <div className="flex gap-4">

              {/* Calendar Date */}
              <div className="flex h-16 w-16 flex-shrink-0 flex-col items-center justify-center rounded-xl border bg-muted">
                <span className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                  {date ? format(date, "MMM") : "--"}
                </span>

                <span className="text-xl font-bold leading-none">
                  {date ? format(date, "dd") : "--"}
                </span>
              </div>

              {/* Event Details */}
              <div className="min-w-0 flex-1">

                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="truncate font-semibold text-foreground">
                    {event.title}
                  </h3>

                  <Badge variant="outline">
                    {category}
                  </Badge>

                  {urgent && (
                    <Badge>
                      {isToday(date!)
                        ? "Today"
                        : "Tomorrow"}
                    </Badge>
                  )}

                  {event.is_pinned && (
                    <Badge variant="secondary">
                      Pinned
                    </Badge>
                  )}
                </div>

                {event.description && (
                  <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                    {event.description}
                  </p>
                )}

                <div className="mt-3 flex flex-wrap gap-4 text-xs text-muted-foreground">
                  {time && (
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {time}
                    </span>
                  )}

                  {event.location && (
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" />
                      {event.location}
                    </span>
                  )}
                </div>
              </div>

              {/* Right Side */}
              <div className="flex flex-col items-end justify-between">
                <span className="text-xs text-muted-foreground">
                  {getDateLabel(eventDate)}
                </span>

                <Button
                  variant="ghost"
                  size="sm"
                  className="opacity-0 transition-opacity group-hover:opacity-100"
                >
                  View
                </Button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  )}

  <div className="flex justify-end border-t bg-muted/30 p-4">
    <Button className="gap-2">
      View All Events
      <ArrowRight className="h-4 w-4" />
    </Button>
  </div>
</CardContent>
    </Card>
  );
}