/**
 * Shared Hook: usePagination
 * 
 * React hook for managing pagination state and calculations.
 */

'use client';

import { useState, useMemo, useCallback } from 'react';

export interface UsePaginationProps {
  totalItems: number;
  initialPage?: number;
  initialPageSize?: number;
  pageSizeOptions?: number[];
}

export interface PaginationState {
  currentPage: number;
  pageSize: number;
  totalPages: number;
  totalItems: number;
  startIndex: number;
  endIndex: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface PaginationActions {
  setPage: (page: number) => void;
  nextPage: () => void;
  previousPage: () => void;
  firstPage: () => void;
  lastPage: () => void;
  setPageSize: (size: number) => void;
  reset: () => void;
}

/**
 * Hook for managing pagination
 */
export function usePagination({
  totalItems,
  initialPage = 1,
  initialPageSize = 10,
  pageSizeOptions = [10, 25, 50, 100],
}: UsePaginationProps): [PaginationState, PaginationActions] {
  const [currentPage, setCurrentPage] = useState(initialPage);
  const [pageSize, setPageSizeState] = useState(initialPageSize);

  // Calculate pagination values
  const state = useMemo<PaginationState>(() => {
    const totalPages = Math.ceil(totalItems / pageSize) || 1;
    const safePage = Math.min(Math.max(1, currentPage), totalPages);
    const startIndex = (safePage - 1) * pageSize;
    const endIndex = Math.min(startIndex + pageSize, totalItems);

    return {
      currentPage: safePage,
      pageSize,
      totalPages,
      totalItems,
      startIndex,
      endIndex,
      hasNextPage: safePage < totalPages,
      hasPreviousPage: safePage > 1,
    };
  }, [currentPage, pageSize, totalItems]);

  // Actions
  const actions = useMemo<PaginationActions>(() => {
    return {
      setPage: (page: number) => {
        const safePage = Math.min(Math.max(1, page), state.totalPages);
        setCurrentPage(safePage);
      },

      nextPage: () => {
        if (state.hasNextPage) {
          setCurrentPage(prev => prev + 1);
        }
      },

      previousPage: () => {
        if (state.hasPreviousPage) {
          setCurrentPage(prev => prev - 1);
        }
      },

      firstPage: () => {
        setCurrentPage(1);
      },

      lastPage: () => {
        setCurrentPage(state.totalPages);
      },

      setPageSize: (size: number) => {
        if (pageSizeOptions.includes(size)) {
          setPageSizeState(size);
          setCurrentPage(1); // Reset to first page when changing page size
        }
      },

      reset: () => {
        setCurrentPage(initialPage);
        setPageSizeState(initialPageSize);
      },
    };
  }, [state, initialPage, initialPageSize, pageSizeOptions]);

  // Auto-adjust current page if it becomes invalid
  useMemo(() => {
    if (currentPage > state.totalPages && state.totalPages > 0) {
      setCurrentPage(state.totalPages);
    }
  }, [currentPage, state.totalPages]);

  return [state, actions];
}

/**
 * Generate page numbers for pagination UI
 */
export function generatePageNumbers(
  currentPage: number,
  totalPages: number,
  maxVisible: number = 7
): (number | string)[] {
  if (totalPages <= maxVisible) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const pages: (number | string)[] = [];
  const halfVisible = Math.floor(maxVisible / 2);

  let startPage = Math.max(1, currentPage - halfVisible);
  let endPage = Math.min(totalPages, currentPage + halfVisible);

  // Adjust if near start
  if (currentPage <= halfVisible) {
    endPage = maxVisible - 1;
  }

  // Adjust if near end
  if (currentPage >= totalPages - halfVisible) {
    startPage = totalPages - maxVisible + 2;
  }

  // Always show first page
  if (startPage > 1) {
    pages.push(1);
    if (startPage > 2) {
      pages.push('...');
    }
  }

  // Add middle pages
  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }

  // Always show last page
  if (endPage < totalPages) {
    if (endPage < totalPages - 1) {
      pages.push('...');
    }
    pages.push(totalPages);
  }

  return pages;
}
