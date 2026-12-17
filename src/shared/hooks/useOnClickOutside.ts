/**
 * Shared Hook: useOnClickOutside
 * 
 * React hook for detecting clicks outside an element.
 */

'use client';

import { useEffect, RefObject } from 'react';

type Handler = (event: MouseEvent | TouchEvent) => void;

/**
 * Hook that alerts clicks outside of the passed ref
 */
export function useOnClickOutside<T extends HTMLElement = HTMLElement>(
  ref: RefObject<T> | RefObject<T>[],
  handler: Handler,
  enabled: boolean = true
): void {
  useEffect(() => {
    if (!enabled) return;

    const listener = (event: MouseEvent | TouchEvent) => {
      const refs = Array.isArray(ref) ? ref : [ref];

      // Do nothing if clicking ref's element or descendent elements
      const isClickInside = refs.some(r => {
        const element = r.current;
        if (!element) return false;
        return element.contains(event.target as Node);
      });

      if (!isClickInside) {
        handler(event);
      }
    };

    document.addEventListener('mousedown', listener);
    document.addEventListener('touchstart', listener);

    return () => {
      document.removeEventListener('mousedown', listener);
      document.removeEventListener('touchstart', listener);
    };
  }, [ref, handler, enabled]);
}

/**
 * Hook for handling escape key press
 */
export function useOnEscapeKey(
  handler: (event: KeyboardEvent) => void,
  enabled: boolean = true
): void {
  useEffect(() => {
    if (!enabled) return;

    const listener = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handler(event);
      }
    };

    document.addEventListener('keydown', listener);

    return () => {
      document.removeEventListener('keydown', listener);
    };
  }, [handler, enabled]);
}

/**
 * Combined hook for click outside and escape key
 */
export function useOnClickOutsideOrEscape<T extends HTMLElement = HTMLElement>(
  ref: RefObject<T> | RefObject<T>[],
  handler: () => void,
  enabled: boolean = true
): void {
  useOnClickOutside(ref, handler, enabled);
  useOnEscapeKey(handler, enabled);
}
