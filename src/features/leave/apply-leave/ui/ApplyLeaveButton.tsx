/**
 * Feature: Apply Leave - Apply Leave Button
 * Button to trigger leave application modal
 */

'use client';

import { Button } from '@/shared/ui/button';
import { useApplyLeaveStore } from '../model/store';

interface ApplyLeaveButtonProps {
  variant?: 'default' | 'outline' | 'ghost';
  size?: 'default' | 'sm' | 'lg';
  className?: string;
}

export const ApplyLeaveButton = ({
  variant = 'default',
  size = 'default',
  className,
}: ApplyLeaveButtonProps) => {
  const openModal = useApplyLeaveStore((state) => state.openModal);

  return (
    <Button
      onClick={openModal}
      variant={variant}
      size={size}
      className={className}
    >
      Apply for Leave
    </Button>
  );
};
