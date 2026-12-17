/**
 * WFH store
 * Zustand store extracted from entities layer.
 */

import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import type { Wfh, WfhFilters, WfhStats } from '@/entities/wfh/model/types';

interface WfhState {
  wfhs: Wfh[];
  selectedWfh: Wfh | null;
  stats: WfhStats | null;
  isLoading: boolean;
  error: string | null;
  filters: WfhFilters;
  currentPage: number;
  pageSize: number;
  totalCount: number;
  setWfhs: (wfhs: Wfh[]) => void;
  addWfh: (wfh: Wfh) => void;
  updateWfh: (id: string, updates: Partial<Wfh>) => void;
  removeWfh: (id: string) => void;
  setSelectedWfh: (wfh: Wfh | null) => void;
  setStats: (stats: WfhStats) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setFilters: (filters: Partial<WfhFilters>) => void;
  clearFilters: () => void;
  setPage: (page: number) => void;
  setPageSize: (size: number) => void;
  setTotalCount: (count: number) => void;
  reset: () => void;
}

const initialState = {
  wfhs: [],
  selectedWfh: null,
  stats: null,
  isLoading: false,
  error: null,
  filters: {},
  currentPage: 1,
  pageSize: 10,
  totalCount: 0,
};

export const useWfhStore = create<WfhState>()(
  devtools(
    persist(
      (set) => ({
        ...initialState,
        setWfhs: (wfhs) => set({ wfhs }),
        addWfh: (wfh) =>
          set((state) => ({
            wfhs: [wfh, ...state.wfhs],
          })),
        updateWfh: (id, updates) =>
          set((state) => ({
            wfhs: state.wfhs.map((wfh) =>
              wfh.id === id ? { ...wfh, ...updates } : wfh
            ),
            selectedWfh:
              state.selectedWfh?.id === id
                ? { ...state.selectedWfh, ...updates }
                : state.selectedWfh,
          })),
        removeWfh: (id) =>
          set((state) => ({
            wfhs: state.wfhs.filter((wfh) => wfh.id !== id),
            selectedWfh:
              state.selectedWfh?.id === id ? null : state.selectedWfh,
          })),
        setSelectedWfh: (wfh) => set({ selectedWfh: wfh }),
        setStats: (stats) => set({ stats }),
        setLoading: (isLoading) => set({ isLoading }),
        setError: (error) => set({ error }),
        setFilters: (filters) =>
          set((state) => ({
            filters: { ...state.filters, ...filters },
            currentPage: 1,
          })),
        clearFilters: () =>
          set({
            filters: {},
            currentPage: 1,
          }),
        setPage: (currentPage) => set({ currentPage }),
        setPageSize: (pageSize) =>
          set({
            pageSize,
            currentPage: 1,
          }),
        setTotalCount: (totalCount) => set({ totalCount }),
        reset: () => set(initialState),
      }),
      {
        name: 'wfh-storage',
        partialize: (state) => ({
          filters: state.filters,
          pageSize: state.pageSize,
        }),
      }
    ),
    {
      name: 'WfhStore',
    }
  )
);

export const wfhSelectors = {
  selectWfhs: (state: WfhState) => state.wfhs,
  selectSelectedWfh: (state: WfhState) => state.selectedWfh,
  selectStats: (state: WfhState) => state.stats,
  selectIsLoading: (state: WfhState) => state.isLoading,
  selectError: (state: WfhState) => state.error,
  selectFilters: (state: WfhState) => state.filters,
  selectPagination: (state: WfhState) => ({
    currentPage: state.currentPage,
    pageSize: state.pageSize,
    totalCount: state.totalCount,
  }),
};
