/**
 * Shared Hook: useWindowSize
 * 
 * React hook for tracking window dimensions.
 */

'use client';

import { useState, useEffect } from 'react';

export interface WindowSize {
  width: number;
  height: number;
}

/**
 * Hook for tracking window size
 */
export function useWindowSize(): WindowSize {
  const [windowSize, setWindowSize] = useState<WindowSize>({
    width: typeof window !== 'undefined' ? window.innerWidth : 0,
    height: typeof window !== 'undefined' ? window.innerHeight : 0,
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener('resize', handleResize);

    // Call handler right away so state gets updated with initial window size
    handleResize();

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return windowSize;
}

/**
 * Hook for checking if window width is within a range
 */
export function useWindowWidth(): number {
  const { width } = useWindowSize();
  return width;
}

/**
 * Hook for checking if window height is within a range
 */
export function useWindowHeight(): number {
  const { height } = useWindowSize();
  return height;
}

/**
 * Hook for responsive breakpoints
 */
export function useBreakpoint() {
  const { width } = useWindowSize();

  return {
    isMobile: width < 640,
    isTablet: width >= 640 && width < 1024,
    isDesktop: width >= 1024,
    isLarge: width >= 1280,
    isXLarge: width >= 1536,
    width,
  };
}

/**
 * Hook for checking if viewport is in portrait or landscape mode
 */
export function useOrientation(): 'portrait' | 'landscape' {
  const { width, height } = useWindowSize();
  return width < height ? 'portrait' : 'landscape';
}

/**
 * Hook for getting viewport aspect ratio
 */
export function useAspectRatio(): number {
  const { width, height } = useWindowSize();
  return width / height;
}
