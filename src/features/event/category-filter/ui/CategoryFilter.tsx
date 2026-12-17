import { cn } from '@/shared/lib/utils'; // if you have a cn helper
import type { MouseEvent } from 'react';

const CATEGORIES = [
  { value: 'all', label: 'All' },
  { value: 'meeting', label: 'Meetings' },
  { value: 'workshop', label: 'Workshops' },
  { value: 'social', label: 'Social' },
  { value: 'announcement', label: 'Announcements' },
  { value: 'deadline', label: 'Deadlines' },
  { value: 'training', label: 'Training' },
];

type CategoryFilterProps = {
  active: string;
  onChange: (value: string) => void;
};

export function CategoryFilter({ active, onChange }: CategoryFilterProps) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-1">
      {CATEGORIES.map((category) => (
        <button
          key={category.value}
          type="button"
          onClick={(event: MouseEvent<HTMLButtonElement>) => {
            event.preventDefault();
            onChange(category.value);
          }}
          className={cn(
            'relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200',
            active === category.value
              ? 'bg-primary text-white shadow-sm'
              : 'bg-muted text-muted-foreground hover:bg-slate-100'
          )}
        >
          {category.label}
        </button>
      ))}
    </div>
  );
}