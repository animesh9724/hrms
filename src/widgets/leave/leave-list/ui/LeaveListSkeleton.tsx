/**
 * Widget: Leave List - Skeleton Loading Component
 * Loading state for leave list
 */

'use client';

import { Card } from '@/shared/ui/card';

interface LeaveListSkeletonProps {
  count?: number;
}

export const LeaveListSkeleton = ({ count = 3 }: LeaveListSkeletonProps) => {
  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, index) => (
        <Card key={index} className="p-4">
          <div className="animate-pulse space-y-3">
            <div className="flex items-center gap-2">
              <div className="h-6 w-20 bg-muted rounded"></div>
              <div className="h-6 w-24 bg-muted rounded"></div>
            </div>
            <div className="h-4 bg-muted rounded w-3/4"></div>
            <div className="h-3 bg-muted rounded w-full"></div>
            <div className="h-3 bg-muted rounded w-5/6"></div>
          </div>
        </Card>
      ))}
    </div>
  );
};
