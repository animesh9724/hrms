'use client';

import { useMemo, useState } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/shared/ui/button';
import { useEvents } from '../model/useEvents';
import { EventCard } from './EventCard';
import { CategoryFilter } from '@/features/event/category-filter/ui/CategoryFilter';

export function EventListPage() {
  const { events, currentUser } = useEvents();
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredEvents = useMemo(() => {
    if (selectedCategory === 'all') return events;

    return events.filter((event) => {
      const category = event.category?.toLowerCase() ?? event.type?.toLowerCase();
      return category === selectedCategory;
    });
  }, [events, selectedCategory]);

  const canCreateEvents = currentUser.role === 'HR' || currentUser.role === 'ADMIN';

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900">Events</h1>
          <p className="mt-2 text-sm text-slate-500">
            Browse all company events and filter by category.
          </p>
        </div>

        {canCreateEvents && (
          <Button onClick={() => { /* open create event dialog */ }}>
            <Plus className="mr-2 h-4 w-4" />
            Create event
          </Button>
        )}
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-6">
        <div className="mb-5 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Category filter</h2>
            <p className="text-sm text-slate-500">
              Choose a category to narrow down the list.
            </p>
          </div>
        </div>

        <CategoryFilter active={selectedCategory} onChange={setSelectedCategory} />
      </div>

      {filteredEvents.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-200 bg-slate-50 p-12 text-center">
          <p className="text-sm text-slate-500">
            No events found for this category.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      )}
    </div>
  );
}