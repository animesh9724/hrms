/**
 * Shared Provider: Toast Provider
 * 
 * Toast notification provider using sonner.
 */

'use client';

import { Toaster } from 'sonner';
import { useTheme } from '../hooks/useTheme';

export interface ToastProviderProps {
  children?: React.ReactNode;
}

/**
 * Toast Provider component
 */
export function ToastProvider({ children }: ToastProviderProps) {
  const { resolvedTheme } = useTheme();

  return (
    <>
      {children}
      <Toaster
        theme={resolvedTheme === 'dark' ? 'dark' : 'light'}
        position="top-right"
        closeButton
        richColors
        expand={false}
        duration={4000}
        toastOptions={{
          classNames: {
            toast: 'group toast',
            title: 'toast-title',
            description: 'toast-description',
            actionButton: 'toast-action',
            cancelButton: 'toast-cancel',
            closeButton: 'toast-close',
            error: 'toast-error',
            success: 'toast-success',
            warning: 'toast-warning',
            info: 'toast-info',
          },
        }}
      />
    </>
  );
}
