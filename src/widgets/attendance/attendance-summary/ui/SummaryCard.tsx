'use client';

import { LucideIcon } from 'lucide-react';

import { Card } from '@/shared/ui/card';
import { cn } from '@/shared/lib/utils';

interface SummaryCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  iconColor?: string;
  iconBg?: string;
}

export function SummaryCard({
  title,
  value,
  subtitle,
  icon: Icon,
  iconColor,
  iconBg,
}: SummaryCardProps) {
  return (
   <Card className="border-border/50 p-3 shadow-sm transition-all hover:shadow-md">
  <div className="flex items-center justify-between gap-3">
    <div className="min-w-0 flex-1">
      <p className="text-xs text-muted-foreground">
        {title}
      </p>

      <p className="mt-1 text-2xl font-bold leading-none tracking-tight tabular-nums">
        {value}
      </p>

      {subtitle && (
        <p className="mt-1 truncate text-xs text-muted-foreground">
          {subtitle}
        </p>
      )}
    </div>

    <div
      className={cn(
        "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg",
        iconBg
      )}
    >
      <Icon className={cn("h-5 w-5", iconColor)} />
    </div>
  </div>
</Card>
  );
}