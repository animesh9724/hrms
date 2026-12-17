/**
 * Shared: useCopyToClipboard Hook
 * Hook to copy text to clipboard
 */

'use client';

import { useState } from 'react';

interface CopyToClipboardReturn {
  isCopied: boolean;
  copy: (text: string) => Promise<void>;
  reset: () => void;
}

/**
 * Hook to copy text to clipboard
 * @example const { isCopied, copy } = useCopyToClipboard();
 */
export function useCopyToClipboard(): CopyToClipboardReturn {
  const [isCopied, setIsCopied] = useState(false);

  const copy = async (text: string) => {
    if (!navigator?.clipboard) {
      console.warn('Clipboard not supported');
      return;
    }

    try {
      await navigator.clipboard.writeText(text);
      setIsCopied(true);
      
      // Reset after 2 seconds
      setTimeout(() => {
        setIsCopied(false);
      }, 2000);
    } catch (error) {
      console.error('Failed to copy:', error);
      setIsCopied(false);
    }
  };

  const reset = () => {
    setIsCopied(false);
  };

  return { isCopied, copy, reset };
}
