/**
 * Shared Types: Pagination
 * 
 * Pagination-related types.
 */

/**
 * Pagination parameters
 */
export interface PaginationParams {
  page: number;
  pageSize: number;
  totalItems?: number;
}

/**
 * Pagination state
 */
export interface PaginationState extends PaginationParams {
  totalPages: number;
  startIndex: number;
  endIndex: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

/**
 * Pagination options
 */
export interface PaginationOptions {
  initialPage?: number;
  initialPageSize?: number;
  pageSizeOptions?: number[];
  maxPageSize?: number;
}

/**
 * Paginated data
 */
export interface PaginatedData<T = unknown> {
  items: T[];
  pagination: PaginationState;
}

/**
 * Pagination actions
 */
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
 * Server-side pagination params
 */
export interface ServerPaginationParams {
  page: number;
  limit: number;
  offset?: number;
}

/**
 * Cursor-based pagination params
 */
export interface CursorPaginationParams {
  cursor?: string;
  limit: number;
  direction?: 'forward' | 'backward';
}

/**
 * Cursor-based pagination response
 */
export interface CursorPaginatedResponse<T = unknown> {
  items: T[];
  nextCursor?: string;
  previousCursor?: string;
  hasMore: boolean;
}

/**
 * Infinite scroll state
 */
export interface InfiniteScrollState<T = unknown> {
  pages: T[][];
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  fetchNextPage: () => void;
}
