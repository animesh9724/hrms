/**
 * Shared: UI Component Types
 * Types for UI components and variants
 */

/**
 * Button variants
 */
export type ButtonVariant = 'default' | 'primary' | 'secondary' | 'destructive' | 'outline' | 'ghost' | 'link';

/**
 * Button sizes
 */
export type ButtonSize = 'sm' | 'default' | 'lg' | 'icon';

/**
 * Badge variants
 */
export type BadgeVariant = 'default' | 'secondary' | 'success' | 'warning' | 'error' | 'destructive' | 'outline';

/**
 * Alert variants
 */
export type AlertVariant = 'default' | 'info' | 'success' | 'warning' | 'error' | 'destructive';

/**
 * Input variants
 */
export type InputVariant = 'default' | 'error';

/**
 * Card variants
 */
export type CardVariant = 'default' | 'outlined' | 'elevated';

/**
 * Toast variants
 */
export type ToastVariant = 'default' | 'success' | 'error' | 'warning' | 'info' | 'destructive';

/**
 * Position types
 */
export type Position = 'top' | 'bottom' | 'left' | 'right' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';

/**
 * Orientation types
 */
export type Orientation = 'horizontal' | 'vertical';

/**
 * Theme modes
 */
export type ThemeMode = 'light' | 'dark' | 'system';

/**
 * Component with children
 */
export interface WithChildren {
  children?: React.ReactNode;
}

/**
 * Component with className
 */
export interface WithClassName {
  className?: string;
}

/**
 * Component with style
 */
export interface WithStyle {
  style?: React.CSSProperties;
}

/**
 * Base component props
 */
export interface BaseComponentProps extends WithChildren, WithClassName {}

/**
 * Clickable component props
 */
export interface ClickableProps {
  onClick?: () => void;
  disabled?: boolean;
}

/**
 * Form field props
 */
export interface FormFieldProps {
  name: string;
  label?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  placeholder?: string;
  helperText?: string;
}

/**
 * Icon props
 */
export interface IconProps extends WithClassName {
  size?: number | string;
  color?: string;
}
