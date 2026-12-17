/**
 * Shared Hook: useRouteChange
 * 
 * React hook for listening to route changes in Next.js.
 */

'use client';

import { useEffect, useRef } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

export type RouteChangeHandler = (url: string) => void;

/**
 * Hook for listening to route changes
 */
export function useRouteChange(
  onRouteChangeStart?: RouteChangeHandler,
  onRouteChangeComplete?: RouteChangeHandler
): void {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isFirstRender = useRef(true);

  useEffect(() => {
    // Skip first render
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const url = pathname + (searchParams?.toString() ? `?${searchParams.toString()}` : '');

    // Call start handler
    onRouteChangeStart?.(url);

    // Simulate complete after navigation
    const timer = setTimeout(() => {
      onRouteChangeComplete?.(url);
    }, 0);

    return () => clearTimeout(timer);
  }, [pathname, searchParams, onRouteChangeStart, onRouteChangeComplete]);
}

/**
 * Hook for tracking route history
 */
export function useRouteHistory(maxHistory: number = 10): string[] {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const history = useRef<string[]>([]);

  useEffect(() => {
    const url = pathname + (searchParams?.toString() ? `?${searchParams.toString()}` : '');
    
    // Add to history if different from last entry
    if (history.current[history.current.length - 1] !== url) {
      history.current = [...history.current, url].slice(-maxHistory);
    }
  }, [pathname, searchParams, maxHistory]);

  return history.current;
}

/**
 * Hook for detecting route changes with loading state
 */
export function useRouteChangeWithLoading(): {
  isNavigating: boolean;
  currentPath: string;
} {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isNavigating, setIsNavigating] = useRef(false);

  useEffect(() => {
    setIsNavigating(true);
    const timer = setTimeout(() => {
      setIsNavigating(false);
    }, 100);

    return () => clearTimeout(timer);
  }, [pathname, searchParams]);

  return {
    isNavigating: isNavigating.current,
    currentPath: pathname + (searchParams?.toString() ? `?${searchParams.toString()}` : ''),
  };
}

/**
 * Hook for previous route
 */
export function usePreviousRoute(): string | null {
  const history = useRouteHistory(2);
  return history.length >= 2 ? history[history.length - 2] : null;
}

/**
 * Hook for detecting route leave
 */
export function useRouteLeave(
  callback: (url: string) => void | Promise<void>
): void {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const previousUrl = useRef<string>('');

  useEffect(() => {
    const currentUrl = pathname + (searchParams?.toString() ? `?${searchParams.toString()}` : '');

    // Call callback when leaving previous route
    if (previousUrl.current && previousUrl.current !== currentUrl) {
      Promise.resolve(callback(previousUrl.current));
    }

    previousUrl.current = currentUrl;
  }, [pathname, searchParams, callback]);
}

/**
 * Hook for scroll restoration on route change
 */
export function useScrollRestoration(
  behavior: ScrollBehavior = 'smooth'
): void {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior,
    });
  }, [pathname, searchParams, behavior]);
}

/**
 * Hook for analytics tracking on route change
 */
export function useRouteAnalytics(
  trackPageView: (url: string) => void
): void {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const url = pathname + (searchParams?.toString() ? `?${searchParams.toString()}` : '');
    trackPageView(url);
  }, [pathname, searchParams, trackPageView]);
}
