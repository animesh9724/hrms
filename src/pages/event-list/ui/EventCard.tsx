import { CalendarDays, Clock, MapPin, User, Pin } from 'lucide-react';
import { format, isToday, isTomorrow, parseISO } from 'date-fns';
import type { Event } from '@/entities/event/model/types';

const CATEGORY_CONFIG: Record<
  string,
  { label: string; bg: string; text: string; dot: string }
> = {
  meeting: {
    label: 'Meeting',
    bg: 'bg-sky-50',
    text: 'text-sky-700',
    dot: 'bg-sky-500',
  },
  workshop: {
    label: 'Workshop',
    bg: 'bg-violet-50',
    text: 'text-violet-700',
    dot: 'bg-violet-500',
  },
  social: {
    label: 'Social',
    bg: 'bg-amber-50',
    text: 'text-amber-700',
    dot: 'bg-amber-500',
  },
  announcement: {
    label: 'Announcement',
    bg: 'bg-rose-50',
    text: 'text-rose-700',
    dot: 'bg-rose-500',
  },
  deadline: {
    label: 'Deadline',
    bg: 'bg-red-50',
    text: 'text-red-700',
    dot: 'bg-red-500',
  },
  training: {
    label: 'Training',
    bg: 'bg-emerald-50',
    text: 'text-emerald-700',
    dot: 'bg-emerald-500',
  },
};

function getDateLabel(dateString?: string) {
  if (!dateString) return 'No date';

  const date = parseISO(dateString);

  if (isToday(date)) return 'Today';
  if (isTomorrow(date)) return 'Tomorrow';

  return format(date, 'EEE, MMM d');
}

type EventCardProps = {
  event: Event;
};

export function EventCard({ event }: EventCardProps) {
  const categoryKey = event.category?.toLowerCase() ?? event.type?.toLowerCase() ?? 'meeting';
  const category = CATEGORY_CONFIG[categoryKey] ?? CATEGORY_CONFIG.meeting;
  const eventDateLabel = getDateLabel(event.startDate ?? event.date);
  const eventTimeLabel =
    event.time ??
    (event.startTime ? `${event.startTime}${event.endTime ? ` - ${event.endTime}` : ''}` : undefined);
  const isUrgent =
    isToday(parseISO(event.startDate ?? event.date ?? '')) ||
    isTomorrow(parseISO(event.startDate ?? event.date ?? ''));

  return (
    <article
      className={`group relative overflow-hidden rounded-3xl border p-5 transition hover:-translate-y-0.5 hover:shadow-lg ${
        isUrgent
          ? 'border-orange-200 bg-orange-50/30'
          : 'border-slate-200 bg-white'
      }`}
    >
      {event.is_pinned && (
        <div className="absolute right-4 top-4">
          <Pin className="h-4 w-4 text-amber-500 fill-amber-500 rotate-45" />
        </div>
      )}

      <div className="mb-4 flex items-center justify-between">
        <span
          className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${category.bg} ${category.text}`}
        >
          <span className={`h-2.5 w-2.5 rounded-full ${category.dot}`} />
          {category.label}
        </span>
        <span className={`text-xs font-semibold ${isUrgent ? 'text-orange-600' : 'text-slate-500'}`}>
          {eventDateLabel}
        </span>
      </div>

      <h3 className="text-lg font-semibold text-slate-900">{event.title}</h3>

      {event.description && (
        <p className="mt-2 text-sm leading-6 text-slate-500 line-clamp-2">
          {event.description}
        </p>
      )}

      <div className="mt-5 flex flex-wrap gap-3 text-xs text-slate-500">
        {eventTimeLabel && (
          <span className="inline-flex items-center gap-2">
            <Clock className="h-3.5 w-3.5" />
            {eventTimeLabel}
          </span>
        )}
        {event.location && (
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5" />
            {event.location}
          </span>
        )}
        {event.organizer && (
          <span className="inline-flex items-center gap-2">
            <User className="h-3.5 w-3.5" />
            {event.organizer}
          </span>
        )}
      </div>
    </article>
  );
}