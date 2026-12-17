/**
 * Feature: Update Event - Button Component
 */

'use client';

import { Pencil } from 'lucide-react';
import { Button } from '@/shared/ui/button';

export interface UpdateEventButtonProps {
  onClick: () => void;
  disabled?: boolean;
  variant?: 'default' | 'outline' | 'ghost';
  size?: 'default' | 'sm' | 'lg' | 'icon';
}

export function UpdateEventButton({
  onClick,
  disabled = false,
  variant = 'outline',
  size = 'sm',
}: UpdateEventButtonProps) {
  return (
    <Button
      onClick={onClick}
      disabled={disabled}
      variant={variant}
      size={size}
    >
      <Pencil className="h-4 w-4 mr-2" />
      Edit
    </Button>
  );
}
