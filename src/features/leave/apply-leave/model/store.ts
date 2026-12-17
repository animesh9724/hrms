/**
 * Feature: Apply Leave - Store
 * Local state management for leave application flow
 */

import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import type { LeaveType, CreateLeaveDTO } from '@/entities/leave';

interface ApplyLeaveStore {
  // State
  isModalOpen: boolean;
  isSubmitting: boolean;
  selectedLeaveType: LeaveType | null;
  formData: Partial<CreateLeaveDTO>;
  error: string | null;

  // Actions
  openModal: () => void;
  closeModal: () => void;
  setLeaveType: (type: LeaveType) => void;
  setFormData: (data: Partial<CreateLeaveDTO>) => void;
  setSubmitting: (submitting: boolean) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

const initialState = {
  isModalOpen: false,
  isSubmitting: false,
  selectedLeaveType: null,
  formData: {},
  error: null,
};

export const useApplyLeaveStore = create<ApplyLeaveStore>()(
  devtools(
    (set) => ({
      ...initialState,

      openModal: () => set({ isModalOpen: true }),

      closeModal: () => set({ isModalOpen: false, error: null }),

      setLeaveType: (type) => 
        set({ selectedLeaveType: type, formData: { leaveType: type } }),

      setFormData: (data) =>
        set((state) => ({
          formData: { ...state.formData, ...data },
        })),

      setSubmitting: (submitting) => set({ isSubmitting: submitting }),

      setError: (error) => set({ error }),

      reset: () => set(initialState),
    }),
    { name: 'ApplyLeaveStore' }
  )
);
