/**
 * WFH Entity - Can Approve WFH
 * Check if user can approve WFH request
 */

import type { Wfh } from '../model/types';

/**
 * Check if user can approve a WFH request
 */
export function canApproveWfh(
  wfh: Wfh,
  userId: string,
  userRole: string
): { canApprove: boolean; reason?: string } {
  // WFH must be in pending status
  if (wfh.status !== 'PENDING') {
    return {
      canApprove: false,
      reason: `Cannot approve WFH with status: ${wfh.status}`,
    };
  }

  // User cannot approve their own WFH
  if (wfh.employeeId === userId) {
    return {
      canApprove: false,
      reason: 'Cannot approve your own WFH request',
    };
  }

  // Check if user is the assigned approver
  if (wfh.approverId && wfh.approverId === userId) {
    return { canApprove: true };
  }

  // Super admins and admins can approve any WFH
  if (userRole === 'super_admin' || userRole === 'admin') {
    return { canApprove: true };
  }

  // Managers can approve if they are the approver type
  if (userRole === 'manager' && wfh.approverType === 'SUPERVISOR') {
    return { canApprove: true };
  }

  return {
    canApprove: false,
    reason: 'Not authorized to approve this WFH request',
  };
}

/**
 * Check if user can cancel a WFH request
 */
export function canCancelWfh(
  wfh: Wfh,
  userId: string,
  userRole: string
): { canCancel: boolean; reason?: string } {
  // Only pending or approved WFH can be cancelled
  if (wfh.status !== 'PENDING' && wfh.status !== 'APPROVED') {
    return {
      canCancel: false,
      reason: `Cannot cancel WFH with status: ${wfh.status}`,
    };
  }

  // Check if WFH has already started
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const startDate = new Date(wfh.startDate);
  startDate.setHours(0, 0, 0, 0);

  if (startDate < today) {
    return {
      canCancel: false,
      reason: 'Cannot cancel WFH that has already started',
    };
  }

  // Employee can cancel their own WFH
  if (wfh.employeeId === userId) {
    return { canCancel: true };
  }

  // Admins can cancel any WFH
  if (userRole === 'super_admin' || userRole === 'admin') {
    return { canCancel: true };
  }

  return {
    canCancel: false,
    reason: 'Not authorized to cancel this WFH request',
  };
}

/**
 * Check if user can edit a WFH request
 */
export function canEditWfh(
  wfh: Wfh,
  userId: string,
  userRole: string
): { canEdit: boolean; reason?: string } {
  // Only pending WFH can be edited
  if (wfh.status !== 'PENDING') {
    return {
      canEdit: false,
      reason: `Cannot edit WFH with status: ${wfh.status}`,
    };
  }

  // Check if WFH has already started
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const startDate = new Date(wfh.startDate);
  startDate.setHours(0, 0, 0, 0);

  if (startDate < today) {
    return {
      canEdit: false,
      reason: 'Cannot edit WFH that has already started',
    };
  }

  // Employee can edit their own pending WFH
  if (wfh.employeeId === userId) {
    return { canEdit: true };
  }

  // Admins can edit any pending WFH
  if (userRole === 'super_admin' || userRole === 'admin') {
    return { canEdit: true };
  }

  return {
    canEdit: false,
    reason: 'Not authorized to edit this WFH request',
  };
}

/**
 * Check if user can delete a WFH request
 */
export function canDeleteWfh(
  wfh: Wfh,
  userId: string,
  userRole: string
): { canDelete: boolean; reason?: string } {
  // Only rejected or cancelled WFH can be deleted
  if (wfh.status !== 'REJECTED' && wfh.status !== 'CANCELLED') {
    return {
      canDelete: false,
      reason: 'Only rejected or cancelled WFH can be deleted',
    };
  }

  // Employee can delete their own rejected/cancelled WFH
  if (wfh.employeeId === userId) {
    return { canDelete: true };
  }

  // Admins can delete any WFH
  if (userRole === 'super_admin' || userRole === 'admin') {
    return { canDelete: true };
  }

  return {
    canDelete: false,
    reason: 'Not authorized to delete this WFH request',
  };
}

/**
 * Check if user can view WFH details
 */
export function canViewWfh(
  wfh: Wfh,
  userId: string,
  userRole: string
): boolean {
  // Employee can view their own WFH
  if (wfh.employeeId === userId) return true;

  // Approver can view WFH they need to approve
  if (wfh.approverId === userId) return true;

  // Admins and managers can view all WFH
  if (
    userRole === 'super_admin' ||
    userRole === 'admin' ||
    userRole === 'manager'
  ) {
    return true;
  }

  return false;
}
