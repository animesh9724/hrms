/**
 * Shared: useDisclosure Hook
 * Hook to manage open/close state (for modals, drawers, etc.)
 */

'use client';

import { useState, useCallback } from 'react';

interface UseDisclosureReturn {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  onToggle: () => void;
}

/**
 * Hook to manage disclosure state
 * @param initialState - Initial open/close state
 * @example const { isOpen, onOpen, onClose, onToggle } = useDisclosure();
 */
export function useDisclosure(initialState = false): UseDisclosureReturn {
  const [isOpen, setIsOpen] = useState(initialState);

  const onOpen = useCallback(() => setIsOpen(true), []);
  const onClose = useCallback(() => setIsOpen(false), []);
  const onToggle = useCallback(() => setIsOpen((prev) => !prev), []);

  return {
    isOpen,
    onOpen,
    onClose,
    onToggle,
  };
}
