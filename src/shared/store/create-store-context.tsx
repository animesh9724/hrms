/**
 * Shared: Per-request store context
 *
 * Creates a Zustand store that lives for the lifetime of a React subtree
 * (typically one page instance) instead of a module-level singleton.
 * The store is created lazily via useState initializer, so each mounted
 * page gets a fresh, isolated store — the "store per request" pattern
 * for the App Router.
 */

'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';
import { useStore, type StoreApi } from 'zustand';

export interface StoreContext<TState> {
  StoreProvider: (props: { children: ReactNode }) => ReactNode;
  useStoreContext: <TSelected>(
    selector: (state: TState) => TSelected
  ) => TSelected;
}

export function createStoreContext<TState>(
  initStore: () => StoreApi<TState>
): StoreContext<TState> {
  const Context = createContext<StoreApi<TState> | null>(null);

  function StoreProvider({ children }: { children: ReactNode }) {
    const [store] = useState<StoreApi<TState>>(() => initStore());
    return (
      <Context.Provider value={store}>{children}</Context.Provider>
    );
  }

  function useStoreContext<TSelected>(
    selector: (state: TState) => TSelected
  ): TSelected {
    const store = useContext(Context);
    if (!store) {
      throw new Error(
        'useStoreContext must be used within the matching StoreProvider'
      );
    }
    return useStore(store, selector);
  }

  return { StoreProvider, useStoreContext };
}
