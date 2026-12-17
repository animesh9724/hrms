/**
 * Shared Providers: App Providers
 * 
 * Combines all providers for the application.
 */

'use client';

import * as React from 'react';
import { ReactQueryProvider } from './ReactQueryProvider';
import { ThemeProvider } from './ThemeProvider';
import { AuthProvider } from './AuthProvider';
import { Toaster } from '@/shared/ui/toast';

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ReactQueryProvider>
      <ThemeProvider>
        <AuthProvider>
          {children}
          <Toaster />
        </AuthProvider>
      </ThemeProvider>
    </ReactQueryProvider>
  );
}
