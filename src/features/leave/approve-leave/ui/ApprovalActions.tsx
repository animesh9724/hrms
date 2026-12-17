/**
 * Feature: Approve Leave - Approval Actions Component
 * Combined component with approve and reject actions + modals
 */

'use client';

import { ApproveButton } from './ApproveButton';
import { RejectButton } from './RejectButton';
import { useApproveLeaveStore } from '../model/store';
import { useApproveLeave, useRejectLeave } from '../model/hooks';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/shared/ui/dialog';
import { Button } from '@/shared/ui/button';

interface ApprovalActionsProps {
  leaveId: string;
  className?: string;
}

export const ApprovalActions = ({ leaveId, className }: ApprovalActionsProps) => {
  const {
    isApproveModalOpen,
    isRejectModalOpen,
    closeModals,
    approvalComments,
    rejectionReason,
    setApprovalComments,
    setRejectionReason,
    isSubmitting,
    error,
  } = useApproveLeaveStore();

  const { handleApprove } = useApproveLeave();
  const { handleReject } = useRejectLeave();

  const onApprove = async () => {
    await handleApprove(leaveId, approvalComments);
  };

  const onReject = async () => {
    await handleReject(leaveId, rejectionReason);
  };

  return (
    <>
      <div className={`flex gap-2 ${className}`}>
        <ApproveButton leaveId={leaveId} size="sm" />
        <RejectButton leaveId={leaveId} size="sm" />
      </div>

      {/* Approve Modal */}
      <Dialog open={isApproveModalOpen} onOpenChange={closeModals}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Approve Leave Request</DialogTitle>
            <DialogDescription>
              Are you sure you want to approve this leave request?
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Comments (Optional)</label>
              <textarea
                value={approvalComments}
                onChange={(e) => setApprovalComments(e.target.value)}
                placeholder="Add any comments..."
                className="w-full px-3 py-2 border rounded-md min-h-[80px]"
              />
            </div>

            {error && (
              <div className="p-3 bg-destructive/10 border border-destructive/50 rounded-md">
                <p className="text-sm text-destructive">{error}</p>
              </div>
            )}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={closeModals} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button onClick={onApprove} disabled={isSubmitting}>
              {isSubmitting ? 'Approving...' : 'Approve'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Reject Modal */}
      <Dialog open={isRejectModalOpen} onOpenChange={closeModals}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reject Leave Request</DialogTitle>
            <DialogDescription>
              Please provide a reason for rejecting this leave request.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Rejection Reason *</label>
              <textarea
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                placeholder="Please provide a detailed reason for rejection..."
                className="w-full px-3 py-2 border rounded-md min-h-[100px]"
                required
                minLength={10}
              />
              <p className="text-xs text-muted-foreground">Minimum 10 characters required</p>
            </div>

            {error && (
              <div className="p-3 bg-destructive/10 border border-destructive/50 rounded-md">
                <p className="text-sm text-destructive">{error}</p>
              </div>
            )}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={closeModals} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={onReject}
              disabled={isSubmitting || rejectionReason.length < 10}
            >
              {isSubmitting ? 'Rejecting...' : 'Reject'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};
