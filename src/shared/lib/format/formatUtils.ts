/**
 * Shared: Format Utilities
 * Common formatting functions for currency, numbers, text, etc.
 */

/**
 * Format currency
 * @example formatCurrency(1234.56) => '$1,234.56'
 */
export function formatCurrency(
  amount: number,
  currency = 'USD',
  locale = 'en-US'
): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
  }).format(amount);
}

/**
 * Format number with commas
 * @example formatNumber(1234567) => '1,234,567'
 */
export function formatNumber(num: number, locale = 'en-US'): string {
  return new Intl.NumberFormat(locale).format(num);
}

/**
 * Format percentage
 * @example formatPercentage(0.1234) => '12.34%'
 */
export function formatPercentage(num: number, decimals = 2): string {
  return `${(num * 100).toFixed(decimals)}%`;
}

/**
 * Format file size
 * @example formatFileSize(1024) => '1 KB'
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
}

/**
 * Format phone number
 * @example formatPhone('1234567890') => '(123) 456-7890'
 */
export function formatPhone(phone: string): string {
  const cleaned = phone.replace(/\D/g, '');
  const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);

  if (match) {
    return `(${match[1]}) ${match[2]}-${match[3]}`;
  }

  return phone;
}

/**
 * Mask email
 * @example maskEmail('john.doe@example.com') => 'j***@example.com'
 */
export function maskEmail(email: string): string {
  const [name, domain] = email.split('@');
  if (!name || !domain) return email;

  const maskedName = name[0] + '***';
  return `${maskedName}@${domain}`;
}

/**
 * Mask phone number
 * @example maskPhone('1234567890') => '***-***-7890'
 */
export function maskPhone(phone: string): string {
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length !== 10) return phone;

  return `***-***-${cleaned.slice(-4)}`;
}

/**
 * Format duration in minutes to human readable
 * @example formatDuration(125) => '2h 5m'
 */
export function formatDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;

  if (hours === 0) return `${mins}m`;
  if (mins === 0) return `${hours}h`;
  return `${hours}h ${mins}m`;
}

/**
 * Pluralize word based on count
 * @example pluralize(1, 'item') => '1 item'
 * @example pluralize(5, 'item') => '5 items'
 */
export function pluralize(count: number, singular: string, plural?: string): string {
  const word = count === 1 ? singular : plural || `${singular}s`;
  return `${count} ${word}`;
}

/**
 * Format list with commas and 'and'
 * @example formatList(['a', 'b', 'c']) => 'a, b, and c'
 */
export function formatList(items: string[]): string {
  if (items.length === 0) return '';
  if (items.length === 1) return items[0];
  if (items.length === 2) return `${items[0]} and ${items[1]}`;

  const allButLast = items.slice(0, -1).join(', ');
  const last = items[items.length - 1];
  return `${allButLast}, and ${last}`;
}

/**
 * Highlight search terms in text
 * @example highlightText('Hello World', 'world') => 'Hello <mark>World</mark>'
 */
export function highlightText(text: string, query: string): string {
  if (!query) return text;

  const regex = new RegExp(`(${query})`, 'gi');
  return text.replace(regex, '<mark>$1</mark>');
}

/**
 * Convert bytes to human readable string
 */
export function bytesToSize(bytes: number, decimals = 2): string {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}
