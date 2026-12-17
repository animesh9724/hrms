/**
 * Feature: Delete Event - Button Component
 */

'use client';

import { Trash2 } from 'lucide-react';
import { Button } from '@/shared/ui/button';

export interface DeleteEventButtonProps {
  onClick: () => void;
  disabled?: boolean;
  variant?: 'default' | 'outline' | 'ghost' | 'destructive';
  size?: 'default' | 'sm' | 'lg' | 'icon';
}

export function DeleteEventButton({
  onClick,
  disabled = false,
  variant = 'destructive',
  size = 'sm',
}: DeleteEventButtonProps) {
  return (
    <Button
      onClick={onClick}
      disabled={disabled}
      variant={variant}
      size={size}
    >
      <Trash2 className="h-4 w-4 mr-2" />
      Delete
    </Button>
  );
}
