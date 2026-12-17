/**
 * Shared Types: Filter
 * 
 * Filter and search types.
 */

/**
 * Filter operator types
 */
export type FilterOperator =
  | 'equals'
  | 'notEquals'
  | 'contains'
  | 'notContains'
  | 'startsWith'
  | 'endsWith'
  | 'greaterThan'
  | 'greaterThanOrEqual'
  | 'lessThan'
  | 'lessThanOrEqual'
  | 'in'
  | 'notIn'
  | 'between'
  | 'isNull'
  | 'isNotNull'
  | 'isEmpty'
  | 'isNotEmpty';

/**
 * Filter condition
 */
export interface FilterCondition {
  field: string;
  operator: FilterOperator;
  value?: unknown;
  values?: unknown[];
}

/**
 * Filter group with AND/OR logic
 */
export interface FilterGroup {
  operator: 'AND' | 'OR';
  conditions: (FilterCondition | FilterGroup)[];
}

/**
 * Filter params
 */
export interface FilterParams {
  filters?: FilterGroup;
  search?: string;
  searchFields?: string[];
}

/**
 * Sort params
 */
export interface SortParams {
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

/**
 * Combined filter and sort params
 */
export interface FilterSortParams extends FilterParams, SortParams {}

/**
 * Date range filter
 */
export interface DateRangeFilter {
  startDate: string | Date;
  endDate: string | Date;
}

/**
 * Numeric range filter
 */
export interface NumericRangeFilter {
  min?: number;
  max?: number;
}

/**
 * Multi-select filter
 */
export interface MultiSelectFilter {
  field: string;
  values: (string | number)[];
  matchAll?: boolean; // AND vs OR logic
}

/**
 * Search config
 */
export interface SearchConfig {
  placeholder?: string;
  fields: string[];
  minLength?: number;
  debounceMs?: number;
  caseSensitive?: boolean;
  fuzzy?: boolean;
}

/**
 * Filter option for dropdowns
 */
export interface FilterOption {
  label: string;
  value: string | number;
  count?: number;
  disabled?: boolean;
}

/**
 * Filter field definition
 */
export interface FilterField {
  key: string;
  label: string;
  type: 'text' | 'number' | 'date' | 'select' | 'multiselect' | 'boolean' | 'daterange';
  operators?: FilterOperator[];
  options?: FilterOption[];
  placeholder?: string;
  defaultValue?: unknown;
}

/**
 * Active filter (for UI display)
 */
export interface ActiveFilter {
  field: string;
  fieldLabel: string;
  operator: FilterOperator;
  value: unknown;
  displayValue: string;
}

/**
 * Filter preset
 */
export interface FilterPreset {
  id: string;
  name: string;
  description?: string;
  filters: FilterGroup;
  isDefault?: boolean;
  isSystem?: boolean;
}

/**
 * Filter state
 */
export interface FilterState {
  filters: FilterCondition[];
  search: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  activePreset?: string;
}

/**
 * Filter actions
 */
export interface FilterActions {
  addFilter: (condition: FilterCondition) => void;
  removeFilter: (index: number) => void;
  updateFilter: (index: number, condition: FilterCondition) => void;
  clearFilters: () => void;
  setSearch: (search: string) => void;
  setSort: (sortBy: string, sortOrder: 'asc' | 'desc') => void;
  applyPreset: (preset: FilterPreset) => void;
  reset: () => void;
}
