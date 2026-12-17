import * as React from "react";
import { Card } from "./card";
import { cn } from "@/shared/lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  className?: string;
}

export const STAT_GRID_CLASS =
  "grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4";

export function StatCard({ title, value, subtitle, icon: Icon, className }: StatCardProps) {
  return (
    <Card
      className={cn(
        "group relative overflow-hidden rounded-2xl border bg-card/70 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg",
        className
      )}
    >
      <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-primary/15 via-primary/10 to-transparent" />
      <div className="absolute -right-8 -top-8 h-20 w-20 rounded-full bg-primary/5 blur-2xl transition-transform group-hover:scale-125" />
      <div className="relative p-3.5 sm:p-4 xl:p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-xs font-medium text-muted-foreground sm:text-sm">{title}</p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-foreground xl:mt-1.5 xl:text-3xl">
              {value}
            </h2>
          </div>
          <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-gradient-to-r from-primary/10 via-primary/5 to-background text-muted-foreground shadow-sm sm:h-11 sm:w-11 xl:h-12 xl:w-12">
            <Icon className="h-5 w-5 xl:h-6 xl:w-6" />
          </div>
        </div>
        <p className="mt-2 truncate text-xs text-muted-foreground sm:text-sm">{subtitle}</p>
      </div>
    </Card>
  );
}
