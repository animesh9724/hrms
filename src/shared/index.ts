/**
 * Shared Layer - FSD Architecture
 * 
 * The shared layer contains reusable code that can be used across all other layers.
 * It includes utilities, UI components, types, hooks, configuration, and providers.
 * 
 * Structure:
 * - lib/         - Utility functions and helpers
 * - config/      - Application configuration
 * - types/       - Shared TypeScript types
 * - hooks/       - Reusable React hooks
 * - ui/          - UI component library
 * - providers/   - React context providers
 */

// Utilities
export * from './lib/utils';
export * from './lib/api/client';
export * from './lib/api/endpoints';
export * from './lib/date/dateUtils';
export * from './lib/format/formatUtils';
export * from './lib/validation/schemas';

// Configuration
export * from './config';

// Types
export * from './types';

// Hooks
export * from './hooks';

// UI Components
export * from './ui';

// Providers
export * from './providers';
