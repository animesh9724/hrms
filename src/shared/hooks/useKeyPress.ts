/**
 * Shared Hook: useKeyPress
 * 
 * React hook for detecting keyboard key presses.
 */

'use client';

import { useState, useEffect, useCallback } from 'react';

export type KeyboardModifiers = {
  ctrl?: boolean;
  shift?: boolean;
  alt?: boolean;
  meta?: boolean;
};

export type KeyPressOptions = KeyboardModifiers & {
  enabled?: boolean;
  target?: HTMLElement | Document;
};

/**
 * Hook for detecting single key press
 */
export function useKeyPress(
  targetKey: string,
  options: KeyPressOptions = {}
): boolean {
  const {
    ctrl = false,
    shift = false,
    alt = false,
    meta = false,
    enabled = true,
    target,
  } = options;

  const [keyPressed, setKeyPressed] = useState(false);

  useEffect(() => {
    if (!enabled) return;

    const element = target || document;

    const downHandler = (event: KeyboardEvent) => {
      const matchesKey = event.key === targetKey;
      const matchesModifiers =
        event.ctrlKey === ctrl &&
        event.shiftKey === shift &&
        event.altKey === alt &&
        event.metaKey === meta;

      if (matchesKey && matchesModifiers) {
        setKeyPressed(true);
      }
    };

    const upHandler = (event: KeyboardEvent) => {
      if (event.key === targetKey) {
        setKeyPressed(false);
      }
    };

    element.addEventListener('keydown', downHandler as any);
    element.addEventListener('keyup', upHandler as any);

    return () => {
      element.removeEventListener('keydown', downHandler as any);
      element.removeEventListener('keyup', upHandler as any);
    };
  }, [targetKey, ctrl, shift, alt, meta, enabled, target]);

  return keyPressed;
}

/**
 * Hook for detecting key combination
 */
export function useKeyCombo(
  keys: string[],
  callback: (event: KeyboardEvent) => void,
  options: Omit<KeyPressOptions, 'ctrl' | 'shift' | 'alt' | 'meta'> = {}
): void {
  const { enabled = true, target } = options;

  const keysPressed = new Set<string>();

  useEffect(() => {
    if (!enabled) return;

    const element = target || document;

    const downHandler = (event: KeyboardEvent) => {
      keysPressed.add(event.key);

      const allKeysPressed = keys.every(key => keysPressed.has(key));
      if (allKeysPressed) {
        event.preventDefault();
        callback(event);
      }
    };

    const upHandler = (event: KeyboardEvent) => {
      keysPressed.delete(event.key);
    };

    element.addEventListener('keydown', downHandler as any);
    element.addEventListener('keyup', upHandler as any);

    return () => {
      element.removeEventListener('keydown', downHandler as any);
      element.removeEventListener('keyup', upHandler as any);
      keysPressed.clear();
    };
  }, [keys, callback, enabled, target]);
}

/**
 * Hook for detecting keyboard shortcuts
 */
export function useKeyboardShortcut(
  key: string,
  callback: (event: KeyboardEvent) => void,
  options: KeyPressOptions = {}
): void {
  const {
    ctrl = false,
    shift = false,
    alt = false,
    meta = false,
    enabled = true,
    target,
  } = options;

  useEffect(() => {
    if (!enabled) return;

    const element = target || document;

    const handler = (event: KeyboardEvent) => {
      const matchesKey = event.key.toLowerCase() === key.toLowerCase();
      const matchesModifiers =
        event.ctrlKey === ctrl &&
        event.shiftKey === shift &&
        event.altKey === alt &&
        event.metaKey === meta;

      if (matchesKey && matchesModifiers) {
        event.preventDefault();
        callback(event);
      }
    };

    element.addEventListener('keydown', handler as any);

    return () => {
      element.removeEventListener('keydown', handler as any);
    };
  }, [key, callback, ctrl, shift, alt, meta, enabled, target]);
}

/**
 * Hook for detecting arrow keys
 */
export function useArrowKeys(callbacks: {
  onUp?: () => void;
  onDown?: () => void;
  onLeft?: () => void;
  onRight?: () => void;
  enabled?: boolean;
}): void {
  const { onUp, onDown, onLeft, onRight, enabled = true } = callbacks;

  useEffect(() => {
    if (!enabled) return;

    const handler = (event: KeyboardEvent) => {
      switch (event.key) {
        case 'ArrowUp':
          event.preventDefault();
          onUp?.();
          break;
        case 'ArrowDown':
          event.preventDefault();
          onDown?.();
          break;
        case 'ArrowLeft':
          event.preventDefault();
          onLeft?.();
          break;
        case 'ArrowRight':
          event.preventDefault();
          onRight?.();
          break;
      }
    };

    document.addEventListener('keydown', handler);

    return () => {
      document.removeEventListener('keydown', handler);
    };
  }, [onUp, onDown, onLeft, onRight, enabled]);
}

/**
 * Hook for detecting Enter key
 */
export function useEnterKey(
  callback: (event: KeyboardEvent) => void,
  enabled: boolean = true
): void {
  useKeyboardShortcut('Enter', callback, { enabled });
}

/**
 * Hook for detecting Escape key
 */
export function useEscapeKey(
  callback: (event: KeyboardEvent) => void,
  enabled: boolean = true
): void {
  useKeyboardShortcut('Escape', callback, { enabled });
}
