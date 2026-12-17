/**
 * Feature: Approve Leave - Approve Button Component
 * Button to approve a leave request
 */

'use client';

import { Button } from '@/shared/ui/button';
import { useApproveLeaveStore } from '../model/store';

interface ApproveButtonProps {
  leaveId: string;
  variant?: 'default' | 'outline' | 'ghost';
  size?: 'sm' | 'default' | 'lg';
  className?: string;
}

export const ApproveButton = ({
  leaveId,
  variant = 'default',
  size = 'default',
  className,
}: ApproveButtonProps) => {
  const { openApproveModal } = useApproveLeaveStore();

  return (
    <Button
      variant={variant}
      size={size}
      className={className}
      onClick={() => openApproveModal(leaveId)}
    >
      Approve
    </Button>
  );
};
