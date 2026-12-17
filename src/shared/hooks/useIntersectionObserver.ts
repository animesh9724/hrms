/**
 * Shared Hook: useIntersectionObserver
 * 
 * React hook for detecting when an element enters/exits the viewport.
 */

'use client';

import { useEffect, useState, useRef, RefObject } from 'react';

export interface UseIntersectionObserverOptions {
  threshold?: number | number[];
  root?: Element | null;
  rootMargin?: string;
  freezeOnceVisible?: boolean;
  initialIsIntersecting?: boolean;
}

/**
 * Hook for observing element visibility in viewport
 */
export function useIntersectionObserver<T extends Element = HTMLDivElement>(
  options: UseIntersectionObserverOptions = {}
): [RefObject<T>, boolean, IntersectionObserverEntry | null] {
  const {
    threshold = 0,
    root = null,
    rootMargin = '0px',
    freezeOnceVisible = false,
    initialIsIntersecting = false,
  } = options;

  const elementRef = useRef<T>(null);
  const [isIntersecting, setIsIntersecting] = useState(initialIsIntersecting);
  const [entry, setEntry] = useState<IntersectionObserverEntry | null>(null);

  const frozen = useRef(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    // Don't re-observe if frozen
    if (frozen.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setEntry(entry);
        setIsIntersecting(entry.isIntersecting);

        if (entry.isIntersecting && freezeOnceVisible) {
          frozen.current = true;
          observer.disconnect();
        }
      },
      {
        threshold,
        root,
        rootMargin,
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [threshold, root, rootMargin, freezeOnceVisible]);

  return [elementRef, isIntersecting, entry];
}

/**
 * Hook for infinite scroll detection
 */
export function useInfiniteScroll<T extends Element = HTMLDivElement>(
  onLoadMore: () => void | Promise<void>,
  options: Omit<UseIntersectionObserverOptions, 'freezeOnceVisible'> & {
    enabled?: boolean;
    rootMargin?: string;
  } = {}
): RefObject<T> {
  const { enabled = true, rootMargin = '200px', ...rest } = options;

  const [ref, isIntersecting] = useIntersectionObserver<T>({
    rootMargin,
    ...rest,
  });

  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isIntersecting && enabled && !isLoading) {
      setIsLoading(true);
      Promise.resolve(onLoadMore()).finally(() => {
        setIsLoading(false);
      });
    }
  }, [isIntersecting, enabled, isLoading, onLoadMore]);

  return ref;
}

/**
 * Hook for lazy loading images
 */
export function useLazyLoad<T extends HTMLImageElement>(
  src: string,
  options: UseIntersectionObserverOptions = {}
): [RefObject<T>, boolean] {
  const [ref, isIntersecting] = useIntersectionObserver<T>({
    freezeOnceVisible: true,
    ...options,
  });

  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (isIntersecting && ref.current && !loaded) {
      ref.current.src = src;
      ref.current.onload = () => setLoaded(true);
    }
  }, [isIntersecting, src, loaded, ref]);

  return [ref, loaded];
}
