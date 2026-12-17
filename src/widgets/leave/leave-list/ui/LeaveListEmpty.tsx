/**
 * Widget: Leave List - Empty State Component
 * Displayed when there are no leaves to show
 */

'use client';

import { Card } from '@/shared/ui/card';

interface LeaveListEmptyProps {
  message?: string;
  description?: string;
}

export const LeaveListEmpty = ({
  message = 'No leaves found',
  description = 'There are no leave requests to display.',
}: LeaveListEmptyProps) => {
  return (
    <Card className="p-12">
      <div className="text-center">
        <div className="mx-auto w-24 h-24 mb-4 flex items-center justify-center rounded-full bg-gray-100">
          <svg
            className="w-12 h-12 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{message}</h3>
        <p className="text-sm text-gray-500">{description}</p>
      </div>
    </Card>
  );
};
