/**
 * Feature: Approve Leave - Approve Leave Store
 * Local state management for leave approval workflow
 */

import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

interface ApproveLeaveState {
  // Modal state
  isApproveModalOpen: boolean;
  isRejectModalOpen: boolean;
  selectedLeaveId: string | null;
  
  // Form data
  approvalComments: string;
  rejectionReason: string;
  
  // UI state
  isSubmitting: boolean;
  error: string | null;
  
  // Actions
  openApproveModal: (leaveId: string) => void;
  openRejectModal: (leaveId: string) => void;
  closeModals: () => void;
  setApprovalComments: (comments: string) => void;
  setRejectionReason: (reason: string) => void;
  setSubmitting: (isSubmitting: boolean) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

const initialState = {
  isApproveModalOpen: false,
  isRejectModalOpen: false,
  selectedLeaveId: null,
  approvalComments: '',
  rejectionReason: '',
  isSubmitting: false,
  error: null,
};

export const useApproveLeaveStore = create<ApproveLeaveState>()(
  devtools(
    (set) => ({
      ...initialState,

      openApproveModal: (leaveId) =>
        set({
          isApproveModalOpen: true,
          isRejectModalOpen: false,
          selectedLeaveId: leaveId,
          error: null,
        }),

      openRejectModal: (leaveId) =>
        set({
          isRejectModalOpen: true,
          isApproveModalOpen: false,
          selectedLeaveId: leaveId,
          error: null,
        }),

      closeModals: () =>
        set({
          isApproveModalOpen: false,
          isRejectModalOpen: false,
          approvalComments: '',
          rejectionReason: '',
          error: null,
        }),

      setApprovalComments: (comments) =>
        set({ approvalComments: comments }),

      setRejectionReason: (reason) =>
        set({ rejectionReason: reason }),

      setSubmitting: (isSubmitting) =>
        set({ isSubmitting }),

      setError: (error) =>
        set({ error }),

      reset: () =>
        set(initialState),
    }),
    { name: 'ApproveLeaveStore' }
  )
);
