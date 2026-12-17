/**
 * Feature: Cancel Event - Button Component
 */

'use client';

import { XCircle } from 'lucide-react';
import { Button } from '@/shared/ui/button';

export interface CancelEventButtonProps {
  onClick: () => void;
  disabled?: boolean;
  variant?: 'default' | 'outline' | 'ghost' | 'destructive';
  size?: 'default' | 'sm' | 'lg' | 'icon';
}

export function CancelEventButton({
  onClick,
  disabled = false,
  variant = 'destructive',
  size = 'sm',
}: CancelEventButtonProps) {
  return (
    <Button
      onClick={onClick}
      disabled={disabled}
      variant={variant}
      size={size}
    >
      <XCircle className="h-4 w-4 mr-2" />
      Cancel Event
    </Button>
  );
}
