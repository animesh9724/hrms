/**
 * Shared Lib: Format Currency
 * 
 * Currency formatting utilities.
 */

export interface CurrencyFormatOptions {
  locale?: string;
  currency?: string;
  minimumFractionDigits?: number;
  maximumFractionDigits?: number;
  showSymbol?: boolean;
}

/**
 * Format number as currency
 */
export function formatCurrency(
  amount: number,
  options: CurrencyFormatOptions = {}
): string {
  const {
    locale = 'en-US',
    currency = 'USD',
    minimumFractionDigits = 2,
    maximumFractionDigits = 2,
    showSymbol = true,
  } = options;

  try {
    const formatter = new Intl.NumberFormat(locale, {
      style: showSymbol ? 'currency' : 'decimal',
      currency: showSymbol ? currency : undefined,
      minimumFractionDigits,
      maximumFractionDigits,
    });

    return formatter.format(amount);
  } catch (error) {
    console.error('Error formatting currency:', error);
    return amount.toFixed(minimumFractionDigits);
  }
}

/**
 * Format USD currency
 */
export function formatUSD(amount: number): string {
  return formatCurrency(amount, { currency: 'USD', locale: 'en-US' });
}

/**
 * Format EUR currency
 */
export function formatEUR(amount: number): string {
  return formatCurrency(amount, { currency: 'EUR', locale: 'de-DE' });
}

/**
 * Format GBP currency
 */
export function formatGBP(amount: number): string {
  return formatCurrency(amount, { currency: 'GBP', locale: 'en-GB' });
}

/**
 * Format INR currency
 */
export function formatINR(amount: number): string {
  return formatCurrency(amount, { currency: 'INR', locale: 'en-IN' });
}

/**
 * Parse currency string to number
 */
export function parseCurrency(currencyString: string): number {
  // Remove currency symbols and separators
  const cleaned = currencyString.replace(/[^0-9.-]+/g, '');
  const parsed = parseFloat(cleaned);
  return isNaN(parsed) ? 0 : parsed;
}

/**
 * Format currency with compact notation (e.g., $1.2K, $3.4M)
 */
export function formatCurrencyCompact(
  amount: number,
  options: Omit<CurrencyFormatOptions, 'minimumFractionDigits' | 'maximumFractionDigits'> = {}
): string {
  const { locale = 'en-US', currency = 'USD' } = options;

  try {
    const formatter = new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
      notation: 'compact',
      compactDisplay: 'short',
    });

    return formatter.format(amount);
  } catch (error) {
    console.error('Error formatting currency compact:', error);
    return formatCurrency(amount, options);
  }
}

/**
 * Format amount with custom currency symbol
 */
export function formatWithSymbol(amount: number, symbol: string): string {
  return `${symbol}${formatCurrency(amount, { showSymbol: false })}`;
}

/**
 * Calculate percentage of amount
 */
export function calculatePercentage(amount: number, total: number): number {
  if (total === 0) return 0;
  return (amount / total) * 100;
}

/**
 * Format percentage with currency
 */
export function formatCurrencyPercentage(
  amount: number,
  total: number,
  options: CurrencyFormatOptions = {}
): string {
  const percentage = calculatePercentage(amount, total);
  return `${formatCurrency(amount, options)} (${percentage.toFixed(1)}%)`;
}
