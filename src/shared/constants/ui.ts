/**
 * Shared Constants: UI
 * 
 * UI-related constants.
 */

/**
 * Component sizes
 */
export const SIZES = {
  XS: 'xs',
  SM: 'sm',
  MD: 'md',
  LG: 'lg',
  XL: 'xl',
} as const;

export type Size = (typeof SIZES)[keyof typeof SIZES];

/**
 * Component variants
 */
export const VARIANTS = {
  DEFAULT: 'default',
  PRIMARY: 'primary',
  SECONDARY: 'secondary',
  SUCCESS: 'success',
  WARNING: 'warning',
  ERROR: 'error',
  INFO: 'info',
  GHOST: 'ghost',
  OUTLINE: 'outline',
  LINK: 'link',
} as const;

export type Variant = (typeof VARIANTS)[keyof typeof VARIANTS];

/**
 * Status types
 */
export const STATUSES = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
  CANCELLED: 'cancelled',
  ACTIVE: 'active',
  INACTIVE: 'inactive',
  COMPLETED: 'completed',
  IN_PROGRESS: 'in_progress',
  DRAFT: 'draft',
} as const;

export type Status = (typeof STATUSES)[keyof typeof STATUSES];

/**
 * Status colors
 */
export const STATUS_COLORS: Record<Status, string> = {
  pending: 'yellow',
  approved: 'green',
  rejected: 'red',
  cancelled: 'gray',
  active: 'green',
  inactive: 'gray',
  completed: 'green',
  in_progress: 'blue',
  draft: 'gray',
} as const;

/**
 * Status labels
 */
export const STATUS_LABELS: Record<Status, string> = {
  pending: 'Pending',
  approved: 'Approved',
  rejected: 'Rejected',
  cancelled: 'Cancelled',
  active: 'Active',
  inactive: 'Inactive',
  completed: 'Completed',
  in_progress: 'In Progress',
  draft: 'Draft',
} as const;

/**
 * Priority levels
 */
export const PRIORITIES = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  URGENT: 'urgent',
} as const;

export type Priority = (typeof PRIORITIES)[keyof typeof PRIORITIES];

/**
 * Priority colors
 */
export const PRIORITY_COLORS: Record<Priority, string> = {
  low: 'gray',
  medium: 'blue',
  high: 'orange',
  urgent: 'red',
} as const;

/**
 * Priority labels
 */
export const PRIORITY_LABELS: Record<Priority, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
  urgent: 'Urgent',
} as const;

/**
 * Toast types
 */
export const TOAST_TYPES = {
  SUCCESS: 'success',
  ERROR: 'error',
  WARNING: 'warning',
  INFO: 'info',
} as const;

export type ToastType = (typeof TOAST_TYPES)[keyof typeof TOAST_TYPES];

/**
 * Toast positions
 */
export const TOAST_POSITIONS = {
  TOP_LEFT: 'top-left',
  TOP_CENTER: 'top-center',
  TOP_RIGHT: 'top-right',
  BOTTOM_LEFT: 'bottom-left',
  BOTTOM_CENTER: 'bottom-center',
  BOTTOM_RIGHT: 'bottom-right',
} as const;

export type ToastPosition = (typeof TOAST_POSITIONS)[keyof typeof TOAST_POSITIONS];

/**
 * Loading states
 */
export const LOADING_STATES = {
  IDLE: 'idle',
  LOADING: 'loading',
  SUCCESS: 'success',
  ERROR: 'error',
} as const;

export type LoadingState = (typeof LOADING_STATES)[keyof typeof LOADING_STATES];

/**
 * Modal sizes
 */
export const MODAL_SIZES = {
  SM: 'sm',
  MD: 'md',
  LG: 'lg',
  XL: 'xl',
  FULL: 'full',
} as const;

export type ModalSize = (typeof MODAL_SIZES)[keyof typeof MODAL_SIZES];

/**
 * Table density
 */
export const TABLE_DENSITY = {
  COMFORTABLE: 'comfortable',
  COMPACT: 'compact',
  SPACIOUS: 'spacious',
} as const;

export type TableDensity = (typeof TABLE_DENSITY)[keyof typeof TABLE_DENSITY];

/**
 * Animation durations (ms)
 */
export const ANIMATION_DURATION = {
  FAST: 150,
  NORMAL: 200,
  SLOW: 300,
  SLOWER: 500,
} as const;

/**
 * Debounce delays (ms)
 */
export const DEBOUNCE_DELAY = {
  FAST: 150,
  NORMAL: 300,
  SLOW: 500,
  SEARCH: 500,
} as const;

/**
 * Pagination defaults
 */
export const PAGINATION_DEFAULTS = {
  PAGE: 1,
  PAGE_SIZE: 10,
  PAGE_SIZE_OPTIONS: [10, 25, 50, 100],
} as const;

/**
 * Avatar fallback colors
 */
export const AVATAR_COLORS = [
  'red',
  'orange',
  'amber',
  'yellow',
  'lime',
  'green',
  'emerald',
  'teal',
  'cyan',
  'sky',
  'blue',
  'indigo',
  'violet',
  'purple',
  'fuchsia',
  'pink',
  'rose',
] as const;

/**
 * File type icons
 */
export const FILE_TYPE_ICONS: Record<string, string> = {
  'image/jpeg': '🖼️',
  'image/png': '🖼️',
  'image/gif': '🖼️',
  'application/pdf': '📄',
  'application/msword': '📝',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': '📝',
  'application/vnd.ms-excel': '📊',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': '📊',
  'text/plain': '📄',
  'application/zip': '🗜️',
  default: '📎',
} as const;

/**
 * Empty state messages
 */
export const EMPTY_STATE_MESSAGES = {
  NO_DATA: 'No data available',
  NO_RESULTS: 'No results found',
  NO_ITEMS: 'No items to display',
  SEARCH_NO_RESULTS: 'No results match your search',
  FILTER_NO_RESULTS: 'No results match your filters',
} as const;

/**
 * Keyboard shortcuts
 */
export const KEYBOARD_SHORTCUTS = {
  SAVE: { key: 's', ctrl: true },
  CANCEL: { key: 'Escape' },
  SEARCH: { key: 'k', ctrl: true },
  NEW: { key: 'n', ctrl: true },
  HELP: { key: '?' },
} as const;
