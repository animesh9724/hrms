/**
 * Feature: Approve Leave - Reject Button Component
 * Button to reject a leave request
 */

'use client';

import { Button } from '@/shared/ui/button';
import { useApproveLeaveStore } from '../model/store';

interface RejectButtonProps {
  leaveId: string;
  variant?: 'default' | 'outline' | 'ghost' | 'destructive';
  size?: 'sm' | 'default' | 'lg';
  className?: string;
}

export const RejectButton = ({
  leaveId,
  variant = 'destructive',
  size = 'default',
  className,
}: RejectButtonProps) => {
  const { openRejectModal } = useApproveLeaveStore();

  return (
    <Button
      variant={variant}
      size={size}
      className={className}
      onClick={() => openRejectModal(leaveId)}
    >
      Reject
    </Button>
  );
};
